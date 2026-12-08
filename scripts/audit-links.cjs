const fs = require('fs');
const path = require('path');

const pagesDir = path.join(process.cwd(), 'src/data/pages');
const layout = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/layout.json'), 'utf8'));
const pagesIndex = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/pagesIndex.json'), 'utf8'));
const clonedSet = new Set(pagesIndex.map(p => p.route));

const linkedRoutes = new Map();
function collectLinks(html, source) {
  for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    const r = m[1].replace(/\/+$/, '') || '/';
    if (r.startsWith('/assets/')) continue;
    if (!linkedRoutes.has(r)) linkedRoutes.set(r, new Set());
    linkedRoutes.get(r).add(source);
  }
}

collectLinks(layout.headerHtml, 'header');
collectLinks(layout.footerHtml, 'footer');
for (const f of fs.readdirSync(pagesDir)) {
  const p = JSON.parse(fs.readFileSync(path.join(pagesDir, f), 'utf8'));
  collectLinks(p.mainHtml, p.route);
}

const missingFromClone = [...linkedRoutes.keys()].filter(r => !clonedSet.has(r)).sort();
console.log('Total unique internal hrefs in cloned site:', linkedRoutes.size);
console.log('Already cloned:', clonedSet.size);
console.log('Linked internally but NOT in 25 cloned HTMLs (' + missingFromClone.length + '):');
for (const r of missingFromClone) {
  console.log(' ', r, '<-', [...linkedRoutes.get(r)].slice(0, 3).join(', '));
}
