const fs = require('node:fs/promises');
const path = require('node:path');
const {isPublishedDoc} = require('../publishing-scope');
const imagePattern = /\/img\/atlas\/([\w.-]+\.webp)\b/g;
const normalized = p => process.platform === 'win32' ? path.resolve(p).toLowerCase() : path.resolve(p);
async function walk(dir, extension) {
  const files = [];
  for (const entry of await fs.readdir(dir, {withFileTypes: true})) {
    const child = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(child, extension));
    else if (entry.isFile() && extension.test(entry.name)) files.push(child);
  }
  return files;
}
module.exports = context => ({
  name: 'sefaris-published-atlas-assets',
  async postBuild({outDir}) {
    const expected = path.join(context.siteDir, 'build');
    if (normalized(outDir) !== normalized(expected)) throw new Error('Atlas pruning requires the standard build directory');
    const atlasDir = path.join(outDir, 'img', 'atlas');
    const sourceDir = path.join(context.siteDir, 'static', 'img', 'atlas');
    for (const dir of [outDir, path.join(outDir, 'img'), atlasDir]) {
      const status = await fs.lstat(dir);
      if (!status.isDirectory() || status.isSymbolicLink() || normalized(await fs.realpath(dir)) !== normalized(dir)) throw new Error('Unexpected build directory: ' + dir);
    }
    if (normalized(await fs.realpath(sourceDir)) === normalized(await fs.realpath(atlasDir))) throw new Error('Source and generated Atlas overlap');
    const referenced = new Set();
    async function collect(file) {
      for (const match of (await fs.readFile(file, 'utf8')).matchAll(imagePattern)) referenced.add(match[1]);
    }
    const docs = path.join(context.siteDir, 'docs');
    for (const file of await walk(docs, /\.mdx?$/)) if (isPublishedDoc(path.relative(docs, file))) await collect(file);
    for (const file of await walk(outDir, /\.html$/)) await collect(file);
    if (!referenced.size) throw new Error('No expected Atlas images; refusing to prune');
    for (const name of referenced) {
      if (!/^\d{3}-(?:\d{3}-\d{2,3}|full-\d+)\.webp$/.test(name)) throw new Error('Unexpected referenced Atlas filename: ' + name);
      for (const dir of [sourceDir, atlasDir]) if (!(await fs.lstat(path.join(dir, name))).isFile()) throw new Error('Missing Atlas asset: ' + name);
    }
    const entries = await fs.readdir(atlasDir, {withFileTypes: true});
    let removed = 0;
    for (const entry of entries) {
      if (!entry.isFile() || !/^\d{3}-(?:\d{3}-\d{2,3}|full-\d+)\.webp$/.test(entry.name) || referenced.has(entry.name)) continue;
      await fs.unlink(path.join(atlasDir, entry.name));
      removed++;
    }
    console.log(`Atlas obrazów publicznych: ${referenced.size} używanych, ${removed} pominiętych w build/.`);
  },
});
