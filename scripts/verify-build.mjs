import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const profile = require('../site-profile.js');
const {isPublishedDoc} = require('../publishing-scope.js');
const matter = require('gray-matter');
const {legacy} = require('../legacy-chapter-routes.json');
const {renderRedirect} = require('../plugins/legacy-chapter-redirects.js');
const legacyPaths = new Set(Object.keys(legacy).map(route => route.slice(1) + 'index.html'));
const migratedAnchors = new Set(Object.values(legacy).flatMap(entry => [entry.chapter + '#' + entry.section, ...Object.values(entry.anchors).map(id => entry.chapter + '#' + id)]));
const sha = text => crypto.createHash('sha256').update(text.replace(/\r\n/g, '\n')).digest('hex');
const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const buildDir = path.join(siteDir, 'build');

async function walk(dir) {
  return (await Promise.all((await fs.readdir(dir, {withFileTypes: true})).map(async entry =>
    entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]))).flat();
}

const files = new Set((await walk(buildDir)).map(file => path.relative(buildDir, file).split(path.sep).join('/')));
const decode = text => text.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');
const htmlFiles = [...files].filter(file => file.endsWith('.html'));
const pages = new Map(await Promise.all(htmlFiles.map(async file => {
  const html = await fs.readFile(path.join(buildDir, file), 'utf8');
  const ids = new Set([...html.matchAll(/\bid="([^"]*)"/g)].map(match => decode(match[1])));
  // Puste znaczniki przed nagłówkami obsługują zapisane wcześniej adresy.
  const aliases = new Set([...html.matchAll(/<span id="([^"]+)"><\/span><\/p>\s*<h[2-4]\b/g)].map(match => decode(match[1])));
  return [file, {html, ids, aliases}];
})));
const errors = [];
const origin = new URL(profile.url).origin;
let internalLinks = 0;
const attribution = 'Wiki zostało utworzone na podstawie niemieckojęzycznej solucji w formacie PDF, z uwzględnieniem polskiej wersji modyfikacji.';
let externalLinks = 0;

function checkLocalUrl(value, from) {
  const url = new URL(value, `${origin}/${from}`);
  if (url.origin !== origin) return;
  // Przykłady NB odsyłają do pełnych poradników na obecnej witrynie Docsify.
  if (profile.prototype && /^https?:\/\//.test(value) && url.hash.startsWith('#/')) return;
  const pathname = decodeURIComponent(url.pathname).replace(/^\//, '');
  const target = files.has(pathname) ? pathname : `${pathname.replace(/\/$/, '')}${pathname ? '/' : ''}index.html`;
  if (!files.has(target)) { errors.push(`${from}: brak ${url.pathname}`); return; }
  if (url.hash && pages.has(target)) {
    const id = decodeURIComponent(url.hash.slice(1));
    const {ids, aliases} = pages.get(target);
    if (!ids.has(id)) errors.push(`${from}: brak kotwicy ${url.pathname}${url.hash}`);
    if (aliases.has(id)) errors.push(`${from}: odsyłacz do starej kotwicy ${url.pathname}${url.hash}`);
  }
  internalLinks++;
}

for (const [file, {html}] of pages) {
  if (legacyPaths.has(file)) continue; // Dedicated redirect checks below; old pages are not articles.
  // Docusaurus gives 404.html a canonical URL with a trailing slash. It isn't a navigation link.
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const linkHtml = file === '404.html' ? markup.replace(/<link\b[^>]*rel="(?:canonical|alternate)"[^>]*>/g, '') : markup;
  for (const match of linkHtml.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const value = decode(match[1]);
    if (/^(mailto:|tel:|data:)/.test(value)) continue;
    checkLocalUrl(value, file);
    const sourcePrefix = `${profile.repository}/blob/${profile.branch}/docs/`;
    if (!profile.prototype && (value.startsWith(sourcePrefix) || /(?:^|\/)materialy\/[^?#]+\.pdf(?:[?#]|$)/i.test(value))) {
      errors.push(file + ': odnośnik do pliku źródłowego artykułu');
    }
  }
  for (const [tag] of markup.matchAll(/<a\b[^>]*>/gi)) {
    const attrs = Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(match => [match[1], decode(match[2])]));
    if (!/^(https?:)?\/\//.test(attrs.href || '')) continue;
    const rel = (attrs.rel || '').split(/\s+/);
    if (attrs.target !== '_blank' || !rel.includes('noopener') || !rel.includes('noreferrer')) {
      errors.push(`${file}: link zewnętrzny bez _blank/noopener/noreferrer: ${attrs.href}`);
    }
    externalLinks++;
  }
  if (/Wszystkie wiki|Razem wiemy więcej|Każda przygoda ma swój początek|cdn\.jsdelivr\.net\/npm\/docsify/.test(markup)) {
    errors.push(`${file}: nieaktualny element szablonu`);
  }
  if (/<footer\b[^>]*class="[^"]*\bfooter\b/.test(markup)) errors.push(`${file}: zbędna stopka strony`);
  if (!profile.prototype) {
    const visible = decode(markup.replace(/<style\b[^>]*>[\s\S]*?<\/style>|<[^>]+>/gi, ' ')).replace(/\s+/g, ' ');
    if (visible.includes('Materiał źródłowy') || /\b(?:main-pdf|provenance|Xeres PDFs|Content\/Story|Story\/Text\.d)\b/i.test(visible)) {
      errors.push(file + ': widoczne odwołanie techniczne');
    }
    const home = file === 'index.html';
    if (visible.split(attribution).length - 1 !== Number(home) || (!home && /\bPDF\b/i.test(visible))) {
      errors.push(file + ': nieprawidłowa informacja o pochodzeniu solucji');
    }
  }
}

const globalData = JSON.parse(await fs.readFile(path.join(siteDir, '.docusaurus/globalData.json'), 'utf8'));
const searchEntries = globalData['sefaris-local-search'].default.entries;
for (const {title, url} of searchEntries) {
  checkLocalUrl(url, 'search-index');
  if (!url.startsWith('/solucja/') || !url.includes('#')) continue;
  const slug = title.toLowerCase().replaceAll('ł', 'l').replaceAll('ß', 'ss')
    .normalize('NFKD').replace(/[\p{M}'’]/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (!url.endsWith('#' + slug) && !migratedAnchors.has(url)) errors.push(`${url}: dla „${title}” oczekiwano #${slug}`);
}
const documents = htmlFiles.filter(file => file !== '404.html' && !legacyPaths.has(file));
const indexedDocuments = new Set(searchEntries.map(entry => entry.url.split('#')[0]));
const docsDir = path.join(siteDir, 'docs');
const expectedRoutes = new Set();
const withdrawnRoutes = new Set();
for (const file of (await walk(docsDir)).filter(file => /\.mdx?$/.test(file))) {
  const relative = path.relative(docsDir, file);
  const {data} = matter(await fs.readFile(file, 'utf8'));
  const slug = data.slug || path.basename(file).replace(/\.mdx?$/, '');
  const route = slug === '/' ? '/' : `/${String(slug).replace(/^\/+|\/+$/g, '')}/`;
  if (legacy[route]) continue; // Archived chapter source; the generated forwarding page is not a document.
  (isPublishedDoc(relative) ? expectedRoutes : withdrawnRoutes).add(route);
}
const builtRoutes = new Set(documents.map(file => '/' + file.replace(/index\.html$/, '')));
for (const route of expectedRoutes) {
  if (!builtRoutes.has(route) || !indexedDocuments.has(route)) errors.push(`Brak publicznego dokumentu lub pozycji wyszukiwania: ${route}`);
}
for (const route of withdrawnRoutes) {
  if (builtRoutes.has(route) || indexedDocuments.has(route)) errors.push(`Wycofany dokument nadal publiczny: ${route}`);
}
for (const route of builtRoutes) {
  if (!expectedRoutes.has(route)) errors.push(`Nieoczekiwany dokument poza zakresem: ${route}`);
}
// Verify every old route and every former bookmark, including aliases and deterministic collision renames.
let verifiedHeadings = 0, verifiedAliases = 0, verifiedRedirects = 0;
const chapterDocs = new Map();
for (const [old, entry] of Object.entries(legacy)) {
  const oldFile = old.slice(1) + 'index.html';
  const page = pages.get(oldFile);
  if (!page || page.html !== renderRedirect(entry, origin)) {errors.push('Invalid redirect '+old); continue;}
  if (indexedDocuments.has(old)) errors.push('Legacy route indexed: '+old);
  const script = page.html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  const targets = [['', entry.section], ...Object.entries(entry.anchors)];
  for (const [oldAnchor, newAnchor] of targets) {
    let actual;
    const location = {hash: oldAnchor ? '#'+encodeURIComponent(oldAnchor) : '', search: '?test=1', replace: dest => {actual=dest;}};
    vm.runInNewContext(script, {location, encodeURIComponent, decodeURIComponent, Object}, {timeout: 100});
    const expected = entry.chapter+'?test=1#'+encodeURIComponent(newAnchor);
    if (actual !== expected) errors.push('Invalid bookmark forwarding '+old+'#'+oldAnchor);
    checkLocalUrl(entry.chapter+'#'+newAnchor, oldFile);
  }
  const source = await fs.readFile(path.join(siteDir, entry.source), 'utf8');
  if (sha(source) !== entry.sourceSha) errors.push('Archived source changed: '+entry.source);
  if (entry.referenceOnly) {verifiedRedirects++; continue;} // Old index only linked to these actual migrated quests.
  const chapterFile = path.join(siteDir, 'docs', entry.chapter.slice(1), 'index.md');
  if (!chapterDocs.has(chapterFile)) chapterDocs.set(chapterFile, await fs.readFile(chapterFile,'utf8'));
  const content = chapterDocs.get(chapterFile).replace(/\r\n/g,'\n');
  const marker = '## '+entry.label+' {#'+entry.section+'}';
  const start = content.indexOf(marker);
  const after = content.slice(start + marker.length);
  const next = after.search(/\n## [^\n]+ \{#sekcja-[^}]+\}/);
  const block = marker+(next<0?after:after.slice(0,next));
  if (start<0 || (process.argv.includes('--migration-baseline') && sha(block.trimEnd())!==entry.blockSha)) errors.push('Migrated article block differs: '+entry.source);
  const html = pages.get(entry.chapter.slice(1)+'index.html');
  if (!html) {errors.push('Missing chapter '+entry.chapter); continue;}
  const indexed = new Set(searchEntries.filter(x=>x.url.startsWith(entry.chapter+'#')).map(x=>x.url));
  for (const heading of entry.headings) {
    if (!html.ids.has(heading.id) || !indexed.has(entry.chapter+'#'+heading.id)) errors.push('Heading or index missing: '+entry.source+'#'+heading.old);
    verifiedHeadings++;
  }
  for (const [oldAlias, target] of Object.entries(entry.aliases)) {
    if (!html.ids.has(oldAlias) || !html.ids.has(target)) errors.push('Bookmark alias missing: '+entry.source+'#'+oldAlias);
    verifiedAliases++;
  }
  if (!indexed.has(entry.chapter+'#'+entry.section)) errors.push('Section search missing: '+entry.section);
  verifiedRedirects++;
}
if (verifiedHeadings!==557 || verifiedAliases!==110 || verifiedRedirects!==46) errors.push('Incomplete legacy migration coverage');
console.log(`Zakres publikacji: ${expectedRoutes.size} dokumentów, ${withdrawnRoutes.size} dokumentów wycofanych; ${verifiedRedirects} przekierowań, ${verifiedHeadings} nagłówków i ${verifiedAliases} aliasów sprawdzonych.`);
for (const file of documents) {
  const route = '/' + file.replace(/index\.html$/, '');
  if (!indexedDocuments.has(route)) errors.push(`${file}: dokument nie występuje w wyszukiwarce.`);
}
if (!files.has('index.html')) errors.push('Brak index.html w katalogu build/.');
if ((await fs.readFile(path.join(buildDir, 'CNAME'), 'utf8')).trim() !== new URL(profile.url).hostname) {
  errors.push('CNAME i domena w profilu nie są zgodne.');
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`OK: ${pages.size} stron HTML, ${internalLinks} lokalnych odnośników, ${externalLinks} zewnętrznych i ${searchEntries.length} pozycji wyszukiwania.`);
}
