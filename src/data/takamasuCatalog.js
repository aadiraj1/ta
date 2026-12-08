import { GLOBAL_MARKETS } from './globalMarkets';
import { TAKAMASU_BLOG_POST_MAP } from './takamasuBlogData';

export const FILM_VARIANTS = [
  {
    id: 'takamasu-7-5-mil',
    route: '/products/takamasu-7-5-mil',
    image: '/assets/takamasu/takamasu-7-5-mil-hero.jpg',
    applicationImage: '/assets/takamasu/takamasu-7-5-mil-application.jpg',
    name: 'TAKAMASU 7.5 mil PPF',
    thickness: '7.5 mil',
    finish: 'Clear Gloss',
    warrantyYears: 6,
    warrantyDuration: '6 Years',
    seriesCode: 'TKM-75',
    summary:
      'Precision clear-gloss aliphatic TPU engineered for complex front bumpers, deep aero intakes, tight mirror caps, and full-body daily protection.',
    recommendedFor: 'Full-body wraps, intricate sports-car bumpers, daily commuters',
    highlights: [
      '6-Year TAKAMASU Manufacturer Warranty',
      'High-stretch conformability around tight curves',
      'Optical clear-gloss top-coat with zero orange-peel haze',
      'Hydrophobic beading & heat-activated swirl recovery'
    ]
  },
  {
    id: 'takamasu-8-5-mil',
    route: '/products/takamasu-8-5-mil',
    image: '/assets/takamasu/takamasu-8-5-mil-hero.jpg.jpg',
    applicationImage: '/assets/takamasu/takamasu-8-5-mil-application.jpg',
    name: 'TAKAMASU 8.5 mil PPF',
    thickness: '8.5 mil',
    finish: 'Clear Gloss',
    warrantyYears: 8,
    warrantyDuration: '8 Years',
    seriesCode: 'TKM-85',
    summary:
      'Heavy-gauge clear-gloss aliphatic TPU built for maximum stone-chip kinetic absorption on expressways, track front ends, SUVs, and gravel-exposed rockers.',
    recommendedFor: 'Highway hoods, track front packs, SUVs, gravel-exposed rockers',
    highlights: [
      '8-Year TAKAMASU Manufacturer Warranty',
      'Extra 8.5 mil elastomeric cushion for high-speed impacts',
      'UV-resistant non-yellowing Japanese TPU core',
      'Hydrophobic beading & heat-activated swirl recovery'
    ]
  }
];

export const COLOR_PPF = {
  title: 'TAKAMASU Color PPF',
  route: '/products/color-paint-protection-film',
  install: 'Color options and finishes',
  warrantyYears: 5,
  warrantyDuration: '5 Years',
  seriesCode: 'TKM-CP',
  summary:
    'True polyurethane paint protection combined with a seamless OEM-grade color transformation—shielding factory paint underneath while changing your finish.',
  swatches: [
    { name: 'Liquid Silver', hex: '#A5AAB0', finish: 'Metallic Gloss', image: '/assets/takamasu/colors/takamasu-color-liquid-silver.jpg' },
    { name: 'Obsidian Black', hex: '#141518', finish: 'Deep Gloss', image: '/assets/takamasu/colors/takamasu-color-obsidian-black.jpg' },
    { name: 'Racing Red', hex: '#C8102E', finish: 'Ultra Gloss', image: '/assets/takamasu/colors/takamasu-color-racing-red.jpg' },
    { name: 'Emerald Green', hex: '#1B4332', finish: 'Metallic Satin', image: '/assets/takamasu/colors/takamasu-color-emerald-green.jpg' },
    { name: 'Cobalt Blue', hex: '#1864AB', finish: 'Deep Gloss', image: '/assets/takamasu/colors/takamasu-color-cobalt-blue.jpg' },
    { name: 'Ceramic Pearl', hex: '#E9ECEF', finish: 'Pearl Gloss', image: '/assets/takamasu/colors/takamasu-color-ceramic-pearl.jpg' },
    { name: 'Matte Bronze', hex: '#6F5E4D', finish: 'Stealth Satin', image: '/assets/takamasu/colors/takamasu-color-matte-bronze.jpg' },
    { name: 'Asphalt Grey', hex: '#5C636A', finish: 'Ultra Gloss', image: '/assets/takamasu/colors/takamasu-color-asphalt-grey.jpg' }
  ]
};

