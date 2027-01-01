const fs = require('node:fs/promises');
const path = require('node:path');
const {legacy} = require('../legacy-chapter-routes.json');
const html = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const normalized = p => process.platform === 'win32' ? path.resolve(p).toLowerCase() : path.resolve(p);
function renderRedirect(entry, origin) {
  const fallback = entry.chapter + '#' + entry.section;
  const map = JSON.stringify(entry.anchors).replace(/</g, '\\u003c');
  const choices = Object.entries(entry.anchors).map(([old, target]) => `<li><a href="${html(entry.chapter + '#' + target)}" id="${html(old)}">${html(old.replaceAll('-', ' '))}</a></li>`).join('');
  return `<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><link rel="canonical" href="${html(origin + entry.chapter)}"><title>${html(entry.label)} – przeniesiono</title></head><body><script>const anchorMap=${map};let fragment='';try{fragment=decodeURIComponent(location.hash.slice(1));}catch{}const target=Object.prototype.hasOwnProperty.call(anchorMap,fragment)?anchorMap[fragment]:${JSON.stringify(entry.section)};location.replace(${JSON.stringify(entry.chapter)}+location.search+'#'+encodeURIComponent(target));</script><main><h1>${html(entry.label)}</h1><p>Treść znajdziesz teraz ${entry.chapter==='/' ? 'na stronie głównej' : 'w odpowiednim rozdziale'}.</p><p><a href="${html(fallback)}">Otwórz właściwą sekcję</a></p><noscript><p>Wybierz zapisany fragment:</p><ul>${choices}</ul></noscript></main></body></html>`;
}
module.exports = context => ({
  name: 'sefaris-legacy-chapter-redirects',
  async postBuild({outDir, siteConfig}) {
    const expected = path.join(context.siteDir, 'build');
    if (normalized(outDir) !== normalized(expected) || normalized(await fs.realpath(outDir)) !== normalized(outDir)) throw new Error('Legacy redirects require the normal build directory');
    const origin = new URL(siteConfig.url).origin;
    for (const [old, entry] of Object.entries(legacy)) {
      const chapterRoute = /^\/solucja\/rozdzial-[1-6]\/[a-z0-9-]+\/$/.test(old) && /^\/solucja\/rozdzial-[1-6]\/$/.test(entry.chapter) && old.startsWith(entry.chapter);
      const homeRoute = /^\/poradnik\/o-(?:modzie|wiki)\/$/.test(old) && entry.chapter === '/';
      if (!chapterRoute && !homeRoute) throw new Error('Invalid legacy route '+old);
      if (homeRoute) {
        const infoDir=path.join(outDir,'poradnik');
        await fs.mkdir(infoDir,{recursive:true});
        if(normalized(await fs.realpath(infoDir))!==normalized(infoDir)) throw new Error('Unexpected legacy info path');
      }
      const dir = path.join(outDir, old.slice(1));
      const chapterDir = path.join(outDir, entry.chapter.slice(1));
      if (normalized(await fs.realpath(chapterDir)) !== normalized(chapterDir)) throw new Error('Unexpected chapter path');
      await fs.mkdir(dir, {recursive: false});
      await fs.writeFile(path.join(dir, 'index.html'), renderRedirect(entry, origin), {encoding:'utf8',flag:'wx'});
    }
    console.log(`Legacy bookmark redirects: ${Object.keys(legacy).length}.`);
  },
});
module.exports.renderRedirect = renderRedirect;
