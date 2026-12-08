import fs from 'node:fs';
import path from 'node:path';

const cloneRoot = path.resolve(process.cwd(), '..');
const outDataDir = path.resolve(process.cwd(), 'src/data');
const outPagesDir = path.join(outDataDir, 'pages');
fs.mkdirSync(outPagesDir, { recursive: true });

const sitemapRoutesRaw = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), 'scripts/sitemap-routes.json'), 'utf8')
);
const sitemapSet = new Set(sitemapRoutesRaw.map((r) => r.route));
const sitemapLowerMap = new Map(sitemapRoutesRaw.map((r) => [r.route.toLowerCase(), r.route]));

// Canonical lookup by exact path or matching suffix (fixes Toolspea's relative link bugs!)
function snapToCanonicalRoute(candidatePath) {
  if (!candidatePath) return '/';
  const cleaned = candidatePath.replace(/\/+$/, '') || '/';
  if (sitemapSet.has(cleaned)) return cleaned;
  const lower = cleaned.toLowerCase();
  if (sitemapLowerMap.has(lower)) return sitemapLowerMap.get(lower);

  // If Toolspea joined e.g. /products/stealth/installer-locator or /shop/c/care-detailing/shop/xpel-wash-kit
  const segments = cleaned.split('/').filter(Boolean);
  for (let i = 1; i < segments.length; i++) {
    const sub = '/' + segments.slice(i).join('/');
    if (sitemapSet.has(sub)) return sub;
    if (sitemapLowerMap.has(sub.toLowerCase())) return sitemapLowerMap.get(sub.toLowerCase());
  }
  return cleaned;
}

const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'assets' || entry.name === 'node_modules' || entry.name === 'react-web' || entry.name.startsWith('.')) {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name === 'index.html') {
      htmlFiles.push(path.relative(cloneRoot, full).replace(/\\/g, '/'));
    }
  }
}
walk(cloneRoot);

function decodeEntities(str = '') {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/&trade;/g, '™')
    .replace(/&rsquo;/g, '’');
}

function rebrandText(str = '') {
  return str
    .replace(/https?:\/\/(www\.)?xpel\.com/gi, 'https://www.maybahppf.de')
    .replace(/\bXPEL\.com\b/gi, 'MAYBAHPPF.de')
    .replace(/\bXPEL\b/g, 'MAYBAH PPF')
    .replace(/\bXpel\b/g, 'MAYBAH')
    .replace(/\bxpel\b/g, 'MAYBAH');
}

function rebrandHtmlTextNodes(html = '') {
  // Replace XPEL only in HTML text nodes (between > and <) so classes, hrefs, and asset paths remain intact
  return html.replace(/>([^<]+)</g, (match, text) => '>' + rebrandText(text) + '<');
}

function fileToRoute(relFile) {
  if (relFile === 'index.html') return '/';
  return '/' + relFile.replace(/\/index\.html$/, '');
}

function routeToSlug(route) {
  if (route === '/') return 'home';
  return route.replace(/^\//, '').replace(/\//g, '__');
}

function categorizeRoute(route) {
  if (route === '/') return 'Home';
  if (route.startsWith('/coverage')) return 'Coverage';
  if (route.startsWith('/products/category')) return 'Product Categories';
  if (route.startsWith('/products')) return 'Products';
  if (route.startsWith('/shop')) return 'Shop';
  if (route.startsWith('/for-business') || route === '/dap' || route === '/dealer-conference' || route === '/training-certifications') {
    return 'For Business';
  }
  if (route.startsWith('/installer')) return 'Installers';
  if (route.startsWith('/blog')) return 'Blog & Stories';
  if (route.startsWith('/legal')) return 'Legal';
  return 'Support & Company';
}

function formatSlugToTitle(slugPart) {
  return decodeURIComponent(slugPart)
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bXpel\b/g, 'XPEL')
    .replace(/\bPpf\b/g, 'PPF')
    .replace(/\bDap\b/g, 'DAP')
    .replace(/\bOem\b/g, 'OEM')
    .replace(/\bFaqs\b/g, 'FAQs')
    .replace(/\bSema\b/g, 'SEMA')
    .replace(/\bBmw\b/g, 'BMW')
    .replace(/\bGsm\b/g, 'GSM')
    .replace(/\bUv\b/g, 'UV')
    .replace(/\bWa\b/g, 'WA');
}

