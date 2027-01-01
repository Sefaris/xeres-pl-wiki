"""Read local DE/PL Daedalus scripts and the supplied PDF; never change inputs.

Run from the wiki: python tools/extract-sources.py
Only the PDF step requires pypdf. Pass --scripts-only to update names and quests.
"""
from pathlib import Path
from collections import defaultdict
import json
import re
import hashlib
import argparse

ROOT = Path(__file__).resolve().parents[1]
WORK = ROOT.parent
OUT = ROOT / 'provenance'
OUT.mkdir(exist_ok=True)
STR = r'"(?:[^"\\]|\\.)*"'
COMMENTS = re.compile(STR + r'|//[^\n]*|/\*[\s\S]*?\*/')

def read(path, lang):
    raw = path.read_bytes()
    try:
        return raw.decode('utf-8-sig'), 'utf-8'
    except UnicodeDecodeError:
        encoding = 'cp1250' if lang == 'pl' else 'cp1252'
        return raw.decode(encoding), encoding

def uncomment(text):
    return COMMENTS.sub(lambda m: m[0] if m[0].startswith('"') else re.sub(r'[^\n]', ' ', m[0]), text)

def val(s):
    return s[1:-1].replace('\\"', '"').replace('\\n', '\n').replace('\\\\', '\\')

def blocks(text):
    pat = re.compile(r'\b(instance|prototype|func)\s+(?:(?:int|void|string|float)\s+)?(\w+)\s*\([^)]*\)\s*\{', re.I)
    tokens = re.compile(STR + r'|[{}]')
    for m in pat.finditer(text):
        depth = 1
        for t in tokens.finditer(text, m.end()):
            if t[0] == '{': depth += 1
            if t[0] == '}': depth -= 1
            if depth == 0:
                yield m[2], m.end(), text[m.end():t.start()]
                break

def arguments(text):
    result, start, depth = [], 0, 0
    for m in re.finditer(STR + r'|[(),]', text):
        if m[0] == '(': depth += 1
        if m[0] == ')': depth -= 1
        if m[0] == ',' and depth == 0:
            result.append(text[start:m.start()].strip()); start = m.end()
    return result + [text[start:].strip()]

def calls(text, pattern):
    for m in re.finditer(r'\b(' + pattern + r')\s*\(', text, re.I):
        depth = 1
        for t in re.finditer(STR + r'|[()]', text[m.end():]):
            if t[0] == '(': depth += 1
            if t[0] == ')': depth -= 1
            if depth == 0:
                end = m.end() + t.start()
                yield m[1], m.start(), arguments(text[m.end():end])
                break

def extract(base, lang):
    names, entries, diagnostics = {}, defaultdict(list), []
    if not (base / 'Content').is_dir():
        raise FileNotFoundError(f'Missing script directory: {base / "Content"}')
    # Inventory titles and NPC roles can point at constants declared in Text.d.
    constants = {}
    text_path = base / 'Content/Story/Text.d'
    if text_path.exists():
        constants = {m[1].upper(): val(m[2]) for m in re.finditer(
            r'\bconst\s+string\s+(\w+)\s*=\s*(' + STR + r')\s*;', uncomment(read(text_path, lang)[0]), re.I)}
    for p in sorted(base.rglob('*')):
        if p.suffix.lower() != '.d': continue
        raw, encoding = read(p, lang)
        text = uncomment(raw)
        rel = p.relative_to(base).as_posix()
        parents = {m[1].upper(): m[2].upper() for m in re.finditer(r'\b(?:instance|prototype)\s+(\w+)\s*\(\s*(\w+)\s*\)', text, re.I)}
        for m in re.finditer(r'\bconst\s+string\s+(\w+)\s*=\s*(' + STR + r')\s*;', text, re.I):
            if m[1].upper().startswith('TOPIC'):
                names[m[1].upper()] = dict(kind='quest', name=val(m[2]), file=rel, line=text.count('\n',0,m.start())+1)
        for symbol, offset, body in blocks(text):
            is_item = parents.get(symbol.upper()) == 'C_ITEM' or '/items/' in ('/'+rel.lower())
            m = re.search(r'\bdescription\s*=\s*("(?:[^"\\]|\\.)+")\s*;', body, re.I) if is_item else None
            if not m:
                m = re.search(r'\bname(?:\s*\[\s*0\s*\])?\s*=\s*(' + STR + r')\s*;', body, re.I)
            is_npc = '/npc/' in ('/'+rel.lower()) or (symbol.upper() in parents and re.search(r'\battribute\s*\[',body,re.I))
            if not m and (is_item or is_npc) and symbol.upper() in parents:
                ref = re.search(r'\bname(?:\s*\[\s*0\s*\])?\s*=\s*(\w+)\s*;', body, re.I)
                if ref and ref[1].upper() in constants:
                    names[symbol.upper()] = dict(kind='item' if is_item else 'npc', name=constants[ref[1].upper()],
                                                 file=rel, line=text.count('\n', 0, offset+ref.start())+1)
            if m:
                kind = 'item' if is_item else 'npc' if is_npc else 'other'
                if kind != 'other':
                    names[symbol.upper()] = dict(kind=kind, name=val(m[1]), file=rel,line=text.count('\n',0,offset+m.start())+1)
            for call, pos, args in calls(body, r'B_LogEntry(?:_More|_NS)?|Log_AddEntry'):
                pairs = [(args[0],args[1])] if len(args)==2 else [(args[0],args[2]),(args[1],args[3])] if len(args)==4 and call.lower()=='b_logentry_more' else []
                for topic, literal in pairs:
                    if not re.fullmatch(r'\w+', topic) or not re.fullmatch(STR,literal):
                        diagnostics.append(dict(file=rel, function=symbol, call=call, args=args)); continue
                    record=dict(text=val(literal),file=rel,function=symbol,line=text.count('\n',0,offset+pos)+1)
                    if record not in entries[topic.upper()]: entries[topic.upper()].append(record)
    return names, entries, diagnostics

