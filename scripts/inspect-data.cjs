const fs = require('fs');
const path = require('path');

const shopPage = JSON.parse(fs.readFileSync('src/data/pages/shop__c__care-detailing.json', 'utf8'));
const homePage = JSON.parse(fs.readFileSync('src/data/pages/home.json', 'utf8'));
const layout = JSON.parse(fs.readFileSync('src/data/layout.json', 'utf8'));

// Inspect product cards in shop page
const productCards = [...shopPage.mainHtml.matchAll(/<a[^>]+href="([^"]*\/shop\/[^"]+)"[^>]*>[\s\S]*?<\/a>/gi)];
console.log('Shop links matched:', productCards.length);

// Inspect article cards across all pages
const pagesDir = 'src/data/pages';
let articleCount = 0;
const sampleArticles = [];
for (const f of fs.readdirSync(pagesDir)) {
  const p = JSON.parse(fs.readFileSync(path.join(pagesDir, f), 'utf8'));
  for (const m of p.mainHtml.matchAll(/<article[\s\S]*?<\/article>/gi)) {
    articleCount++;
    if (sampleArticles.length < 3) sampleArticles.push(m[0].slice(0, 400));
  }
}
console.log('Article elements across 25 pages:', articleCount);
if (sampleArticles[0]) console.log('Sample article:', sampleArticles[0]);

// Inspect shop product grid html snippet
const gridIdx = shopPage.mainHtml.indexOf('product-grid');
console.log('Shop product grid idx:', gridIdx);
if (gridIdx !== -1) console.log(shopPage.mainHtml.slice(gridIdx, gridIdx + 1200));
