// Public content scope: source files outside this allowlist remain in the repository.
const include = ['README.mdx', 'solucja/index.md', 'solucja/rozdzial-*/index.md'];
function isPublishedDoc(relativePath) {
  const relative = relativePath.replace(/\\/g, '/');
  return relative === 'README.mdx' || /^solucja\/(?:rozdzial-[1-6]\/)?index\.md$/.test(relative);
}
module.exports = {include, isPublishedDoc};