function titleForSitemapRoute(route) {
  if (route === '/') return 'Home — XPEL Official';
  if (route === '/dap') return 'DAP — Design Access Program';
  if (route === '/faqs') return 'FAQs — Frequently Asked Questions';
  if (route === '/for-business') return 'For Business — Commercial & Dealer Solutions';
  if (route === '/for-business/K-12-Higher-Education') return 'K–12 & Higher Education Security Film';
  if (route === '/installer-locator') return 'Installer Locator — Find Certified XPEL Installers';
  if (route === '/installers') return 'Certified Installers Directory';
  if (route === '/installers/United_States') return 'United States XPEL Installers';
  if (route.startsWith('/installers/United_States/')) {
    const rest = route.replace('/installers/United_States/', '').split('/').map(formatSlugToTitle).join(' — ');
    return `XPEL Installers in ${rest}`;
  }
  if (route === '/shop') return 'Shop XPEL Storefront';
  if (route === '/blog') return 'XPEL Blog & Stories';
  if (route.startsWith('/blog/category/')) {
    return `Blog Category: ${formatSlugToTitle(route.split('/').pop())}`;
  }
  if (route.startsWith('/blog/')) {
    return formatSlugToTitle(route.split('/').pop());
  }
  if (route.startsWith('/shop/c/')) {
    const parts = route.replace('/shop/c/', '').split('/').map(formatSlugToTitle);
    return `Shop: ${parts.join(' / ')}`;
  }
  if (route.startsWith('/shop/')) {
    return formatSlugToTitle(route.replace('/shop/', ''));
  }
  const last = route.split('/').filter(Boolean).pop() || 'Page';
  return formatSlugToTitle(last);
}

