// Public content scope: source files outside this allowlist remain in the repository.
const include = ['README.mdx', 'solucja/**/*.{md,mdx}', 'poradnik/o-modzie.md', 'poradnik/o-wiki.md'];
function isPublishedDoc(relativePath) {
  const relative = relativePath.replace(/\\/g, '/');
  return relative === 'README.mdx' || /^solucja\/.*\.mdx?$/.test(relative) ||
    relative === 'poradnik/o-modzie.md' || relative === 'poradnik/o-wiki.md';
}
module.exports = {include, isPublishedDoc};