def dump(name, data):
    (OUT/name).write_text(json.dumps(data, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--scripts-only', action='store_true')
    parser.add_argument('--de', type=Path, default=WORK/'xeres-german-src/_work/data/Scripts')
    parser.add_argument('--pl', type=Path, default=WORK/'xeres-pl-src/Scripts')
    args = parser.parse_args()
    de, de_entries, de_diag = extract(args.de, 'de')
    pl, pl_entries, pl_diag = extract(args.pl, 'pl')
    # A few Polish identifiers spell the original umlaut with two ASCII letters.
    # Require unique counterparts of the same kind in the same source file.
    aliases = {}
    for symbol in de.keys() - pl.keys():
        key = symbol.replace('Ä', 'AE').replace('Ö', 'OE').replace('Ü', 'UE')
        if symbol == 'TOPIC_MOD_LEHRER_SÖLDNER':
            key = 'TOPIC_MOD_LEHRER_SOLDNER'
        if key in pl and key not in de and pl[key]['kind'] == de[symbol]['kind'] and pl[key]['file'] == de[symbol]['file']:
            if key in aliases:
                raise ValueError(f'Ambiguous German identifier for {key}')
            aliases[key] = symbol
    paired = {**de, **{k: dict(de[v], symbol=v) for k,v in aliases.items()}}
    mapping = [dict(symbol=k, kind=v['kind'], de=paired[k], pl=v) for k,v in pl.items() if k in paired]
    dump('names-de-pl.json',mapping)
    dump('quests.json',[dict(symbol=k, **v, de=paired.get(k), entries=pl_entries.get(k,[])) for k,v in pl.items() if v['kind']=='quest'])
    dump('extraction-diagnostics.json',dict(pl=pl_diag,de=de_diag,unpairedPL=[k for k in pl if k not in paired],unpairedDE=[k for k in de if k not in pl and k not in aliases.values()]))
    if args.scripts_only:
        print(f'{len(mapping)} pairs, {sum(map(len, pl_entries.values()))} Polish journal entries')
        return
    from pypdf import PdfReader
    reader=PdfReader(WORK/'Xeres PDFs/Komplettlösung_210803.pdf')
    outline=[]
    def descend(items, parents):
        last=None
        for item in items:
            if isinstance(item,list): descend(item,parents+[last] if last else parents)
            else:
                last=str(item.title)
                outline.append(dict(title=last,page=reader.get_destination_page_number(item)+1,parents=parents,top=float(item.get('/Top',0))))
    descend(reader.outline,[])
    dump('pdf-outline.json',outline)
    pdfs=[]
    for p in sorted((WORK/'Xeres PDFs').rglob('*.pdf')):
        r=PdfReader(p)
        pdfs.append(dict(path=p.relative_to(WORK).as_posix(),pages=len(r.pages),sha256=hashlib.sha256(p.read_bytes()).hexdigest()))
    dump('pdf-manifest.json',pdfs)
    print(json.dumps(dict(names=len(mapping),quests=sum(v['kind']=='quest' for v in pl.values()),journal_entries=sum(map(len,pl_entries.values())),outline=len(outline),pdfs=len(pdfs),pages=sum(x['pages'] for x in pdfs),diagnosticsPL=len(pl_diag)),ensure_ascii=False))

if __name__=='__main__': main()