export const PPF_LAYER_STACK = [
  {
    layer: 'Layer 01 · Top-Coat',
    title: 'Hydrophobic Self-Healing Elastomer',
    detail: 'Low-surface-energy barrier that beads water, resists bug acid and road film, and levels light wash swirls when warmed.'
  },
  {
    layer: 'Layer 02 · Impact Core',
    title: 'Japanese Aliphatic TPU (7.5 / 8.5 mil / Color)',
    detail: 'Cleanroom-extruded polyurethane core engineered in Japan to disperse stone-chip energy without yellowing or distortion.'
  },
  {
    layer: 'Layer 03 · Bonding Layer',
    title: 'Calibrated Acrylic PSA Adhesive',
    detail: 'Glides cleanly with slip solution for distortion-free DAP alignment and locks down wrapped edges after 24–48 hours.'
  },
  {
    layer: 'Layer 04 · Carrier',
    title: 'Optical PET Release Liner',
    detail: 'High-clarity protective liner preserving adhesive purity from Japanese manufacturing to detailing studio bay.'
  }
];

export const PPF_COVERAGE_PACKAGES = [
  {
    title: 'Partial Front Shield',
    panels: 'Leading hood edge, front bumper, front fenders (partial), side mirrors',
    recommended: 'TAKAMASU 7.5 mil (6-Yr)',
    detail: 'Essential entry defense for daily city driving against low-speed gravel and parking scuffs.'
  },
  {
    title: 'Full Front Track Pack',
    panels: 'Full hood, full front bumper, full front fenders, headlights, mirror caps, A-pillars',
    recommended: 'TAKAMASU 8.5 mil (8-Yr)',
    detail: 'Seam-free leading-edge defense for highway commuters, sports cars, and track-day vehicles.'
  },
  {
    title: 'Full-Body Clear Gloss',
    panels: 'All painted exterior panels wrapped cleanly with tucked edges where panel gaps allow',
    recommended: '7.5 mil + 8.5 mil Hybrid',
    detail: 'Complete 360-degree protection preserving factory paint finish and resale value.'
  },
  {
    title: 'Full-Body Color PPF',
    panels: 'Complete exterior transformation in any of 8 gloss, pearl, or stealth satin finishes',
    recommended: 'TAKAMASU Color PPF (5-Yr)',
    detail: 'Replaces vulnerable vinyl wraps with genuine stone-chip urethane protection and reversible OEM paint.'
  }
];

export const MANUFACTURING_COUNTRY = 'Japan';

export const MARKET_REGIONS_LABEL = 'Asia, Europe, the Americas, Oceania and Antarctica';

export const SERVICE_MARKETS = GLOBAL_MARKETS.map((region) => ({
  name: region.name,
  detail: region.subregions.map((subregion) => subregion.name).join(' · ')
}));

export const PPF_FEATURES = [
  {
    title: 'Hydrophobic water beading',
    description: 'High-contact-angle top-coat causes water, mud, and road spray to bead and roll off cleanly, simplifying routine washes.'
  },
  {
    title: 'Heat-activated self-healing',
    description: 'Ambient sunlight, warm water, or gentle bay heat relaxes light surface-level wash marks back to an optically smooth finish.'
  }
];

const RETIRED_FILM_ROUTES = new Set([
  '/products/stealth',
  '/products/ultimate-plus',
  '/shop/c/protection-films/custom-length/stealth-ppf',
  '/shop/c/protection-films/custom-length/ultimate-plus-ppf',
  '/shop/stealth-custom-length',
  '/shop/ultimate-plus-10-mil-custom-length',
  '/shop/ultimate-plus-custom-length'
]);

export function isRetiredFilmRoute(route) {
  return RETIRED_FILM_ROUTES.has(route);
}

const EMPTY_SHOP_SUBCATEGORIES = new Map([
  ['/shop/c/care-detailing/interior/chemicals', '/shop/c/care-detailing/interior'],
  ['/shop/c/lifestyle/accessories', '/shop/c/lifestyle'],
  ['/shop/c/lifestyle/apparel/hats', '/shop/c/lifestyle'],
  ['/shop/c/lifestyle/apparel/shorts', '/shop/c/lifestyle'],
  ['/shop/c/lifestyle/stickers', '/shop/c/lifestyle'],
  ['/shop/c/protection-films/universal-fit/door-cups', '/shop/c/protection-films/universal-fit'],
  ['/shop/c/protection-films/universal-fit/door-edge-guard', '/shop/c/protection-films/universal-fit']
]);

export function getShopRedirectRoute(route) {
  return EMPTY_SHOP_SUBCATEGORIES.get(route) || null;
}

export function isVisibleInSiteDirectory(route) {
  const isLegacyBlogPost =
    route.startsWith('/blog/') &&
    !route.startsWith('/blog/category/') &&
    !TAKAMASU_BLOG_POST_MAP.has(route.toLowerCase());

  return !isRetiredFilmRoute(route) &&
    !EMPTY_SHOP_SUBCATEGORIES.has(route) &&
    !isLegacyBlogPost &&
    route !== '/all-pages' &&
    route !== '/installers' &&
    !route.startsWith('/installers/');
}
