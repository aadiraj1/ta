const PPF_EXACT_ROUTES = new Set([
  '/products/takamasu-7-5-mil',
  '/products/takamasu-8-5-mil',
  '/products/color-paint-protection-film',
  '/products/windshield-protection-film',
  '/products/headlight-protection-film',
  '/products/interior-protection-film',
  '/products/armor',
  '/products/marine-protection-film',
  '/products/bike-protection-film',
  '/products/motorcycle-protection-film',
  '/shop/armor-custom-length',
  '/shop/helmet-protection-kit'
]);

export function isPpfProductRoute(route = '', category = '') {
  const lower = String(route).toLowerCase();
  if (category === 'Paint Protection Film') return true;
  if (PPF_EXACT_ROUTES.has(lower)) return true;
  if (lower.startsWith('/products/category/')) return true;
  if (lower.startsWith('/shop/c/protection-films/custom-length')) return true;
  if (lower.includes('-protection-film')) return true;
  return false;
}

const SPECIFIC_PRICES_JPY = new Map([
  ['/shop/takamasu-ppf-starter-installation-bundle', 24800],
  ['/shop/takamasu-ppf-aftercare-cleaner', 3600],
  ['/shop/takamasu-hydro-sealant', 5400],
  ['/shop/takamasu-ceramic-coating', 14800],
  ['/shop/takamasu-ppf-installation-kit', 18500],
  ['/shop/takamasu-professional-squeegee-set', 4900],
  ['/shop/takamasu-plush-detailing-microfiber-pack', 3400],
  ['/shop/takamasu-ppf-slip-solution-concentrate', 4200],
  ['/shop/takamasu-ppf-tack-solution', 3900],
  ['/shop/takamasu-decontamination-clay-bar-kit', 4600],
  ['/shop/takamasu-isopropanol-surface-prep', 3200],
  ['/shop/takamasu-ppf-edge-sealer', 4100],
  ['/shop/takamasu-ppf-forming-heat-gun', 16500],
  ['/shop/takamasu-infrared-surface-thermometer', 9800],
  ['/shop/takamasu-magnetic-panel-holding-kit', 6400],
  ['/shop/takamasu-film-cutting-ruler', 3500],
  ['/shop/takamasu-ph-neutral-wash-shampoo', 3300],
  ['/shop/takamasu-wheel-iron-remover', 3800],
  ['/shop/takamasu-precision-edge-tweezers', 2800],
  ['/shop/takamasu-precision-edge-cutting-knife', 3100],
  ['/shop/1100-gsm-blue-16-x-16-microfiber-towel', 2400],
  ['/shop/200-gsm-red-16-x-16-microfiber-towel', 1900],
  ['/shop/260-gsm-microfiber', 2100],
  ['/shop/260-gsm-microsuede', 2200],
  ['/shop/300-gsm-microfibers', 2500],
  ['/shop/300-gsm-waffle-weave-microfiber', 2600],
  ['/shop/360-gsm-microfibers', 2900],
  ['/shop/400-gsm-microfibers', 3200],
  ['/shop/470-gsm-microfibers', 3500],
  ['/shop/3-8-pressure-washer-swivel-fittings-2-pack', 4400],
  ['/shop/xpel-absorbent-installation-mat-30-x-58', 8900],
  ['/shop/autoscrub-pads-mitts', 4500],
  ['/shop/club-xpel-long-sleeve-tee', 5800],
  ['/shop/club-xpel-short-sleeve-tee', 4400],
  ['/shop/dirt-pic', 2300],
  ['/shop/ez-tint-tool', 2700],
  ['/shop/foam-cannon-dual-connector-accessory-splitter-foam-cannon-and-pressure-wash-combination', 7600],
  ['/shop/xpel-3-pack-ceramic-coating-care-kit', 9600],
  ['/shop/xpel-3-pack-interior-care-kit', 8400],
  ['/shop/xpel-3-pack-paint-paint-protection-film-glass-care-kit', 9200],
  ['/shop/xpel-5-gallon-wash-bucket-with-grit-guard-lid-not-included', 4800],
  ['/shop/xpel-ceramic-boost', 5200],
  ['/products/automotive-ceramic-coating', 16800],
  ['/products/marine-ceramic-coating', 19500],
  ['/products/aircraft-ceramic-coating', 22000],
  ['/products/automotive-window-tint', 18000],
  ['/products/marine-window-film', 21000],
  ['/products/solar-control', 17500],
  ['/products/decorative', 14500],
  ['/products/safety-and-security', 19000]
]);

export function formatJpy(amount) {
  return `¥${Number(amount || 0).toLocaleString('ja-JP')}`;
}

export function getPurchasablePrice(route, category = '') {
  if (isPpfProductRoute(route, category)) return null;
  if (SPECIFIC_PRICES_JPY.has(route)) {
    const amount = SPECIFIC_PRICES_JPY.get(route);
    return { amount, formatted: formatJpy(amount) };
  }
  return { amount: 4500, formatted: formatJpy(4500) };
}