function resolveRelativeUrl(rawUrl, pageDir) {
  if (!rawUrl) return rawUrl;
  const trimmed = decodeEntities(rawUrl).trim();
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('tel:') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('javascript:')
  ) {
    // Also convert https://www.xpel.com/... internal links to local routes if matching sitemap
    if (trimmed.startsWith('https://www.xpel.com/')) {
      const pathOnly = trimmed.slice('https://www.xpel.com'.length);
      const [p, suf = ''] = pathOnly.split(/(?=[?#])/);
      const snapped = snapToCanonicalRoute(p || '/');
      if (sitemapSet.has(snapped)) return snapped + suf;
    }
    return trimmed;
  }

  const hashIdx = trimmed.indexOf('#');
  const qIdx = trimmed.indexOf('?');
  let splitIdx = -1;
  if (hashIdx !== -1 && qIdx !== -1) splitIdx = Math.min(hashIdx, qIdx);
  else splitIdx = Math.max(hashIdx, qIdx);

  const basePart = splitIdx === -1 ? trimmed : trimmed.slice(0, splitIdx);
  const suffix = splitIdx === -1 ? '' : trimmed.slice(splitIdx);

  const posixDir = pageDir === '.' ? '' : pageDir + '/';
  let resolved = path.posix.normalize(posixDir + basePart);
  if (resolved.startsWith('/')) resolved = resolved.slice(1);

  if (resolved.startsWith('assets/')) {
    return '/' + resolved + suffix;
  }

  if (resolved === 'index.html' || resolved === '' || resolved === '.') {
    return '/' + suffix;
  }

  let routeCandidate = '/' + resolved;
  if (routeCandidate.endsWith('/index.html')) {
    routeCandidate = routeCandidate.slice(0, -'/index.html'.length) || '/';
  }

  // Handle Toolspea email-protection link cleanly
  if (routeCandidate.includes('cdn-cgi/l/email-protection')) {
    return '/contact-us';
  }

  const snapped = snapToCanonicalRoute(routeCandidate);
  return snapped + suffix;
}

function rewriteHtmlUrls(html, pageDir) {
  let out = html.replace(/\b(href|src|poster)="([^"]*)"/gi, (match, attr, val) => {
    return `${attr}="${resolveRelativeUrl(val, pageDir)}"`;
  });

  // Strip external srcset when local src="/assets/..." is already present on <img>
  out = out.replace(/<img\b[^>]*>/gi, (imgTag) => {
    if (imgTag.includes('src="/assets/')) {
      return imgTag.replace(/\s+srcset="https?:\/\/[^"]*"/gi, '');
    }
    return imgTag;
  });

  out = out.replace(/\bsrcset="([^"]*)"/gi, (match, val) => {
    const rewritten = val
      .split(',')
      .map((part) => {
        const tokens = part.trim().split(/\s+/);
        if (!tokens[0]) return part;
        tokens[0] = resolveRelativeUrl(tokens[0], pageDir);
        return tokens.join(' ');
      })
      .join(', ');
    return `srcset="${rewritten}"`;
  });

  out = out.replace(/url\((['"]?)([^'")]+)\1\)/gi, (match, quote, val) => {
    const resolved = resolveRelativeUrl(val, pageDir);
    return `url(${quote}${resolved}${quote})`;
  });

  return out;
}

const allCssSet = new Set();
const allInlineStylesSet = new Set();
const clonedPagesMap = new Map();
let sharedHeaderHtml = '';
let sharedFooterHtml = '';

const extractedProducts = new Map();
const extractedLocalImages = [];

for (const relFile of htmlFiles) {
  const fullPath = path.join(cloneRoot, relFile);
  const html = fs.readFileSync(fullPath, 'utf8');
  const pageDir = path.posix.dirname(relFile);
  const route = fileToRoute(relFile);
  const slug = routeToSlug(route);

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const rawTitle = rebrandText(titleMatch ? decodeEntities(titleMatch[1].trim()) : route);
  const descMatch = html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i);
  const description = rebrandText(descMatch ? decodeEntities(descMatch[1].trim()) : '');

  const headMatch = html.match(/<head>([\s\S]*?)<\/head>/i);
  const headHtml = headMatch ? headMatch[1] : '';

  const pageCss = [...headHtml.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/gi)]
    .map((m) => resolveRelativeUrl(m[1], pageDir))
    .filter((href) => href.startsWith('/assets/css/'));

  pageCss.forEach((c) => allCssSet.add(c));

  const inlineStyles = [...headHtml.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)]
    .map((m) => m[1].trim())
    .filter(Boolean);
  inlineStyles.forEach((s) => allInlineStylesSet.add(s));

  const headerMatch = html.match(/<header\b[^>]*>[\s\S]*?<\/header>/i);
  const mainMatch = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/i);
  const footerMatch = html.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/i);

  const headerHtml = headerMatch ? rebrandHtmlTextNodes(rewriteHtmlUrls(headerMatch[0], pageDir)) : '';
  const mainHtml = mainMatch ? rebrandHtmlTextNodes(rewriteHtmlUrls(mainMatch[0], pageDir)) : '';
  const footerHtml = footerMatch ? rebrandHtmlTextNodes(rewriteHtmlUrls(footerMatch[0], pageDir)) : '';

  const headerClassMatch = headerHtml.match(/<header[^>]*class="([^"]*)"/i);
  const headerClass = headerClassMatch ? headerClassMatch[1] : 'masthead dark';
  const layoutMatch = html.match(/<div class="(layout[^"]*)"/i);
  const layoutClass = layoutMatch ? layoutMatch[1] : 'layout';

  if (route === '/') {
    sharedHeaderHtml = headerHtml;
    sharedFooterHtml = footerHtml;
  }

  // Extract product cards
  for (const pm of mainHtml.matchAll(/<a[^>]+href="(\/shop\/[^"#?]+)"[^>]*class="[^"]*product-card[^"]*"[^>]*>([\s\S]*?)<\/a>/gi)) {
    const pRoute = pm[1];
    const body = pm[2];
    const nameMatch = body.match(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/i);
    const priceMatch = body.match(/class="price[^"]*"[^>]*>[\s\S]*?(\$[0-9.,]+)/i);
    const imgMatch = body.match(/src="(\/assets\/images\/[^"]+)"/i);
    const name = nameMatch ? decodeEntities(nameMatch[1].replace(/<[^>]+>/g, '').trim()) : titleForSitemapRoute(pRoute);
    const price = priceMatch ? priceMatch[1] : '$29.95';
    const image = imgMatch ? imgMatch[1] : '';
    if (!extractedProducts.has(pRoute)) {
      extractedProducts.set(pRoute, { route: pRoute, name, price, image });
    }
  }

  // Extract local hero/featured images
  for (const im of mainHtml.matchAll(/src="(\/assets\/images\/[^"]+)"/gi)) {
    if (!extractedLocalImages.includes(im[1]) && !im[1].includes('apple-touch-icon')) {
      extractedLocalImages.push(im[1]);
    }
  }

  const headings = [...mainHtml.matchAll(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/gi)]
    .map((m) => decodeEntities(m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()))
    .filter(Boolean)
    .slice(0, 8);

  const displayName = route === '/' ? 'Home — MAYBAH PPF (German Engineered)' : (headings[0] || rebrandText(titleForSitemapRoute(route)));

  const pagePayload = {
    route,
    slug,
    sourceFile: relFile,
    title: rawTitle,
    shortTitle: displayName,
    description,
    category: categorizeRoute(route),
    headerClass,
    layoutClass,
    css: pageCss,
    headings,
    mainHtml
  };

  fs.writeFileSync(path.join(outPagesDir, `${slug}.json`), JSON.stringify(pagePayload));

  clonedPagesMap.set(route, {
    route,
    slug,
    sourceFile: relFile,
    title: rawTitle,
    shortTitle: displayName,
    description,
    category: pagePayload.category,
    headings,
    isCloned: true,
    priority: route === '/' ? '1.0' : '0.8'
  });
}

// Write cloned pages index (25 exact pages)
const clonedSortedAZ = [...clonedPagesMap.values()].sort((a, b) =>
  a.shortTitle.localeCompare(b.shortTitle)
);
fs.writeFileSync(path.join(outDataDir, 'pagesIndex.json'), JSON.stringify(clonedSortedAZ, null, 2));

// Build master sitemap index combining 25 cloned + MAYBAH Elite/Standard variants + all remaining sitemap.xml routes
const maybahExtraRoutes = [
  { route: '/products/elite', priority: '0.9', title: 'MAYBAH ELITE Series (200 · 300 · 400 · 600)', category: 'Products' },
  { route: '/products/elite-200', priority: '0.9', title: 'MAYBAH ELITE 200 Series PPF', category: 'Products' },
  { route: '/products/elite-300', priority: '0.9', title: 'MAYBAH ELITE 300 Series PPF', category: 'Products' },
  { route: '/products/elite-400', priority: '0.9', title: 'MAYBAH ELITE 400 Series PPF', category: 'Products' },
  { route: '/products/elite-600', priority: '0.9', title: 'MAYBAH ELITE 600 Series PPF', category: 'Products' },
  { route: '/products/elite-color-ppf', priority: '0.9', title: 'MAYBAH ELITE Color PPF', category: 'Products' },
  { route: '/products/standard', priority: '0.9', title: 'MAYBAH STANDARD Series (Classic · Matte · Hydro)', category: 'Products' },
  { route: '/products/standard-classic', priority: '0.8', title: 'MAYBAH STANDARD Classic Shield PPF', category: 'Products' },
  { route: '/products/standard-matte', priority: '0.8', title: 'MAYBAH STANDARD Matte Satin PPF', category: 'Products' },
  { route: '/products/standard-hydro', priority: '0.8', title: 'MAYBAH STANDARD Hydro Guard PPF', category: 'Products' },
  { route: '/products/standard-color-ppf', priority: '0.8', title: 'MAYBAH STANDARD Color PPF', category: 'Products' }
];

const allSitemapPages = [];
const seen = new Set();

for (const mExtra of maybahExtraRoutes) {
  seen.add(mExtra.route);
  allSitemapPages.push({
    route: mExtra.route,
    slug: routeToSlug(mExtra.route),
    title: `${mExtra.title} | MAYBAH PPF`,
    shortTitle: mExtra.title,
    description: 'German-engineered paint protection film.',
    category: mExtra.category,
    headings: [mExtra.title],
    isCloned: false,
    priority: mExtra.priority
  });
}

for (const entry of sitemapRoutesRaw) {
  if (seen.has(entry.route)) continue;
  seen.add(entry.route);

  if (clonedPagesMap.has(entry.route)) {
    allSitemapPages.push({
      ...clonedPagesMap.get(entry.route),
      priority: entry.priority
    });
  } else {
    const cleanTitle = rebrandText(titleForSitemapRoute(entry.route));
    allSitemapPages.push({
      route: entry.route,
      slug: routeToSlug(entry.route),
      title: `${cleanTitle} | MAYBAH PPF`,
      shortTitle: cleanTitle,
      description: '',
      category: categorizeRoute(entry.route),
      headings: [cleanTitle],
      isCloned: false,
      priority: entry.priority
    });
  }
}

allSitemapPages.sort((a, b) => a.shortTitle.localeCompare(b.shortTitle));
fs.writeFileSync(path.join(outDataDir, 'allSitemapPages.json'), JSON.stringify(allSitemapPages, null, 2));

fs.writeFileSync(
  path.join(outDataDir, 'extractedCatalog.json'),
  JSON.stringify(
    {
      products: [...extractedProducts.values()],
      sampleImages: extractedLocalImages.slice(0, 40)
    },
    null,
    2
  )
);

fs.writeFileSync(
  path.join(outDataDir, 'layout.json'),
  JSON.stringify(
    {
      headerHtml: sharedHeaderHtml,
      footerHtml: sharedFooterHtml,
      allCss: [...allCssSet].sort(),
      inlineCss: [...allInlineStylesSet].join('\n')
    },
    null,
    2
  )
);

console.log(
  `Done: ${clonedSortedAZ.length} cloned pages, ${allSitemapPages.length} total sitemap pages, ${extractedProducts.size} extracted shop products.`
);
