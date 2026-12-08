import allSitemapPages from './allSitemapPages.json';
import extractedCatalog from './extractedCatalog.json';
import { GLOBAL_MARKETS } from './globalMarkets';
import {
  TAKAMASU_BLOG_POST_MAP,
  buildFallbackBlogPost
} from './takamasuBlogData';
import {
  getPurchasablePrice,
  isPpfProductRoute
} from './takamasuShopPricing';
import {
  COLOR_PPF,
  FILM_VARIANTS,
  MARKET_REGIONS_LABEL,
  MANUFACTURING_COUNTRY,
  PPF_COVERAGE_PACKAGES,
  PPF_FEATURES,
  PPF_LAYER_STACK,
  SERVICE_MARKETS,
  isRetiredFilmRoute
} from './takamasuCatalog';
import {
  LEGACY_SHOP_PRODUCT_IMAGES,
  REMOVED_TAKAMASU_SHOP_PRODUCT_ROUTES,
  TAKAMASU_SHOP_PRODUCTS
} from './takamasuShopProducts';

const PRODUCT_HERO_IMAGES = {
  '/products/windshield-protection-film': {
    src: '/assets/takamasu/products/akamasu-windshield-protection-film.jpg.jpg',
    alt: 'TAKAMASU windshield protection film'
  },
  '/products/interior-protection-film': {
    src: '/assets/takamasu/products/takamasu-interior-protection-film.jpg.jpg',
    alt: 'TAKAMASU interior protection film'
  },
  '/products/headlight-protection-film': {
    src: '/assets/takamasu/products/takamasu-headlight-protection-film.jpg.jpg',
    alt: 'TAKAMASU headlight protection film'
  },
  '/products/automotive-window-tint': {
    src: '/assets/takamasu/products/takamasu-automotive-window-tint.jpg.jpg',
    alt: 'TAKAMASU automotive window tint'
  },
  '/products/automotive-ceramic-coating': {
    src: '/assets/takamasu/products/takamasu-automotive-ceramic-coating.jpg.jpg',
    alt: 'TAKAMASU automotive ceramic coating'
  },
  '/products/armor': {
    src: '/assets/takamasu/products/takamasu-heavy-duty-armor-film.jpg.jpg',
    alt: 'TAKAMASU heavy-duty armor film'
  }
};

const COVERAGE_HERO_IMAGES = {
  '/coverage/automotive': {
    src: '/assets/takamasu/coverage/takamasu-coverage-automotive.jpg.jpg',
    alt: 'TAKAMASU protection for automotive applications'
  },
  '/coverage/marine': {
    src: '/assets/takamasu/coverage/takamasu-coverage-marine.jpg.jpg',
    alt: 'TAKAMASU protection for marine applications'
  },
  '/coverage/bike': {
    src: '/assets/takamasu/coverage/takamasu-coverage-bike.jpg.jpg',
    alt: 'TAKAMASU protection for bicycles'
  },
  '/coverage/motorcycle': {
    src: '/assets/takamasu/coverage/takamasu-coverage-motorcycle.jpg.jpg',
    alt: 'TAKAMASU protection for motorcycles'
  },
  '/coverage/home_and_office': {
    src: '/assets/takamasu/coverage/takamasu-coverage-architecture.jpg.jpg',
    alt: 'TAKAMASU coverage for home and office applications'
  }
};

const BUSINESS_HERO_IMAGES = {
  '/for-business': {
    src: '/assets/takamasu/takamasu-commercial-dealer-solutions.jpg',
    alt: 'TAKAMASU commercial and dealer solutions'
  },
  '/for-business/dealers': {
    src: '/assets/takamasu/takamasu-dealer-partnership.jpg',
    alt: 'TAKAMASU dealer partnership'
  },
  '/for-business/oem': {
    src: '/assets/takamasu/takamasu-oem-auto-group-solutions.jpg',
    alt: 'TAKAMASU OEM and auto group solutions'
  },
  '/dap': {
    src: '/assets/takamasu/takamasu-vehicle-pattern-software.jpg',
    alt: 'Vehicle pattern software for TAKAMASU'
  },
  '/training-certifications': {
    src: '/assets/takamasu/takamasu-ppf-installer-training.jpg',
    alt: 'TAKAMASU PPF installer training'
  }
};

const SHOP_CATEGORY_HERO_IMAGES = {
  '/shop': {
    src: '/assets/takamasu/shop/takamasu-shop-preview-hero.jpg.jpg',
    alt: 'TAKAMASU shop product collection'
  },
  '/shop/c/care-detailing': {
    src: '/assets/takamasu/shop/takamasu-care-detailing-category.jpg.jpg',
    alt: 'TAKAMASU care and detailing products'
  },
  '/shop/c/care-detailing/exterior': {
    src: '/assets/takamasu/Gemini_Generated_Image_us7an4us7an4us7a.jpg',
    alt: 'TAKAMASU wheel and tire cleaner with detailing brushes'
  },
  '/shop/c/care-detailing/exterior/washing': {
    src: '/assets/takamasu/takamasu-care-safe-washing.jpg.jpg',
    alt: 'Safe exterior washing for a vehicle protected with TAKAMASU PPF'
  },
  '/shop/c/care-detailing/interior': {
    src: '/assets/takamasu/Gemini_Generated_Image_s70tm6s70tm6s70t.jpg',
    alt: 'TAKAMASU leather cleaner and conditioner'
  },
  '/shop/c/care-detailing/microfibers': {
    src: '/assets/shop/takamasu-product-microfiber-pack.jpg',
    alt: 'TAKAMASU detailing microfiber pack'
  },
  '/shop/c/installation-tools': {
    src: '/assets/takamasu/takamasu-professional-installation-tools.jpg',
    alt: 'TAKAMASU professional installation tools'
  },
  '/shop/c/protection-films/universal-fit': {
    src: '/assets/takamasu/takamasu-universal-diy-protection-kits.jpg',
    alt: 'TAKAMASU universal and DIY protection kits'
  },
  '/shop/c/protection-films': {
    src: '/assets/takamasu/takamasu-8-5-mil-hero.jpg.jpg',
    alt: 'TAKAMASU clear-gloss paint protection film'
  },
  '/shop/c/protection-films/universal-fit/do-it-yourself-kits': {
    src: '/assets/takamasu/takamasu-universal-diy-protection-kits.jpg',
    alt: 'TAKAMASU universal and DIY protection kits'
  }
};

const SHOP_CATEGORY_DESCRIPTIONS = {
  '/shop/c/protection-films':
    'Explore TAKAMASU PPF: two clear-gloss options in 7.5 mil and 8.5 mil, plus Color PPF presented by color and finish.',
  '/shop/c/protection-films/universal-fit':
    'Explore PPF installation kits and helmet protection kits for planned film and surface-protection projects.',
  '/shop/c/installation-tools':
    'Explore PPF installation tools, squeegees, film-handling equipment, and cutting aids for a well-organized workflow.',
  '/shop/c/lifestyle':
    'Explore Club TAKAMASU PPF apparel, including long- and short-sleeve tee styles.'
};

const SHOP_CATEGORY_TITLES = {
  '/shop/c/protection-films': 'Protection Film Rolls',
  '/shop/c/protection-films/universal-fit': 'Universal Fit & DIY Kits',
  '/shop/c/installation-tools': 'Installation Tools & Squeegees',
  '/shop/c/lifestyle': 'Apparel & Lifestyle'
};

const SHOP_PRODUCTS = (() => {
  const byRoute = new Map(extractedCatalog.products.map((p) => [p.route, p]));
  const allShopRoutes = allSitemapPages.filter(
    (p) =>
      p.route.startsWith('/shop/') &&
      !p.route.startsWith('/shop/c/') &&
      !isRetiredFilmRoute(p.route) &&
      LEGACY_SHOP_PRODUCT_IMAGES.has(p.route) &&
      !REMOVED_TAKAMASU_SHOP_PRODUCT_ROUTES.has(p.route)
  );
  const legacyProducts = allShopRoutes.map((p) => {
    const existing = byRoute.get(p.route);
    const pricing = getPurchasablePrice(p.route);
    return {
      route: p.route,
      name: existing?.name || p.shortTitle,
      price: pricing ? pricing.formatted : '',
      unitPrice: pricing ? pricing.amount : 0,
      image: LEGACY_SHOP_PRODUCT_IMAGES.get(p.route) || ''
    };
  });
  const suppliedProducts = TAKAMASU_SHOP_PRODUCTS.map((product) => {
    const pricing = getPurchasablePrice(product.route, product.category);
    return {
      ...product,
      price: pricing ? pricing.formatted : '',
      unitPrice: pricing ? pricing.amount : 0
    };
  });
  return [
    ...suppliedProducts,
    ...legacyProducts
  ];
})();

const routesForCustomCategory = (category) =>
  new Set(SHOP_PRODUCTS.filter((product) => product.category === category).map((product) => product.route));
const combineRouteSets = (...routeSets) => new Set(routeSets.flatMap((routes) => [...routes]));
const FILM_ROLL_PRODUCTS = [
  ...FILM_VARIANTS.map((variant) => ({
    route: variant.route,
    name: variant.name,
    image: variant.image,
    detail: `${variant.thickness} · ${variant.finish}`,
    category: 'Paint Protection Film'
  })),
  {
    route: COLOR_PPF.route,
    name: COLOR_PPF.title,
    image: '/assets/takamasu/takamasu-color-ppf-hero.jpg',
    detail: `${COLOR_PPF.swatches.length} color and finish options`,
    category: 'Paint Protection Film'
  }
];

const MICROFIBER_ROUTES = new Set([
  '/shop/takamasu-plush-detailing-microfiber-pack',
  '/shop/1100-gsm-blue-16-x-16-microfiber-towel',
  '/shop/200-gsm-red-16-x-16-microfiber-towel',
  '/shop/260-gsm-microfiber',
  '/shop/260-gsm-microsuede',
  '/shop/300-gsm-microfibers',
  '/shop/300-gsm-waffle-weave-microfiber',
  '/shop/360-gsm-microfibers',
  '/shop/400-gsm-microfibers',
  '/shop/470-gsm-microfibers'
]);

const EXTERIOR_CARE_ROUTES = new Set([
  '/shop/takamasu-ppf-aftercare-cleaner',
  '/shop/takamasu-hydro-sealant',
  '/shop/takamasu-ceramic-coating',
  '/shop/takamasu-decontamination-clay-bar-kit',
  '/shop/takamasu-ph-neutral-wash-shampoo',
  '/shop/takamasu-wheel-iron-remover',
  '/shop/3-8-pressure-washer-swivel-fittings-2-pack',
  '/shop/autoscrub-pads-mitts',
  '/shop/dirt-pic',
  '/shop/foam-cannon-dual-connector-accessory-splitter-foam-cannon-and-pressure-wash-combination',
  '/shop/xpel-3-pack-ceramic-coating-care-kit',
  '/shop/xpel-3-pack-paint-paint-protection-film-glass-care-kit',
  '/shop/xpel-5-gallon-wash-bucket-with-grit-guard-lid-not-included',
  '/shop/xpel-ceramic-boost'
]);

const INTERIOR_CARE_ROUTES = new Set([
  '/shop/260-gsm-microsuede',
  '/shop/xpel-3-pack-interior-care-kit'
]);
const DIY_KIT_ROUTES = combineRouteSets(
  routesForCustomCategory('Kits & Bundles'),
  new Set(['/shop/helmet-protection-kit'])
);
const INSTALLATION_CHEMICAL_ROUTES = routesForCustomCategory('Installation Chemicals');
const PHYSICAL_INSTALLATION_TOOL_ROUTES = combineRouteSets(
  routesForCustomCategory('Installation Tools'),
  new Set(['/shop/xpel-absorbent-installation-mat-30-x-58', '/shop/ez-tint-tool'])
);
const SQUEEGEE_ROUTES = new Set(['/shop/takamasu-professional-squeegee-set']);
const INSTALLATION_TOOL_ROUTES = combineRouteSets(PHYSICAL_INSTALLATION_TOOL_ROUTES, SQUEEGEE_ROUTES);
const CARE_DETAILING_ROUTES = combineRouteSets(
  routesForCustomCategory('Care & Detailing'),
  MICROFIBER_ROUTES,
  EXTERIOR_CARE_ROUTES,
  INTERIOR_CARE_ROUTES
);
const EXTERIOR_ACCESSORY_ROUTES = new Set([
  '/shop/3-8-pressure-washer-swivel-fittings-2-pack',
  '/shop/autoscrub-pads-mitts',
  '/shop/dirt-pic',
  '/shop/foam-cannon-dual-connector-accessory-splitter-foam-cannon-and-pressure-wash-combination',
  '/shop/xpel-5-gallon-wash-bucket-with-grit-guard-lid-not-included'
]);
const EXTERIOR_DECON_ROUTES = new Set([
  '/shop/takamasu-decontamination-clay-bar-kit',
  '/shop/takamasu-wheel-iron-remover',
  '/shop/autoscrub-pads-mitts',
  '/shop/dirt-pic'
]);
const EXTERIOR_KIT_ROUTES = new Set([
  '/shop/takamasu-decontamination-clay-bar-kit',
  '/shop/xpel-3-pack-ceramic-coating-care-kit',
  '/shop/xpel-3-pack-paint-paint-protection-film-glass-care-kit'
]);
const EXTERIOR_PROTECT_MAINTAIN_ROUTES = new Set([
  '/shop/takamasu-ppf-aftercare-cleaner',
  '/shop/takamasu-hydro-sealant',
  '/shop/takamasu-ceramic-coating',
  '/shop/takamasu-wheel-iron-remover',
  '/shop/xpel-3-pack-ceramic-coating-care-kit',
  '/shop/xpel-3-pack-paint-paint-protection-film-glass-care-kit',
  '/shop/xpel-ceramic-boost'
]);
const EXTERIOR_WASHING_ROUTES = new Set([
  '/shop/takamasu-ph-neutral-wash-shampoo',
  '/shop/3-8-pressure-washer-swivel-fittings-2-pack',
  '/shop/autoscrub-pads-mitts',
  '/shop/foam-cannon-dual-connector-accessory-splitter-foam-cannon-and-pressure-wash-combination',
  '/shop/xpel-5-gallon-wash-bucket-with-grit-guard-lid-not-included'
]);
const INTERIOR_KIT_ROUTES = new Set(['/shop/xpel-3-pack-interior-care-kit']);
const INTERIOR_MICROFIBER_ROUTES = new Set([
  '/shop/200-gsm-red-16-x-16-microfiber-towel',
  '/shop/260-gsm-microsuede'
]);
const LIFESTYLE_ROUTES = new Set([
  '/shop/club-xpel-long-sleeve-tee',
  '/shop/club-xpel-short-sleeve-tee'
]);
const ARMOR_ROUTES = new Set(['/shop/armor-custom-length']);

const SHOP_CATEGORY_PRODUCT_ROUTES = new Map([
  ['/shop/c/care-detailing', CARE_DETAILING_ROUTES],
  ['/shop/c/care-detailing/accessories', EXTERIOR_ACCESSORY_ROUTES],
  ['/shop/c/care-detailing/exterior', combineRouteSets(EXTERIOR_CARE_ROUTES, MICROFIBER_ROUTES)],
  ['/shop/c/care-detailing/exterior/decon', EXTERIOR_DECON_ROUTES],
  ['/shop/c/care-detailing/exterior/kits', EXTERIOR_KIT_ROUTES],
  ['/shop/c/care-detailing/exterior/microfiber-towels', MICROFIBER_ROUTES],
  ['/shop/c/care-detailing/exterior/protect-maintain', EXTERIOR_PROTECT_MAINTAIN_ROUTES],
  ['/shop/c/care-detailing/exterior/washing', EXTERIOR_WASHING_ROUTES],
  ['/shop/c/care-detailing/interior', INTERIOR_CARE_ROUTES],
  ['/shop/c/care-detailing/interior/chemicals', new Set()],
  ['/shop/c/care-detailing/interior/kits', INTERIOR_KIT_ROUTES],
  ['/shop/c/care-detailing/interior/microfiber-towels', INTERIOR_MICROFIBER_ROUTES],
  ['/shop/c/care-detailing/microfibers', MICROFIBER_ROUTES],
  ['/shop/c/installation-tools', INSTALLATION_TOOL_ROUTES],
  ['/shop/c/installation-tools/install-chemicals', INSTALLATION_CHEMICAL_ROUTES],
  ['/shop/c/installation-tools/install-tools', PHYSICAL_INSTALLATION_TOOL_ROUTES],
  ['/shop/c/installation-tools/squeegees', SQUEEGEE_ROUTES],
  ['/shop/c/lifestyle', LIFESTYLE_ROUTES],
  ['/shop/c/lifestyle/accessories', new Set()],
  ['/shop/c/lifestyle/apparel', LIFESTYLE_ROUTES],
  ['/shop/c/lifestyle/apparel/hats', new Set()],
  ['/shop/c/lifestyle/apparel/outerwear', new Set(['/shop/club-xpel-long-sleeve-tee'])],
  ['/shop/c/lifestyle/apparel/shirts', LIFESTYLE_ROUTES],
  ['/shop/c/lifestyle/apparel/shorts', new Set()],
  ['/shop/c/lifestyle/stickers', new Set()],
  ['/shop/c/protection-films/custom-length', ARMOR_ROUTES],
  ['/shop/c/protection-films/custom-length/armor-ppf', ARMOR_ROUTES],
  ['/shop/c/protection-films/custom-length/stealth-ppf', new Set()],
  ['/shop/c/protection-films/custom-length/ultimate-plus-ppf', new Set()],
  ['/shop/c/protection-films/universal-fit', DIY_KIT_ROUTES],
  ['/shop/c/protection-films/universal-fit/do-it-yourself-kits', DIY_KIT_ROUTES],
  ['/shop/c/protection-films/universal-fit/door-cups', new Set()],
  ['/shop/c/protection-films/universal-fit/door-edge-guard', new Set()]
]);

function getShopProductsForRoute(route) {
  if (route === '/shop') return SHOP_PRODUCTS;
  if (route === '/shop/c/protection-films') return FILM_ROLL_PRODUCTS;
  const categoryRoutes = SHOP_CATEGORY_PRODUCT_ROUTES.get(route);
  return categoryRoutes
    ? SHOP_PRODUCTS.filter((product) => categoryRoutes.has(product.route))
    : [];
}

function buildBaseSitemapPageData(meta) {
  const route = meta.route;
  const title = meta.shortTitle;

  const legalPages = {
    '/legal': {
      eyebrow: 'TAKAMASU PPF LEGAL CENTER',
      title: 'Legal Center',
      subtitle: 'Clear information about privacy, website use, cookies, California rights, and purchasing terms.',
      contentSections: [
        { title: 'Privacy and personal information', body: 'Review how TAKAMASU PPF may collect, use, share, and protect personal information when you use our website, submit a form, create an account, or purchase a product. See the Privacy Policy for the full overview.' },
        { title: 'Website terms', body: 'The Terms & Conditions explain rules for using this website, permitted use, intellectual property, warranties, liability limitations, and governing-law concepts.' },
        { title: 'California privacy rights', body: 'California residents can review additional rights and disclosures about personal information, categories of information, purposes of use, and privacy choices.' },
        { title: 'Cookie choices', body: 'Learn what cookies and similar technologies do, which types may be used, and how to manage browser and device settings.' },
        { title: 'Authorized dealer purchasing', body: 'TAKAMASU PPF products are made available through registered, authorized dealers and installers. Complete the applicable registration process and confirm authorized status before placing an order or arranging installation.' },
        { title: 'Purchasing terms', body: 'Purchasing terms cover authorized sales, dealer registration, ordering, availability, pricing, payment, delivery, installation responsibilities, cancellations, returns, and warranty claims.' },
        { title: 'Warranty eligibility', body: 'Warranty eligibility and coverage generally require use of a TAKAMASU PPF authorized dealer or installer and may require installation records, proof of purchase, product identifiers, customer details, and timely claim submission.' },
        { title: 'Questions or requests', body: 'Use the Contact Us page for legal, privacy, accessibility, purchasing, or policy questions. Include the page name and as much relevant context as possible.' }
      ]
    },
    '/legal/privacy-policy': {
      eyebrow: 'PRIVACY NOTICE',
      title: 'Privacy Policy',
      subtitle: 'Effective: December 7, 2026. This policy describes information practices for TAKAMASU PPF websites and related services.',
      contentSections: [
        { title: 'Information we collect', body: 'We may collect information you provide directly, such as your name, email address, telephone number, company, shipping or billing details, vehicle or project information, and message content. We may also collect device, browser, location, referral, and usage information when you interact with our services.' },
        { title: 'Information collected automatically', body: 'Our systems may automatically receive log data, IP address, device identifiers, browser type, operating system, pages viewed, links selected, visit dates and times, and approximate location. These data may help us operate, secure, analyze, and improve the website.' },
        { title: 'How information is used', body: 'Personal information may be used to respond to requests, provide products or services, process and fulfill orders, administer accounts, communicate updates, improve products and website performance, prevent fraud, comply with law, and protect our customers and systems.' },
        { title: 'Cookies and analytics', body: 'Cookies and similar technologies may remember preferences, understand website activity, measure campaigns, and support security. Your browser settings and available consent controls may allow you to restrict or delete cookies. See the Cookie Policy for more detail.' },
        { title: 'How information may be shared', body: 'Information may be shared with authorized service providers, installers or dealers acting on a supported request, payment or shipping providers, professional advisers, affiliates, and legal or regulatory authorities when appropriate. Some information may be shared as part of a merger, financing, sale, or transfer of business assets.' },
        { title: 'Choices and controls', body: 'You may review, update, correct, or request deletion of your personal information where applicable. You may opt out of marketing communications using the unsubscribe option or by contacting us. Certain account, legal, security, or transaction records may need to be retained.' },
        { title: 'Data security', body: 'We use reasonable administrative, technical, and organizational safeguards designed to protect personal information. No internet transmission or storage system can be guaranteed completely secure; please use appropriate care when submitting sensitive information.' },
        { title: 'Children and international visitors', body: 'Our website is intended for general audiences and is not directed to children under the age required to provide consent without a parent or guardian. If you visit from outside our operating region, your information may be processed in a jurisdiction with different privacy rules.' },
        { title: 'Policy updates and contact', body: 'We may update this policy to reflect business, technology, or legal changes. The effective date above shows the latest revision. For privacy questions or requests, use the Contact Us page and identify the Privacy Policy in your message.' }
      ],
      faqs: [
        { q: 'What information might TAKAMASU collect?', a: 'We may collect information you submit and technical or usage data collected automatically through your interaction with the website.' },
        { q: 'How do I request a privacy choice?', a: 'Use the Contact Us page and clearly describe the information or privacy action you are requesting.' },
        { q: 'Does this policy cover cookies?', a: 'It provides an overview. The Cookie Policy explains cookie categories and browser controls in more detail.' }
      ]
    },
    '/legal/terms-conditions': {
      eyebrow: 'WEBSITE TERMS',
      title: 'Terms & Conditions',
      subtitle: 'Effective: December 7, 2026. These terms govern access to and use of TAKAMASU PPF websites and related digital services.',
      contentSections: [
        { title: 'Acceptance of terms', body: 'By accessing or using this website, you agree to these Terms & Conditions and applicable policies. If you do not agree, do not use the website. Additional terms may apply to a purchase, account, dealer program, event, or promotion.' },
        { title: 'Permitted use', body: 'You may use the website for lawful, personal or business purposes related to TAKAMASU products and services. You may not interfere with security, impersonate others, introduce malware, automate abusive requests, scrape protected content, or use the website in a misleading or unlawful way.' },
        { title: 'Account responsibility', body: 'Where accounts are available, you are responsible for accurate registration information, keeping credentials confidential, and activity under your account. Notify TAKAMASU promptly if you believe credentials or account access have been compromised.' },
        { title: 'Authorized dealer and installer registration', body: 'TAKAMASU PPF products are offered through registered, authorized dealers and installers. Dealers and installers must complete the applicable registration or approval process and may be required to maintain active account, training, program, or market eligibility.' },
        { title: 'Customer purchase channel', body: 'Customers should confirm that the dealer or installer is authorized before purchasing or arranging installation. TAKAMASU may verify product origin, channel status, registration records, invoice details, and installation status when considering an order or warranty claim.' },
        { title: 'Product and market information', body: 'Product descriptions, coverage examples, specifications, finishes, availability, and market details may change. Images and diagrams are illustrative. Local availability, suitability, installation requirements, compatibility, and warranty terms must be confirmed for the intended product and market.' },
        { title: 'Intellectual property', body: 'The website and its text, graphics, logos, photographs, videos, software, designs, and trademarks are protected by applicable intellectual property laws. No right or license is granted except as necessary to use the website in accordance with these terms.' },
        { title: 'Third-party links and services', body: 'The website may link to independent websites or services. TAKAMASU is not responsible for their content, policies, availability, or practices. Review third-party terms and privacy notices before providing information or completing a transaction.' },
        { title: 'Disclaimer of warranties', body: 'The website and information are provided on an as-is and as-available basis to the maximum extent permitted by law. We do not guarantee uninterrupted access or that all content is complete, accurate, current, or error-free.' },
        { title: 'Limitation of liability', body: 'To the maximum extent permitted by law, TAKAMASU and its affiliates will not be liable for indirect, incidental, special, consequential, or punitive damages arising from website use or reliance on website content.' },
        { title: 'Changes and governing law', body: 'We may update these terms, website features, or policies from time to time. Continued use after a change means you accept the revised terms. Applicable law and dispute rules will depend on the transaction, jurisdiction, and mandatory legal requirements.' },
        { title: 'Contact', body: 'For questions about these terms or the website, use the Contact Us page and include the relevant page or feature in your message.' }
      ],
      faqs: [
        { q: 'Do product images guarantee exact appearance?', a: 'No. Display, device settings, vehicle color, glass, lighting, and installation conditions can affect appearance.' },
        { q: 'Should I confirm fitment before purchase?', a: 'Yes. Confirm vehicle or surface compatibility, coverage, availability, installation requirements, and local terms with a qualified installer or authorized provider.' },
        { q: 'How can I ask a website terms question?', a: 'Use the Contact Us page and identify the section or feature involved.' }
      ]
    },
    '/legal/california-privacy-notice': {
      eyebrow: 'CALIFORNIA PRIVACY NOTICE',
      title: 'California Privacy Notice',
      subtitle: 'Additional information for California residents under applicable state privacy law. Effective: December 7, 2026.',
      contentSections: [
        { title: 'Scope', body: 'This notice supplements the Privacy Policy for individuals residing in California. It describes categories of personal information we may collect, the purposes for collection and use, sharing and disclosure practices, and rights available under applicable law.' },
        { title: 'Categories of personal information', body: 'Depending on your interaction, we may collect identifiers, commercial information, internet or network activity, location information, account or registration data, professional or business information, and information you voluntarily provide. We may also collect inferences or reasonably linkable project and transaction details.' },
        { title: 'Sources of information', body: 'We may receive information directly from you, automatically from your browser or device, from dealers or installers, from transactions and customer support interactions, and from service providers or business partners.' },
        { title: 'Purposes for use', body: 'Uses may include operating the website, fulfilling orders, providing support, managing accounts, communicating about products or requests, marketing, fraud prevention, security, analytics, legal compliance, and business administration.' },
        { title: 'Sale or sharing choices', body: 'Where required, you may have the right to opt out of the sale or sharing of personal information or to limit use of sensitive personal information. Browser-based signals or another available preference control may be honored to the extent legally required.' },
        { title: 'California rights', body: 'Subject to exceptions and verification requirements, California residents may have the right to know, access, correct, delete, or obtain a portable copy of personal information; to opt out of certain sharing or sale; and not to receive discriminatory treatment for exercising privacy rights.' },
        { title: 'Authorized requests', body: 'You may make a request yourself or through a permitted authorized agent. We may need to verify identity and authority before completing a request. We may ask for only the information reasonably necessary to validate and process the request.' },
        { title: 'Retention', body: 'We retain personal information for the period reasonably necessary for the purposes described here, including to satisfy transactions, maintain records, resolve disputes, protect legal rights, and meet tax or regulatory obligations.' },
        { title: 'Sensitive personal information', body: 'If we process sensitive personal information, we do so only for permitted purposes such as security, fraud prevention, service fulfillment, legal compliance, or where you provide consent or have a specific right to do so.' },
        { title: 'Submit a request', body: 'Use the Contact Us page and state that your request relates to California privacy rights. Please do not include highly sensitive information in the initial message. We will explain any additional verification or documentation needed.' }
      ],
      faqs: [
        { q: 'Can I request information about my data?', a: 'Subject to applicable law and verification, you may submit a request to know, access, correct, or delete certain personal information.' },
        { q: 'Can someone submit a request for me?', a: 'A permitted authorized agent may submit a request with sufficient proof of authority and identity, subject to legal requirements.' },
        { q: 'Where do I submit a privacy request?', a: 'Use the Contact Us page and identify the California Privacy Notice and the specific right or choice you want to exercise.' }
      ]
    },
    '/legal/cookie-policy': {
      eyebrow: 'COOKIE NOTICE',
      title: 'Cookie Policy',
      subtitle: 'How TAKAMASU PPF may use cookies and similar technologies, and how you can manage them.',
      contentSections: [
        { title: 'What cookies are', body: 'Cookies are small text files placed on a browser or device. Similar technologies include pixels, local storage, SDKs, tags, and scripts that can recognize a device or retain information between visits.' },
        { title: 'Strictly necessary technologies', body: 'Necessary technologies support core functions such as page navigation, security, load balancing, shopping actions, consent preferences, and fraud prevention. These may be required for the website to operate.' },
        { title: 'Preferences and functionality', body: 'Preference technologies may remember choices such as region, language, display settings, saved selections, and form progress so the website can provide a more consistent experience.' },
        { title: 'Analytics and performance', body: 'Analytics technologies can show which pages are viewed, how visits begin and end, whether features work, and where technical errors occur. They help us understand aggregate use and improve reliability.' },
        { title: 'Advertising and measurement', body: 'Marketing technologies may help measure campaign performance, prevent repeated messages, and, where permitted, show more relevant offers. Available consent controls or opt-out choices may restrict these activities.' },
        { title: 'Managing cookies', body: 'Use the consent controls presented on the site where available, or manage cookies through browser settings. Blocking some technologies can affect sign-in, forms, carts, preferences, or page functionality. You may need to adjust settings on each browser and device.' },
        { title: 'Policy updates', body: 'We may update this Cookie Policy as technologies or legal requirements change. The most recent effective date is shown on the related page, and the Privacy Policy provides broader information about personal information.' }
      ],
      faqs: [
        { q: 'Do I have to accept cookies?', a: 'Necessary cookies may be needed for core functions. Where the law requires consent, you should be able to choose optional categories through a cookie control or browser settings.' },
        { q: 'Can I delete cookies later?', a: 'Yes. Your browser normally lets you delete or block cookies. Some settings must be changed separately on each browser and device.' },
        { q: 'What happens if I block analytics cookies?', a: 'Some analytics or measurement features may stop working, but the core website should remain usable unless essential functionality depends on a technology.' }
      ]
    },
    '/legal/purchasing-terms-conditions': {
      eyebrow: 'PURCHASING TERMS',
      title: 'Purchasing Terms & Conditions',
      subtitle: 'Information for purchases through TAKAMASU PPF or an authorized dealer or installer. Effective: December 7, 2026.',
      contentSections: [
        { title: 'Scope and parties', body: 'These terms apply to offers and transactions involving TAKAMASU products where they are made available through the website or an authorized sales channel. A separate dealer, installer, or distributor agreement may govern professional or wholesale transactions.' },
        { title: 'Dealer and installer registration', body: 'TAKAMASU PPF dealers and installers must complete the applicable registration, approval, account, and market-verification process before purchasing or reselling products through an authorized channel. Registration status may be checked by TAKAMASU and may change, expire, or be suspended.' },
        { title: 'Authorized purchase requirement', body: 'Customers should purchase TAKAMASU PPF products only through an authorized dealer or installer and should confirm the dealer or installer is currently authorized for the market and product. TAKAMASU does not recommend relying on unauthorized sellers, transfer-only resale, or unverified installation sources.' },
        { title: 'Order and acceptance', body: 'Placing an order is an offer to purchase subject to acceptance. An order confirmation confirms receipt or processing but may not itself create a binding final contract. TAKAMASU or the authorized seller may verify payment, identity, stock, fitment, or compliance before accepting it.' },
        { title: 'Availability and product selection', body: 'Product availability, packaging, specifications, colors, finishes, and regional distribution can change. Confirm the exact item, application, quantity, and compatibility before purchase. Your vehicle or project details may affect suitability.' },
        { title: 'Pricing and taxes', body: 'Displayed prices may exclude taxes, duties, shipping, installation, disposal, or other fees unless stated otherwise. Applicable charges should be presented during checkout or in the seller’s quote. Shipping regions and currency may be limited.' },
        { title: 'Payment', body: 'Payment must be authorized through an approved method. The checkout or seller may validate billing details and security information. A failed, disputed, fraudulent, or reversed payment may delay or cancel an order.' },
        { title: 'Shipping and delivery', body: 'Delivery estimates are not guarantees. Risk of loss, title, carrier responsibility, and transfer terms depend on the seller and applicable law. Inspect packages promptly and report visible damage or a delivery discrepancy through the seller or Contact Us page.' },
        { title: 'Installation and installer responsibility', body: 'Paint protection, tint, coating, and related products may require professional preparation and installation. Follow current product instructions and confirm vehicle, glass, paint, surface, climate, and panel compatibility with a qualified installer.' },
        { title: 'Cancellations and changes', body: 'Cancellation or modification may be allowed before processing or shipment, but availability and costs vary by order. Custom, cut, installed, or used items may not be cancellable or returnable except where required by law or seller policy.' },
        { title: 'Returns and refunds', body: 'Unused and unopened items may be eligible to return when allowed by the applicable seller and current return policy. Return authorization, condition requirements, original packaging, inspection, restocking rules, shipping responsibility, and refund timing should be confirmed before sending an item.' },
        { title: 'Warranty claims and authorized installation', body: 'Warranty claims are eligible for consideration only when the product was purchased through an authorized channel and installed by an active TAKAMASU PPF authorized dealer or installer, subject to the terms for the specific product and market. The claim should include proof of purchase, the dealer or installer record, installation date, vehicle or surface details, product information, and clear photographs.' },
        { title: 'Warranty exclusions', body: 'Warranty eligibility may be denied or limited for unauthorized purchase or installation, missing authorization or registration records, improper surface preparation, incorrect installation, accident damage, impact or chemical damage, misuse, neglect, unauthorized modification or repair, maintenance outside product guidance, normal wear, or conditions outside the applicable warranty terms.' },
        { title: 'Defects, claims, and inspection', body: 'Report a suspected defect promptly with the order number, product name, batch or serial details, photos, installation or project information, and a description of the issue. TAKAMASU or the authorized dealer may inspect the product or require inspection before a resolution is determined.' },
        { title: 'No installation guarantee', body: 'A successful product purchase does not guarantee a successful installation. Paint condition, panel repair, glass type, application method, environment, installer skill, maintenance, and misuse can affect results. Discuss project risks and expectations with the installer before work begins.' },
        { title: 'Contact and disputes', body: 'For an order question, contact the authorized seller that accepted the order or use the TAKAMASU Contact Us page for general assistance. Keep a copy of quotes, receipts, communications, warranty documents, and installation records.' }
      ],
      faqs: [
        { q: 'Must I register before purchasing TAKAMASU PPF?', a: 'Customers should confirm authorization with the intended dealer or installer. Dealer and installer accounts require the applicable TAKAMASU registration or approval process before participating in authorized purchasing.' },
        { q: 'Who can install TAKAMASU PPF for warranty eligibility?', a: 'Warranty consideration generally requires installation through an active TAKAMASU PPF authorized dealer or installer. Confirm authorization and keep the installation invoice or registration record.' },
        { q: 'What proof is needed for a warranty claim?', a: 'Keep proof of purchase, the authorized dealer or installer name, installation date and invoice, vehicle or surface information, product name or batch details, and photographs of the issue.' },
        { q: 'Can I confirm availability before ordering?', a: 'Yes. Confirm the exact product, finish, region, quantity, and delivery option with an authorized seller or installer.' },
        { q: 'Are installation services included?', a: 'Only if explicitly offered by the authorized seller or installer. Product purchase and installation are separate terms unless a quote clearly includes both.' },
        { q: 'How do I start a return or claim?', a: 'Contact the authorized seller or TAKAMASU with the order number, product, purchase date, images, and a clear description of the issue.' }
      ]
    }
  };

  if (legalPages[route]) {
    return {
      kind: 'legal',
      ...legalPages[route]
    };
  }

  if (isRetiredFilmRoute(route)) {
    return {
      kind: 'retired-film',
      eyebrow: 'TAKAMASU Catalog Update',
      title: 'This film series is not part of the TAKAMASU catalog',
      subtitle: 'The current TAKAMASU clear PPF range includes 7.5 mil and 8.5 mil options, plus Color PPF.',
      relatedRoutes: [...FILM_VARIANTS.map((variant) => variant.route), COLOR_PPF.route]
    };
  }

  const matchedVariant = FILM_VARIANTS.find((v) => v.route === route);
  if (matchedVariant) {
    const is85 = matchedVariant.id === 'takamasu-8-5-mil';
    return {
      kind: 'product',
      eyebrow: 'TAKAMASU PAINT PROTECTION FILM · JAPANESE ALIPHATIC TPU',
      title: matchedVariant.name,
      subtitle: `${matchedVariant.thickness} · ${matchedVariant.finish} · ${matchedVariant.warrantyDuration} Manufacturer Warranty · Manufactured in ${MANUFACTURING_COUNTRY}`,
      specs: [
        ['Film Thickness', `${matchedVariant.thickness} Aliphatic TPU`],
        ['Manufacturer Warranty', `${matchedVariant.warrantyDuration} (Series ${matchedVariant.seriesCode})`],
        ['Optical Finish', `${matchedVariant.finish} — zero orange-peel distortion`],
        ['Surface Chemistry', 'Hydrophobic top-coat + heat-activated swirl recovery'],
        ['Ideal Coverage', matchedVariant.recommendedFor],
        ['Manufacturing Origin', `${MANUFACTURING_COUNTRY} · Batch-serialized rolls`],
        ['Global Availability', MARKET_REGIONS_LABEL],
        ['Authorized Verification', 'Verified via Studio Login in Warranty Portal']
      ],
      ppfFeatures: PPF_FEATURES,
      applicationSections: [
        {
          title: is85 ? 'Heavy-duty impact absorption (8.5 mil)' : 'High-stretch contour conformability (7.5 mil)',
          body: is85
            ? 'The thicker 8.5 mil aliphatic urethane core disperses kinetic energy from high-speed expressway gravel, track debris, and winter road salt—ideal for hoods, front bumpers, fenders, and SUV rockers.'
            : 'The balanced 7.5 mil gauge wraps smoothly around deep bumper intakes, aero splitters, sharp creases, and mirror housings with low edge tension for full-body installations.'
        },
        {
          title: `${matchedVariant.warrantyDuration} Manufacturer Warranty (Series ${matchedVariant.seriesCode})`,
          body: `Every authorized installation of ${matchedVariant.name} is backed by a ${matchedVariant.warrantyDuration.toLowerCase()} manufacturer warranty against yellowing, cracking, or bubbling when verified by an authorized detailing studio.`
        },
        ...PPF_LAYER_STACK.map((layer) => ({
          title: `${layer.layer}: ${layer.title}`,
          body: layer.detail
        }))
      ],
      image: matchedVariant.image,
      images: [
        { src: matchedVariant.image, alt: `${matchedVariant.name} clear gloss paint protection film` },
        ...(matchedVariant.applicationImage !== matchedVariant.image
          ? [{ src: matchedVariant.applicationImage, alt: `${matchedVariant.name} installation application` }]
          : []),
        { src: '/assets/takamasu/box.jpg', alt: 'TAKAMASU PPF box, front and side view' },
        { src: '/assets/takamasu/box1.jpg', alt: 'TAKAMASU PPF box, top and long side view' },
        { src: '/assets/takamasu/box2.jpg', alt: 'TAKAMASU PPF box shown horizontally' },
        { src: '/assets/takamasu/box3.jpg', alt: 'TAKAMASU PPF package alternate view' }
      ],
      showLineup: true,
      relatedRoutes: ['/warranty-information', COLOR_PPF.route, '/product-specifications', '/installation-instructions', '/product-care'],
      faqs: [
        {
          q: `What thickness and warranty does ${matchedVariant.name} carry?`,
          a: `${matchedVariant.name} is ${matchedVariant.thickness} Clear Gloss aliphatic TPU backed by a ${matchedVariant.warrantyDuration} TAKAMASU manufacturer warranty (series ${matchedVariant.seriesCode}).`
        },
        {
          q: 'Should I choose 7.5 mil or 8.5 mil for my vehicle?',
          a: 'Choose 7.5 mil (6-year warranty) for intricate bumpers and full-body wraps, or 8.5 mil (8-year warranty) for high-speed highway commuters, SUVs, and heavy-impact front packs. Studios also mix 8.5 mil front zones with 7.5 mil side panels.'
        },
        {
          q: 'How does heat-activated self-healing work on light scratches?',
          a: 'Ambient sunlight, warm water, or controlled warm air relaxes the elastomeric top-coat so light wash swirls level back to an optically smooth gloss.'
        },
        {
          q: 'How do I verify my warranty number?',
          a: 'Ask your authorized detailing studio to sign in to the TAKAMASU Warranty Portal (/warranty-information) and verify your issued warranty number.'
        },
        {
          q: 'Where is TAKAMASU PPF manufactured and supported?',
          a: `TAKAMASU PPF is manufactured in Japan for authorized studios across ${MARKET_REGIONS_LABEL}.`
        }
      ]
    };
  }

  if (route === COLOR_PPF.route) {
    return {
      kind: 'product',
      eyebrow: 'TAKAMASU COLOR PPF · 5-YEAR WARRANTY',
      title: COLOR_PPF.title,
      subtitle: `${COLOR_PPF.swatches.length} curated gloss, pearl, and stealth satin finishes · ${COLOR_PPF.warrantyDuration} Manufacturer Warranty · Manufactured in ${MANUFACTURING_COUNTRY}.`,
      specs: [
        ['Color & Finish Palette', `${COLOR_PPF.swatches.length} finishes (Ultra Gloss, Deep Gloss, Pearl, Stealth Satin)`],
        ['Manufacturer Warranty', `${COLOR_PPF.warrantyDuration} (Series ${COLOR_PPF.seriesCode})`],
        ['Core Chemistry', 'Pigmented Japanese aliphatic polyurethane + protective clear top-coat'],
        ['Surface Behavior', 'Hydrophobic water beading & heat-activated swirl recovery'],
        ['OEM Paint Protection', 'Reversible color change that shields factory clear coat underneath'],
        ['Manufacturing Origin', MANUFACTURING_COUNTRY],
        ['Global Markets', MARKET_REGIONS_LABEL],
        ['Authorized Verification', 'Verified via Studio Login in Warranty Portal']
      ],
      ppfFeatures: PPF_FEATURES,
      applicationSections: [
        {
          title: 'Real stone-chip defense vs. cast PVC vinyl',
          body: 'Unlike 3–4 mil PVC color wraps that puncture on highway gravel, TAKAMASU Color PPF uses pigmented urethane protection chemistry to shield OEM paint while transforming your vehicle’s appearance.'
        },
        {
          title: '5-Year Manufacturer Warranty (Series TKM-CP)',
          body: 'Backed by a 5-year TAKAMASU manufacturer warranty against delamination, cracking, or UV fade when installed and verified by an authorized detailing studio.'
        },
        {
          title: 'Gloss vs. Stealth Satin care routine',
          body: 'Maintain gloss finishes (Racing Red, Cobalt Blue, Obsidian Black, Asphalt Grey) with pH-neutral cleaner and Ceramic Boost. Keep satin finishes (Matte Bronze, Emerald Green) uniform using wax-free PPF Aftercare Cleaner without polishing.'
        },
        {
          title: 'Seamless DAP plotting & tucked edges',
          body: 'Installers plot panels using TAKAMASU DAP templates with wrapped edge extensions so original factory paint stays hidden cleanly around doors, fenders, and bumpers.'
        }
      ],
      swatches: COLOR_PPF.swatches,
      heroImage: {
        src: '/assets/takamasu/takamasu-color-ppf-hero.jpg',
        alt: 'TAKAMASU Color PPF finish showcased on a vehicle'
      },
      showLineup: true,
      relatedRoutes: ['/warranty-information', ...FILM_VARIANTS.map((variant) => variant.route), '/product-care', '/dap'],
      faqs: [
        {
          q: 'How long is the TAKAMASU Color PPF warranty?',
          a: 'TAKAMASU Color PPF carries a 5-year manufacturer warranty (series TKM-CP) when installed and verified through an authorized detailing studio.'
        },
        {
          q: 'Which colors and finishes are available?',
          a: COLOR_PPF.swatches.map((swatch) => `${swatch.name} (${swatch.finish})`).join(', ')
        },
        {
          q: 'Does Color PPF self-heal like clear PPF?',
          a: 'Yes. Both gloss and satin TAKAMASU Color PPF top-coats feature heat-activated recovery for light surface-level marks and hydrophobic water beading.'
        }
      ]
    };
  }

  // Remaining Products & Product Categories
  if (route.startsWith('/products')) {
    const isCategory = route.startsWith('/products/category/');

    const productSpecs = {
      '/products': {
        subtitle: `Complete TAKAMASU surface protection range manufactured in ${MANUFACTURING_COUNTRY}: clear 7.5 mil & 8.5 mil PPF, Color PPF, specialty glass/lens films, ceramic coatings, and window tints.`,
        specs: [
          ['Clear Gloss PPF', '7.5 mil (6-Year Warranty) · 8.5 mil (8-Year Warranty)'],
          ['Color PPF Series', `${COLOR_PPF.swatches.length} finishes · 5-Year Warranty`],
          ['Specialty Films', 'Windshield, Headlight, Interior & Heavy-Duty ARMOR'],
          ['Coatings & Tint', 'Automotive, Marine & Aircraft Ceramic Coatings + Ceramic Window Tint']
        ],
        ppfFeatures: PPF_FEATURES,
        applicationSections: PPF_COVERAGE_PACKAGES.map((pkg) => ({
          title: `${pkg.title} (${pkg.recommended})`,
          body: `${pkg.panels}. ${pkg.detail}`
        })),
        links: [...FILM_VARIANTS.map((variant) => variant.route), COLOR_PPF.route, '/warranty-information', '/blog'],
        showLineup: true
      },
      '/products/category/automotive-protection-film': {
        subtitle: `Explore TAKAMASU paint protection film manufactured in ${MANUFACTURING_COUNTRY}: 7.5 mil (6-Year), 8.5 mil (8-Year), and Color PPF (5-Year).`,
        specs: [
          ...FILM_VARIANTS.map((variant) => [variant.name, `${variant.thickness} · ${variant.finish} · ${variant.warrantyDuration} Warranty`]),
          ['TAKAMASU Color PPF', `${COLOR_PPF.swatches.length} finishes · ${COLOR_PPF.warrantyDuration} Warranty`],
          ['4-Layer TPU Stack', 'Hydrophobic top-coat + Aliphatic TPU + Acrylic PSA + PET liner'],
          ['Manufactured in', MANUFACTURING_COUNTRY],
          ['Markets', MARKET_REGIONS_LABEL]
        ],
        ppfFeatures: PPF_FEATURES,
        applicationSections: [
          ...PPF_LAYER_STACK.map((layer) => ({
            title: `${layer.layer}: ${layer.title}`,
            body: layer.detail
          }))
        ],
        previewNotice: 'Confirm vehicle fitment, local availability, installation instructions, and warranty terms before installation.',
        links: [...FILM_VARIANTS.map((variant) => variant.route), COLOR_PPF.route, '/warranty-information', '/products/armor'],
        showLineup: true
      },
      '/products/category/cleaning-and-detailing': {
        subtitle: 'pH-neutral wash shampoos, aftercare cleaners, hydro-sealants, ceramic boost sprays, and high-GSM microfiber towels engineered for PPF and coated surfaces.',
        specs: [
          ['Exterior Chemistry', 'pH-Neutral Wash Shampoo, PPF Aftercare Cleaner, Hydro-Sealant & Ceramic Boost'],
          ['Microfiber Range', '200 GSM to 1100 GSM lint-free detailing and drying towels'],
          ['Safe On', '7.5 mil & 8.5 mil Clear PPF, Gloss & Satin Color PPF, Ceramic Coatings'],
          ['Next step', 'Browse the TAKAMASU direct shop (Japan delivery)']
        ],
        links: ['/shop/c/care-detailing', '/product-care', '/blog/long-term-ppf-washing-and-ceramic-boost-maintenance']
      },
      '/products/windshield-protection-film': {
        subtitle: 'Optical impact-absorbing film engineered to protect ADAS forward-camera windshields, acoustic glass, and HUD displays from highway stone chips.',
        specs: [
          ['Application', 'Exterior automotive windshield & ADAS sensor glass'],
          ['Optical Performance', 'Distortion-free clarity for night driving, HUD, and lane cameras'],
          ['Impact Defense', 'Absorbs gravel stars and reduces wiper micro-pitting'],
          ['Ideal Vehicles', 'EVs, exotics, touring sedans, track cars, and highway fleets']
        ],
        applicationSections: [
          {
            title: 'Prevent costly ADAS recalibrations',
            body: 'Modern windshields integrate lane-keep cameras, rain sensors, and acoustic interlayers. A sacrificial optical film prevents minor rock impacts from turning into full glass replacement.'
          },
          {
            title: 'Hydrophobic wiper glide',
            body: 'Keeps rainwater beading cleanly while shielding glass from sandblasting and wiper drag marks.'
          }
        ],
        links: [...FILM_VARIANTS.map((variant) => variant.route), '/blog/windshield-and-headlight-adas-optical-protection', '/installer-locator']
      },
      '/products/interior-protection-film': {
        subtitle: 'Precision-cut protection for piano-black center consoles, carbon-fiber inlays, gauge clusters, and infotainment touchscreens.',
        specs: [
          ['Application', 'Interior piano-black trim, carbon trim, and LCD/OLED displays'],
          ['Surface Defense', 'Resists ring scratches, micro-swirls, fingerprints, and UV fade'],
          ['Precision Fitment', 'Plotted via TAKAMASU DAP templates for exact button and bezel alignment'],
          ['Maintenance', 'Wipes clean with 260 GSM microsuede and interior care mist']
        ],
        applicationSections: [
          {
            title: 'Zero swirl marks on gloss black trim',
            body: 'Piano-black interior consoles scratch from the very first microfiber wipe. TAKAMASU Interior Protection Film keeps high-gloss and matte trims looking factory-fresh.'
          },
          {
            title: 'Touch-responsive clarity',
            body: 'Maintains smooth fingertip touch responsiveness and crisp gauge readability without glare.'
          }
        ],
        links: ['/dap', '/products/category/automotive-protection-film', '/shop/260-gsm-microsuede']
      },
      '/products/headlight-protection-film': {
        subtitle: 'Optically clear urethane shield guarding expensive LED, matrix, and laser headlamp assemblies from rock pitting and UV hazing.',
        specs: [
          ['Application', 'Polycarbonate & glass vehicle headlamp lenses and fog lights'],
          ['Optical Transparency', 'Preserves full beam pattern, intensity, and DRL clarity'],
          ['UV & Impact Shield', 'Prevents sandblasted lens clouding and stone-chip cracking'],
          ['Compatibility', 'Pairs seamlessly with 7.5 mil or 8.5 mil Clear Front Packs']
        ],
        applicationSections: [
          {
            title: 'Protect modern matrix & laser optics',
            body: 'Replacing a single modern adaptive LED headlamp can cost thousands. Headlight Protection Film absorbs direct road debris while keeping lenses crystal clear.'
          },
          {
            title: 'Included in Front Track Packs',
            body: 'Detailing studios plot exact headlamp patterns alongside front bumper and hood PPF during installation.'
          }
        ],
        links: [...FILM_VARIANTS.map((variant) => variant.route), '/blog/windshield-and-headlight-adas-optical-protection', '/installer-locator']
      },
      '/products/armor': {
        subtitle: 'Heavy-duty impact and abrasion protection film engineered for overland rigs, off-road fenders, work trucks, trailers, and commercial fleets.',
        specs: [
          ['Application', 'High-abrasion rockers, bed rails, overland fenders, and fleet panels'],
          ['Construction', 'Heavy-duty textured/smooth protective urethane barrier'],
          ['Custom Sizing', 'Available in custom-length rolls for commercial and utility builds'],
          ['Environment', 'Built for gravel roads, mud, loading scuffs, and harsh weather']
        ],
        applicationSections: [
          {
            title: 'Heavy-impact defense beyond passenger roads',
            body: 'Designed for vehicles that regularly face gravel spray, trail brush, cargo loading, and job-site wear.'
          },
          {
            title: 'Multi-industry versatility',
            body: 'Ideal for 4x4 pickups, racing trailers, utility vans, and lower-body commercial fleet protection.'
          }
        ],
        links: ['/products/takamasu-8-5-mil', '/shop/armor-custom-length', '/blog/armor-heavy-duty-film-motorcycle-bike-marine']
      },
      '/products/automotive-window-tint': {
        subtitle: 'Ceramic automotive window film engineered for infrared solar heat rejection, 99% UV blocking, and crisp nighttime optical clarity.',
        specs: [
          ['Construction', 'Nano-ceramic heat-rejection window film'],
          ['Interior Defense', 'Blocks UV rays that fade leather, Alcantara, and dash trims'],
          ['Signal Friendly', 'Non-metallized formula—zero interference with GPS, 5G, or keyless entry'],
          ['Availability', 'Available for direct purchase (Japan shipping)']
        ],
        applicationSections: [
          {
            title: 'Cooler cabins & interior preservation',
            body: 'Reduces solar heat buildup during summer driving and protects passengers and upholstery from UV exposure.'
          },
          {
            title: 'Pairs with PPF & Ceramic Coating',
            body: 'Complete the full-vehicle defense stack alongside exterior 7.5 mil / 8.5 mil PPF and Ceramic Coating.'
          }
        ],
        links: ['/products/automotive-ceramic-coating', '/blog/ceramic-window-tint-and-ceramic-coating-stack', '/coverage/automotive']
      },
      '/products/automotive-ceramic-coating': {
        subtitle: 'Hydrophobic nano-ceramic surface sealant formulated to bond over bare clear coat, TAKAMASU PPF, wheels, and trim.',
        specs: [
          ['Compatibility', 'Safe over TAKAMASU 7.5 mil, 8.5 mil, Gloss Color PPF, and factory paint'],
          ['Surface Benefits', 'Boosts water beading, chemical resistance, and wash slickness'],
          ['Install Order', 'Always apply PPF first, then coat over film and exposed surfaces'],
          ['Availability', 'Available for direct purchase (Japan shipping)']
        ],
        applicationSections: [
          {
            title: 'Unified gloss & effortless maintenance',
            body: 'Seals microscopic surface pores so brake dust, bug splatter, and road film rinse off easily during routine washes.'
          },
          {
            title: 'Ideal PPF top-layer',
            body: 'Complements TAKAMASU PPF top-coats to extend hydrophobic performance across wrapped and unwrapped panels alike.'
          }
        ],
        links: ['/products/automotive-window-tint', '/product-care', '/blog/ceramic-window-tint-and-ceramic-coating-stack']
      },
      '/products/solar-control': {
        subtitle: 'Architectural solar-control window film engineered to reduce indoor heat gain, cut screen glare, and preserve interior furnishings.',
        specs: [
          ['Application', 'Commercial offices, retail storefronts, detailing lounges, and homes'],
          ['Thermal Control', 'Rejects solar infrared heat to improve HVAC comfort'],
          ['UV Protection', 'Filters harmful UV rays that fade wood floors, art, and furniture'],
          ['Availability', 'Available for direct purchase (Japan shipping)']
        ],
        links: ['/coverage/home_and_office', '/products/category/home-and-office-window-film', '/for-business/architects']
      },
      '/products/decorative': {
        subtitle: 'Architectural frosted, gradient, and privacy glazing films for conference rooms, studios, entryways, and residential glass.',
        specs: [
          ['Application', 'Interior glass partitions, meeting rooms, and privacy windows'],
          ['Light Transmission', 'Diffuses sightlines while keeping natural daylight flowing'],
          ['Design Flexibility', 'Clean modern upgrade without replacing glass panels'],
          ['Availability', 'Available for direct purchase (Japan shipping)']
        ],
        links: ['/coverage/home_and_office', '/products/category/home-and-office-window-film', '/blog/architectural-home-and-office-window-film-guide']
      },
      '/products/safety-and-security': {
        subtitle: 'Heavy-gauge architectural safety film designed to hold shattered glass fragments together during impact, storms, or forced entry.',
        specs: [
          ['Application', 'Schools, ground-floor storefronts, offices, and residential glazing'],
          ['Glass Retention', 'Helps prevent dangerous flying glass shards on breakage'],
          ['Optical Clarity', 'Crystal-clear barrier preserving natural window visibility'],
          ['Availability', 'Available for direct purchase (Japan shipping)']
        ],
        links: ['/for-business/K-12-Higher-Education', '/products/category/home-and-office-window-film', '/coverage/home_and_office']
      }
    };

    const info = productSpecs[route] || {
      subtitle: `Explore ${title} engineered for multi-surface defense, clean optical finish, and long-term durability.`,
      specs: [
        ['Product Family', title],
        ['Origin & Standards', `Engineered to TAKAMASU ${MANUFACTURING_COUNTRY} quality standards`],
        ['Surface Protection', 'Guards against UV exposure, road debris, and environmental contaminants'],
        ['Planning & Support', 'Review surface preparation, care routine, and studio compatibility']
      ],
      applicationSections: [
        {
          title: 'Application & surface preparation',
          body: 'Begin with thorough decontamination and surface inspection so films or ceramic coatings bond evenly without trapped haze.'
        },
        {
          title: 'Long-term care compatibility',
          body: 'Pair with pH-neutral TAKAMASU cleaners and plush microfiber towels to maintain surface clarity and hydrophobic performance.'
        }
      ],
      links: [...FILM_VARIANTS.map((variant) => variant.route), '/product-care', '/warranty-information']
    };

    const purchasablePricing =
      route !== '/products' && !isPpfProductRoute(route)
        ? getPurchasablePrice(route)
        : null;

    return {
      kind: 'product',
      eyebrow: isCategory ? 'TAKAMASU Product Category' : 'TAKAMASU Protection Solution',
      title,
      subtitle: info.subtitle,
      specs: info.specs,
      ppfFeatures: info.ppfFeatures,
      applicationSections: info.applicationSections,
      heroImage: PRODUCT_HERO_IMAGES[route],
      purchasable: purchasablePricing
        ? {
            route,
            name: title,
            price: purchasablePricing.formatted,
            unitPrice: purchasablePricing.amount,
            image: PRODUCT_HERO_IMAGES[route]?.src || '/assets/takamasu/logo-mark.png'
          }
        : null,
      showLineup: Boolean(info.showLineup),
      relatedRoutes: info.links,
      faqs: [
        {
          q: `How is ${title} installed?`,
          a: 'Plan installation around the product, vehicle or surface, intended coverage, and the instructions supplied for that application.'
        },
        {
          q: 'How should I maintain TAKAMASU film or coating?',
          a: 'Use the product-specific care guidance and label as part of your regular maintenance routine.'
        }
      ]
    };
  }

  if (route === '/company' || route === '/innovation') {
    return {
      kind: 'manufacturer',
      eyebrow: `TAKAMASU · MADE IN ${MANUFACTURING_COUNTRY.toUpperCase()}`,
      title: route === '/company' ? 'A Japanese PPF manufacturer serving global markets' : 'TAKAMASU film technology',
      subtitle: 'A focused paint protection film range, with clear options and color finishes for customers across the stated markets.',
      heroImage: route === '/company'
        ? {
            src: '/assets/takamasu/takamasu-japan-manufacturing-hero.jpg',
            alt: 'TAKAMASU PPF manufacturing in Japan'
          }
        : {
            src: '/assets/takamasu/takamasu-surface-technology.jpg.jpg',
            alt: 'TAKAMASU paint protection film surface technology'
          },
      origin: MANUFACTURING_COUNTRY,
      markets: SERVICE_MARKETS,
      regions: GLOBAL_MARKETS,
      ppfFeatures: PPF_FEATURES,
      sections: [
        {
          title: 'Manufactured in Japan',
          body: 'TAKAMASU PPF is manufactured in Japan, bringing a clear product origin to the TAKAMASU story.'
        },
        {
          title: 'Markets across all five regions',
          body: `Explore TAKAMASU market regions across ${MARKET_REGIONS_LABEL}, including each region’s subregions on the global map.`
        },
        {
          title: 'A clearly defined PPF range',
          body: 'The current catalog presents two clear gloss films—7.5 mil and 8.5 mil—and a separate Color PPF range. Color choices are shown by finish and color, without a thickness claim.'
        },
        {
          title: 'Performance information',
          body: 'TAKAMASU PPF features hydrophobic water beading and heat-activated recovery of light surface-level marks.'
        }
      ],
      relatedRoutes: ['/products/category/automotive-protection-film', '/product-specifications', '/installer-locator']
    };
  }

  if (route === '/product-specifications') {
    return {
      kind: 'technical',
      eyebrow: 'TAKAMASU PPF · TECHNICAL SPECIFICATIONS',
      title: 'Product specifications',
      subtitle: 'Confirmed Japanese manufacturing specifications, 3-tier warranty coverage, and 4-layer urethane architecture.',
      ppfFeatures: PPF_FEATURES,
      specifications: [
        ['Manufacturing origin', `${MANUFACTURING_COUNTRY} — cleanroom aliphatic TPU extrusion`],
        ['TAKAMASU 7.5 mil Clear PPF', '7.5 mil Clear Gloss · 6-Year Manufacturer Warranty (Series TKM-75)'],
        ['TAKAMASU 8.5 mil Clear PPF', '8.5 mil Clear Gloss · 8-Year Manufacturer Warranty (Series TKM-85)'],
        ['TAKAMASU Color PPF', `${COLOR_PPF.swatches.length} Gloss, Pearl & Stealth Satin finishes · 5-Year Warranty (Series TKM-CP)`],
        ['4-Layer Film Stack', 'Hydrophobic top-coat + Aliphatic TPU + Acrylic PSA adhesive + PET liner'],
        ['Hydrophobic behavior', 'High-contact-angle water beading that sheds rain and road film'],
        ['Self-healing behavior', 'Heat-activated recovery of light surface-level wash marks'],
        ['Global Markets & Verification', `${MARKET_REGIONS_LABEL} · Studio Warranty Portal (/warranty-information)`]
      ],
      applicationSections: PPF_LAYER_STACK.map((layer) => ({
        title: `${layer.layer}: ${layer.title}`,
        body: layer.detail
      })),
      documentationNotice: 'Explore the listed film options, warranty tiers, manufacturing origin, and surface features across the TAKAMASU PPF range.',
      relatedRoutes: [...FILM_VARIANTS.map((variant) => variant.route), COLOR_PPF.route, '/warranty-information', '/installation-instructions']
    };
  }

  if (route === '/installation-instructions') {
    return {
      kind: 'installation',
      eyebrow: 'TAKAMASU PPF · INSTALLATION',
      title: 'Installation planning',
      subtitle: 'A practical checklist for planning a professional TAKAMASU PPF installation.',
      heroImage: {
        src: '/assets/takamasu/takamasu-professional-ppf-installation-sop.jpg',
        alt: 'Professional TAKAMASU PPF installation SOP'
      },
      images: [
        {
          src: '/assets/takamasu/takamasu-installation-preparation.jpg.jpg',
          alt: 'Preparing a vehicle surface for paint protection film installation'
        },
        {
          src: '/assets/takamasu/takamasu-installation-application.jpg.jpg',
          alt: 'Applying TAKAMASU paint protection film'
        },
        {
          src: '/assets/takamasu/takamasu-installation-edge-finishing.jpg.jpg',
          alt: 'Finishing paint protection film edges'
        }
      ],
      steps: [
        {
          title: 'Confirm the product and vehicle',
          body: 'Choose the clear thickness or Color PPF finish, then confirm vehicle year, model, panel coverage, and pattern availability with the installer.'
        },
        {
          title: 'Review condition and coverage',
          body: 'Ask the installer to inspect the paint and agree on the panels, edges, seams, and trim included in the work before installation begins.'
        },
        {
          title: 'Use current TAKAMASU instructions',
          body: 'Surface preparation, application conditions, solution use, and curing requirements must follow the latest approved instructions for the product.'
        },
        {
          title: 'Confirm aftercare before collection',
          body: 'Get the product-specific washing, inspection, and maintenance guidance from the installer, including any wait time before the first wash.'
        }
      ],
      relatedRoutes: [...FILM_VARIANTS.map((variant) => variant.route), COLOR_PPF.route, '/product-care']
    };
  }

  if (route === '/product-care') {
    return {
      kind: 'care-guide',
      eyebrow: 'TAKAMASU PPF · CARE',
      title: 'Care and maintenance',
      subtitle: 'Simple guidance for understanding TAKAMASU PPF surface features and planning a regular care routine.',
      heroImage: {
        src: '/assets/takamasu/takamasu-care-safe-washing.jpg.jpg',
        alt: 'Safe washing care for a vehicle protected with TAKAMASU PPF'
      },
      images: [
        {
          src: '/assets/takamasu/takamasu-care-surface-inspection.jpg.jpg',
          alt: 'Inspecting the TAKAMASU PPF surface during routine care'
        }
      ],
      careItems: [
        {
          title: 'Hydrophobic water beading',
          body: 'Water can bead and move across the film surface as part of its hydrophobic behavior.'
        },
        {
          title: 'Heat-activated self-healing',
          body: 'Heat can help light surface-level marks recover as part of the film’s surface behavior.'
        },
        {
          title: 'Follow product-specific care guidance',
          body: 'Use TAKAMASU guidance for wash timing, cleaners, tools, and surface inspection as part of your routine.'
        },
        {
          title: 'Keep your film looking its best',
          body: 'Include surface inspection in your regular care routine and speak with a qualified installer about professional maintenance.'
        }
      ],
      relatedRoutes: [...FILM_VARIANTS.map((variant) => variant.route), COLOR_PPF.route, '/installation-instructions']
    };
  }

  if (route === '/warranty-information') {
    return {
      kind: 'warranty-checker',
      eyebrow: 'TAKAMASU WARRANTY PORTAL',
      title: 'Warranty Verification & Information',
      subtitle: 'Sign in with your authorized detailing studio credentials to verify TAKAMASU manufacturer warranty numbers (7.5 mil · 6 Years, 8.5 mil · 8 Years, Color PPF · 5 Years).',
      documentationNotice: 'Sign in with your authorized detailing studio account to check warranty numbers against the TAKAMASU manufacturer registry.',
      relatedRoutes: ['/product-specifications', '/installation-instructions', '/contact-us']
    };
  }

  if (route === '/safety-data-sheets') {
    return {
      kind: 'documents',
      eyebrow: 'TAKAMASU CUSTOMER DOCUMENTS',
      title: 'Safety data sheets',
      subtitle: 'Learn about product-specific safety information and resources for professional product handling.',
      documentationNotice: 'Safety data sheets organize handling, storage, and first-aid information for individual products.',
      relatedRoutes: ['/product-specifications', '/installation-instructions', '/contact-us']
    };
  }

  if (route.startsWith('/coverage/')) {
    const COVERAGE_DETAILS = {
      '/coverage/automotive': {
        subtitle: 'Shield daily drivers, sports cars, EVs, and SUVs with 7.5 mil (6-Yr), 8.5 mil (8-Yr), or Color PPF (5-Yr) alongside glass, lens, and ceramic protection.',
        cards: [
          { title: 'TAKAMASU 7.5 mil Clear PPF (6-Yr)', detail: 'Ideal for intricate sports-car bumpers, mirror caps, and seamless full-body wraps.', route: '/products/takamasu-7-5-mil' },
          { title: 'TAKAMASU 8.5 mil Clear PPF (8-Yr)', detail: 'Heavy-gauge stone-chip shield for highway hoods, front fenders, and track front packs.', route: '/products/takamasu-8-5-mil' },
          { title: 'TAKAMASU Color PPF (5-Yr)', detail: '8 gloss, pearl, and stealth satin finishes combining color restyling with urethane defense.', route: COLOR_PPF.route }
        ],
        sections: PPF_COVERAGE_PACKAGES.map((pkg) => ({
          title: `${pkg.title} — ${pkg.recommended}`,
          body: `${pkg.panels}. ${pkg.detail}`
        })),
        related: ['/products/takamasu-7-5-mil', '/products/takamasu-8-5-mil', '/products/windshield-protection-film', '/warranty-information']
      },
      '/coverage/marine': {
        subtitle: 'Saltwater-ready marine ceramic coatings, hull protection films, and UV-filtering vessel window films.',
        cards: [
          { title: 'Marine Protection Film', detail: 'Guards gelcoat hulls, bow thrusters, and dock-contact zones from fenders and salt abrasion.', route: '/products/marine-protection-film' },
          { title: 'Marine Ceramic Coating', detail: 'Hydrophobic barrier engineered to resist waterline staining, oxidation, and UV chalking.', route: '/products/marine-ceramic-coating' },
          { title: 'Marine Window Film', detail: 'Cuts bridge glare and cabin solar heat on yachts, sportfishers, and cruisers.', route: '/products/marine-window-film' }
        ],
        sections: [
          { title: 'Gelcoat & Painted Hull Defense', body: 'Prevents fender rub, boarding scuffs, and salt-spray dulling along high-exposure gunwales and transoms.' },
          { title: 'Bridge Glare & Heat Rejection', body: 'Marine window film improves helm visibility over bright water while shielding cabin upholstery.' }
        ],
        related: ['/products/marine-protection-film', '/products/marine-ceramic-coating', '/products/marine-window-film']
      },
      '/coverage/bike': {
        subtitle: 'Precision-cut bicycle frame, fork, chainstay, and carbon crankset protection built for road, gravel, and MTB trails.',
        cards: [
          { title: 'Bicycle Protection Film', detail: 'Shields carbon and painted frames against trail rock strikes, shuttle rub, and cable chafe.', route: '/products/bike-protection-film' },
          { title: 'Hydrophobic Mud Shedding', detail: 'Low-surface-energy top-coat lets mud and trail dust rinse clean after wet rides.', route: '/product-care' },
          { title: 'Care & Aftercare Cleaners', detail: 'pH-neutral wash products and microfibers safe for gloss and matte frames.', route: '/shop/c/care-detailing' }
        ],
        sections: [
          { title: 'High-Impact Frame Zones', body: 'Covers downtubes, top tubes, seatstays, chainstays, and fork lowers where rocks and heel rub strike most.' },
          { title: 'Stealth or Gloss Finish Matching', body: 'Preserves factory matte carbon weaves or glossy team paint without peeling edges.' }
        ],
        related: ['/products/bike-protection-film', '/products/takamasu-7-5-mil', '/product-care']
      },
      '/coverage/motorcycle': {
        subtitle: 'Tank, fairing, front fender, and headlamp protection engineered against boot scuffing, tank-bag friction, and road gravel.',
        cards: [
          { title: 'Motorcycle Protection Film', detail: 'Precision kits for fuel tanks, knee-grip zones, front fairings, and panniers.', route: '/products/motorcycle-protection-film' },
          { title: 'Headlight Lens Shield', detail: 'Guards motorcycle headlamp housings from high-speed pebble pitting.', route: '/products/headlight-protection-film' },
          { title: '8.5 mil High-Impact Fronts', detail: 'Extra urethane cushion for touring fairings and adventure-bike front beaks.', route: '/products/takamasu-8-5-mil' }
        ],
        sections: [
          { title: 'Knee-Grip & Tank-Bag Defense', body: 'Prevents riding-gear zippers and knee pads from hazing painted fuel tanks.' },
          { title: 'Fairing & Headlight Impact Shield', body: 'Absorbs highway stone chips on sportbikes, nakeds, and adventure tourers.' }
        ],
        related: ['/products/motorcycle-protection-film', '/products/headlight-protection-film', '/products/takamasu-8-5-mil']
      },
      '/coverage/home_and_office': {
        subtitle: 'Architectural solar-control, decorative privacy frost, and shatter-retention safety window films for residential and commercial glass.',
        cards: [
          { title: 'Solar Control Window Film', detail: 'Rejects infrared heat, cuts monitor glare, and blocks 99% UV interior fading.', route: '/products/solar-control' },
          { title: 'Decorative & Privacy Film', detail: 'Frosted and patterned glazing films for offices, studios, and entry glass.', route: '/products/decorative' },
          { title: 'Safety & Security Film', detail: 'Helps hold broken glass shards together during impact or severe weather.', route: '/products/safety-and-security' }
        ],
        sections: [
          { title: 'Commercial Energy & Glare Reduction', body: 'Lowers cooling demand and improves screen visibility across glass-walled offices and showrooms.' },
          { title: 'Privacy & Glass Retention', body: 'Upgrades existing partitions and perimeter windows without frame replacement.' }
        ],
        related: ['/products/solar-control', '/products/decorative', '/products/safety-and-security', '/for-business/architects']
      }
    };

    const cov = COVERAGE_DETAILS[route] || {
      subtitle: 'Explore TAKAMASU protection categories for your vehicle, vessel, bicycle, motorcycle, or architectural project.',
      cards: [
        { title: 'Clear Gloss PPF', detail: 'Compare 7.5 mil (6-Yr) and 8.5 mil (8-Yr) clear-gloss options.', route: '/products/category/automotive-protection-film' },
        { title: 'Color PPF', detail: 'Explore 8 colors & finishes with 5-year warranty.', route: COLOR_PPF.route },
        { title: 'Explore product categories', detail: 'Browse film, coating, window, and care categories.', route: '/products' }
      ],
      sections: [],
      related: ['/products/category/automotive-protection-film', '/product-specifications', '/warranty-information']
    };

    return {
      kind: 'coverage',
      eyebrow: 'TAKAMASU MULTI-SURFACE COVERAGE',
      title,
      subtitle: cov.subtitle,
      heroImage: COVERAGE_HERO_IMAGES[route],
      coverageCards: cov.cards,
      applicationSections: cov.sections,
      ppfFeatures: PPF_FEATURES,
      relatedRoutes: cov.related
    };
  }

  // Shop Hub, Categories & Product Detail Pages
  if (route === '/shop' || route.startsWith('/shop/')) {
    const isDetail = route.startsWith('/shop/') && !route.startsWith('/shop/c/');
    const isFilmRollCategory = route === '/shop/c/protection-films';
    const product = isDetail ? SHOP_PRODUCTS.find((p) => p.route === route) : null;
    return {
      kind: isDetail ? 'shop-detail' : 'shop-list',
      eyebrow: isDetail ? 'TAKAMASU Shop Product' : 'TAKAMASU Shop Catalog',
      title: product ? product.name : SHOP_CATEGORY_TITLES[route] || title,
      subtitle: isDetail
        ? `Explore ${product?.name || title} and its place in the TAKAMASU product collection.`
        : SHOP_CATEGORY_DESCRIPTIONS[route] ||
          'Browse TAKAMASU care products, microfibers, DIY protection kits, installation tools, and lifestyle apparel.',
      heroImage: SHOP_CATEGORY_HERO_IMAGES[route] || null,
      product,
      products: getShopProductsForRoute(route),
      ppfFeatures: isFilmRollCategory ? PPF_FEATURES : undefined,
      swatches: isFilmRollCategory ? COLOR_PPF.swatches : undefined,
      applicationSections: isFilmRollCategory
        ? [
            {
              title: 'Two clear-gloss thickness options',
              body: 'The current clear PPF range lists 7.5 mil and 8.5 mil. Both are identified as clear gloss; confirm current technical data and vehicle suitability with an installer.'
            },
            {
              title: 'Color PPF choices',
              body: `${COLOR_PPF.swatches.map((swatch) => `${swatch.name} (${swatch.finish})`).join(', ')}. Color options are shown by color and finish, without a mil thickness claim. Confirm exact appearance and availability before ordering.`
            },
            {
              title: 'Surface behavior',
              body: 'The listed features include hydrophobic water beading and heat-activated recovery of light surface-level marks.'
            },
            {
              title: 'Fitment and installation',
              body: 'Confirm vehicle year, model, panel coverage, pattern availability, installation guidance, and warranty terms with a TAKAMASU installer or regional contact.'
            }
          ]
        : undefined,
      faqs: isFilmRollCategory
        ? [
            {
              q: 'Which clear PPF options are listed?',
              a: 'The current catalog lists 7.5 mil and 8.5 mil clear-gloss PPF.'
            },
            {
              q: 'Is a mil thickness listed for Color PPF?',
              a: 'Color PPF is presented by color and finish. Explore the palette to compare the available looks.'
            },
            {
              q: 'What colors and finishes can I explore?',
              a: COLOR_PPF.swatches.map((swatch) => `${swatch.name} — ${swatch.finish}`).join('; ')
            },
            {
              q: 'How do I confirm installation and fitment?',
              a: 'Ask a TAKAMASU installer to confirm vehicle fitment, panel coverage, pattern availability, installation guidance, and warranty terms for your market.'
            }
          ]
        : undefined,
      relatedRoutes: isFilmRollCategory
        ? [...FILM_VARIANTS.map((variant) => variant.route), COLOR_PPF.route, '/installation-instructions', '/product-care', '/installer-locator']
        : ['/shop/c/care-detailing', ...FILM_VARIANTS.map((variant) => variant.route)]
    };
  }

  // Market availability and legacy installer URLs
  if (route === '/installer-locator' || route.startsWith('/installers')) {
    const isLegacyRegionUrl = route.startsWith('/installers/');
    return {
      kind: 'installers',
      eyebrow: 'TAKAMASU MARKETS',
      title: isLegacyRegionUrl ? 'Regional market information' : 'Where to find TAKAMASU PPF',
      subtitle: `TAKAMASU PPF is manufactured in ${MANUFACTURING_COUNTRY} for markets across ${MARKET_REGIONS_LABEL}.`,
      markets: SERVICE_MARKETS,
      relatedRoutes: ['/global-markets', ...FILM_VARIANTS.map((variant) => variant.route), COLOR_PPF.route, '/product-specifications']
    };
  }

  // For Business / DAP / Dealer / Training
  if (route === '/for-business/dealers' || route === '/login') {
    const isDealer = route === '/for-business/dealers';
    return {
      kind: 'dealer-login',
      eyebrow: isDealer ? 'TAKAMASU DEALER PORTAL' : 'TAKAMASU DETAILING STUDIO PORTAL',
      title: isDealer ? 'Dealer & Studio Sign-In' : 'Detailing Studio Sign-In',
      subtitle: 'Sign in with your authorized detailing studio credentials to access the TAKAMASU Warranty Verification Checker.',
      heroImage: isDealer ? BUSINESS_HERO_IMAGES[route] : undefined,
      relatedRoutes: ['/warranty-information', '/for-business', '/contact-us']
    };
  }

  if (route.startsWith('/for-business') || route === '/dap' || route === '/dealer-conference' || route === '/training-certifications') {
    const isDap = route === '/dap';
    return {
      kind: 'business',
      eyebrow: isDap ? 'TAKAMASU DAP · PRECISION PATTERN SOFTWARE' : 'TAKAMASU COMMERCIAL & AUTHORIZED STUDIO NETWORK',
      title,
      subtitle: isDap
        ? 'Vehicle-specific pattern plotting for TAKAMASU 7.5 mil, 8.5 mil, Color PPF, and Interior Protection Film—minimizing blade contact on factory paint.'
        : `Partner programs, Japanese-manufactured film supply, DAP pattern software, and studio warranty verification for ${title.toLowerCase()}.`,
      heroImage: BUSINESS_HERO_IMAGES[route],
      highlights: [
        {
          head: 'Japanese Manufacturing & Roll Traceability',
          body: `Every TAKAMASU roll is extruded in ${MANUFACTURING_COUNTRY} with batch tracking linked to authorized studio warranty numbers.`
        },
        {
          head: 'Complete 3-Tier PPF Lineup',
          body: 'Supplying 7.5 mil Clear (6-Yr Warranty), 8.5 mil Clear (8-Yr Warranty), and 8-finish Color PPF (5-Yr Warranty).'
        },
        {
          head: isDap ? 'Wrapped-Edge DAP Plotting' : 'Authorized Studio Warranty Portal',
          body: isDap
            ? 'Adjust pattern edge extensions, sensor cutouts, and panel nesting to reduce film waste and maximize clean tucked wraps.'
            : 'Authorized detailing studios log in at /warranty-information to verify issued warranty numbers across global markets.'
        }
      ],
      applicationSections: [
        {
          title: 'Studio Training & Standardized SOPs',
          body: 'Covers decontamination prep, slip-tack control, seamless bumper wrapping, and 24–48 hour bay cure protocols.'
        },
        {
          title: 'Multi-Market Distribution',
          body: `Supporting authorized detailing studios and auto groups across ${MARKET_REGIONS_LABEL}.`
        }
      ],
      relatedRoutes: ['/dap', '/warranty-information', ...FILM_VARIANTS.map((variant) => variant.route), '/contact-us']
    };
  }

  // Blog Hub & Articles
  if (route === '/blog' || route.startsWith('/blog/')) {
    const isHub = route === '/blog' || route.startsWith('/blog/category/');
    if (isHub) {
      return {
        kind: 'blog-hub',
        eyebrow: 'TAKAMASU TECHNICAL JOURNAL',
        title: route === '/blog' ? 'TAKAMASU PPF Journal & Technical Guides' : title,
        subtitle:
          'Deep product engineering guides, 7.5 mil vs. 8.5 mil comparisons, Color PPF finish spotlights, DAP installation SOPs, and studio warranty insights.',
        relatedRoutes: [
          ...FILM_VARIANTS.map((variant) => variant.route),
          COLOR_PPF.route,
          '/warranty-information',
          '/product-care'
        ]
      };
    }

    const article =
      TAKAMASU_BLOG_POST_MAP.get(route.toLowerCase()) ||
      buildFallbackBlogPost(route, title);

    return {
      kind: 'blog-article',
      eyebrow: `TAKAMASU JOURNAL · ${article.category.toUpperCase()}`,
      title: article.title,
      subtitle: article.summary,
      article,
      relatedRoutes: [
        '/blog',
        ...FILM_VARIANTS.map((variant) => variant.route),
        COLOR_PPF.route,
        '/warranty-information'
      ]
    };
  }

  return {
    kind: 'info',
    eyebrow: meta.category,
    title: route === '/login' ? 'Account support' : title,
    subtitle: route === '/login' || route === '/create-account'
      ? 'Find the right contact for account, dealer, and product questions.'
      : `Explore TAKAMASU ${title.toLowerCase()} information and support.`,
    isFormPage: ['/contact-us', '/login', '/create-account'].includes(route),
    isSpecsPage: ['/product-specifications', '/safety-data-sheets', '/installation-instructions', '/product-bulletins'].includes(route),
    isFaqPage: ['/faqs', '/help-center', '/warranty-information', '/shipping-and-returns', '/payment-information'].includes(route),
    relatedRoutes: route === '/login'
      ? ['/contact-us', '/faqs', '/for-business']
      : [...FILM_VARIANTS.map((variant) => variant.route), COLOR_PPF.route, '/installer-locator']
  };
}

const PRODUCT_PAGE_GUIDES = {
  '/products': {
    overview: 'Explore the TAKAMASU range by product family, from clear and color paint protection film to care and installation resources.',
    focus: 'Start with the vehicle or surface you want to protect, then compare the product type, appearance, and installation approach.',
    next: 'Open a product page for available options, or use the care and installation guides to plan the next step.'
  },
  '/products/category/automotive-protection-film': {
    overview: 'Compare the two TAKAMASU clear-gloss films, 7.5 mil and 8.5 mil, alongside the Color PPF palette.',
    focus: 'The clear options are identified by thickness and both have a Clear Gloss finish. Color PPF is presented by color and finish.',
    next: 'Explore each film page, compare the listed details, and plan coverage with a qualified installer.'
  },
  '/products/category/paint-protection-film': {
    overview: 'Explore paint protection film options for vehicle surfaces, with clear and color choices in the TAKAMASU range.',
    focus: 'Compare finish, panel coverage, vehicle fitment, and the installation approach for your intended application.',
    next: 'View the TAKAMASU clear-film comparison, browse Color PPF, and review installation planning.'
  },
  '/products/category/protection-film': {
    overview: 'Explore paint protection film categories and the applications they are designed to serve.',
    focus: 'Use the vehicle or surface, preferred appearance, and coverage area to guide your product comparison.',
    next: 'Browse TAKAMASU PPF options and connect with an installer to plan a suitable application.'
  },
  '/products/category/ceramic-coating': {
    overview: 'Explore ceramic coating options across automotive, marine, and aircraft applications.',
    focus: 'Compare the application area, surface type, finish goals, and product-care routine for each coating category.',
    next: 'Open an application-specific page to explore the relevant coating category and care resources.'
  },
  '/products/category/window-film': {
    overview: 'Explore window film categories for vehicle, marine, and architectural glass.',
    focus: 'Consider the glass area, desired appearance, light-management goals, and installation requirements for your project.',
    next: 'Browse the application-specific window film pages to compare automotive, marine, and building options.'
  },
  '/products/category/home-and-office-window-film': {
    overview: 'Explore window film categories for homes and workplaces, including solar-control, decorative, and safety-focused options.',
    focus: 'Think about the room, glazing type, daylight, privacy, and appearance goals you want to support.',
    next: 'Review the architectural film categories and discuss glass compatibility with a qualified installer.'
  },
  '/products/category/cleaning-and-detailing': {
    overview: 'Explore vehicle-care categories for washing, surface care, and detailing routines.',
    focus: 'Build a care routine around the surface you are cleaning and the instructions supplied with each product.',
    next: 'Browse the TAKAMASU shop collections for exterior care, interior care, and microfiber products.'
  },
  '/products/automotive-window-tint': {
    overview: 'Explore window film for automotive glass and the choices available for a vehicle-focused installation.',
    focus: 'Compare appearance, glass areas, visibility requirements, and the specific product specifications for your market.',
    next: 'Discuss vehicle compatibility and local requirements with an experienced window film installer.'
  },
  '/products/automotive-ceramic-coating': {
    overview: 'Explore ceramic coating as part of an automotive surface-care plan.',
    focus: 'Consider the vehicle surfaces, finish goals, preparation, and ongoing care instructions for the coating selected.',
    next: 'Browse automotive care products and discuss preparation and application with a qualified professional.'
  },
  '/products/aircraft-ceramic-coating': {
    overview: 'Explore ceramic coating information for aircraft surface-care projects.',
    focus: 'Plan around the aircraft surface, operating environment, approved maintenance practices, and professional application.',
    next: 'Review the aircraft application page and consult an aviation surface-care professional about product fit.'
  },
  '/products/marine-ceramic-coating': {
    overview: 'Explore ceramic coating information for marine surface-care projects.',
    focus: 'Consider the vessel surface, operating environment, preparation, and the care routine that suits your use.',
    next: 'Browse marine protection categories and discuss the application with a marine-care professional.'
  },
  '/products/marine-protection-film': {
    overview: 'Explore paint protection film for marine applications and the surfaces a project may include.',
    focus: 'Plan by vessel type, surface material, coverage area, finish, and professional installation method.',
    next: 'Pair this overview with marine coverage and product-care information when planning a project.'
  },
  '/products/marine-window-film': {
    overview: 'Explore window film options for marine glazing and vessel interiors.',
    focus: 'Consider the glass area, visibility, appearance, and the conditions in which the vessel is used.',
    next: 'Review marine coverage and discuss glass compatibility with a qualified marine installer.'
  },
  '/products/bike-protection-film': {
    overview: 'Explore paint protection film for bicycle surfaces and components.',
    focus: 'Identify the frame and component areas, surface material, desired coverage, and preferred finish.',
    next: 'Review fitment and installation with a bicycle protection specialist before choosing a kit.'
  },
  '/products/motorcycle-protection-film': {
    overview: 'Explore paint protection film applications for motorcycles.',
    focus: 'Plan around the motorcycle model, panel shapes, high-contact areas, and the coverage you want.',
    next: 'Discuss pattern availability and installation with a motorcycle protection specialist.'
  },
  '/products/windshield-protection-film': {
    overview: 'Explore film protection for vehicle windshields and the installation planning involved.',
    focus: 'Compare vehicle fitment, glass compatibility, optical requirements, and product-specific care guidance.',
    next: 'Discuss the windshield application with a qualified installer and review the product information for your vehicle.'
  },
  '/products/interior-protection-film': {
    overview: 'Explore film protection for selected vehicle interior surfaces.',
    focus: 'Identify the interior material, surface shape, finish, and areas you want to include in a project.',
    next: 'Review compatible surfaces and installation details with a specialist before selecting coverage.'
  },
  '/products/headlight-protection-film': {
    overview: 'Explore film protection for vehicle headlight surfaces.',
    focus: 'Use vehicle year, make, model, lens shape, and desired coverage to guide fitment planning.',
    next: 'Check vehicle-specific pattern information and installation options with a qualified installer.'
  },
  '/products/armor': {
    overview: 'Explore heavy-duty film categories and custom-length options for surface-protection projects.',
    focus: 'Compare the intended application, surface dimensions, coverage plan, and installation workflow.',
    next: 'View the custom-length product listing and discuss the application with an installer.'
  },
  '/products/solar-control': {
    overview: 'Explore solar-control film for architectural glazing projects.',
    focus: 'Consider the glass type, room orientation, daylight, comfort goals, and the look you want to achieve.',
    next: 'Review the architectural film categories and plan glass compatibility with a qualified installer.'
  },
  '/products/decorative': {
    overview: 'Explore decorative film ideas for architectural glass and interior spaces.',
    focus: 'Consider privacy, light, pattern, placement, and how the finish complements the surrounding space.',
    next: 'Browse architectural window film categories and discuss design samples with an installer.'
  },
  '/products/safety-and-security': {
    overview: 'Explore safety-focused film categories for architectural glazing.',
    focus: 'Plan around glazing type, location, project goals, and the installation details specified for the glass.',
    next: 'Review the relevant architectural categories and work with a qualified glazing-film professional.'
  }
};

const COVERAGE_PAGE_GUIDES = {
  '/coverage/automotive': {
    overview: 'Explore vehicle protection by surface, from paint and glass to interior and care.',
    focus: 'Compare clear PPF, Color PPF, window film, ceramic coating, and aftercare to match the areas you want to address.',
    next: 'Start with the product category that fits your goal, then plan vehicle fitment and installation.'
  },
  '/coverage/marine': {
    overview: 'Explore marine protection categories for vessel surfaces and glazing.',
    focus: 'Consider hull and painted surfaces, marine glass, vessel use, and the maintenance routine that suits your environment.',
    next: 'Browse marine film, window film, and ceramic coating pages to shape a project plan.'
  },
  '/coverage/bike': {
    overview: 'Explore protection possibilities for bicycle frames and components.',
    focus: 'Plan around frame material, component shapes, riding conditions, and the areas you want to cover.',
    next: 'Review bicycle protection film information and discuss fitment with a specialist.'
  },
  '/coverage/motorcycle': {
    overview: 'Explore motorcycle protection by panel and riding use.',
    focus: 'Consider tank and body-panel shapes, contact points, finish, and the coverage you want.',
    next: 'Review motorcycle film options and plan a vehicle-specific installation.'
  },
  '/coverage/home_and_office': {
    overview: 'Explore architectural film ideas for home and workplace glazing.',
    focus: 'Compare solar-control, decorative, and safety-focused categories by room, glass type, privacy, and design goals.',
    next: 'Browse architectural film pages and plan a glass assessment with an installation professional.'
  }
};

function getShopCategoryGuide(route) {
  if (route === '/shop') {
    return {
      overview: 'Explore the TAKAMASU catalog across vehicle care, installation tools, protection kits, and apparel.',
      focus: 'Browse by task: wash and care, prepare for installation, select a protection kit, or explore Club TAKAMASU apparel.',
      next: 'Open a category to see its image-backed products and related collections.'
    };
  }
  if (route.includes('microfiber')) {
    return {
      overview: 'Explore microfiber towels and cloths for vehicle-care routines.',
      focus: 'Compare the listed GSM, weave, size, and fabric type to choose a cloth suited to your task.',
      next: 'Pair towels with the appropriate cleaner and follow the product-care instructions for each surface.'
    };
  }
  if (route.includes('washing') || route.includes('exterior')) {
    return {
      overview: 'Explore products for exterior washing and regular vehicle care.',
      focus: 'Build a routine around pre-wash, wash, rinse, drying, and the products suited to the surface.',
      next: 'Browse wash products, accessories, and microfiber collections to complete your setup.'
    };
  }
  if (route.includes('decon')) {
    return {
      overview: 'Explore tools and care products for preparing vehicle surfaces between washes and detailing steps.',
      focus: 'Choose products by surface and follow the instructions supplied with each item.',
      next: 'Explore exterior care and microfiber collections for the surrounding steps in your routine.'
    };
  }
  if (route.includes('protect-maintain')) {
    return {
      overview: 'Explore products for maintaining vehicle surfaces as part of a regular care routine.',
      focus: 'Consider the surface, current finish, and product-specific application guidance.',
      next: 'Pair maintenance products with a suitable wash routine and clean microfiber towels.'
    };
  }
  if (route.includes('interior')) {
    return {
      overview: 'Explore care products and accessories for vehicle interiors.',
      focus: 'Identify the material and area you want to care for, then use the product guidance for that surface.',
      next: 'Browse interior care kits and microfiber options to plan a complete routine.'
    };
  }
  if (route.includes('installation-tools') || route.includes('install-tools') || route.includes('squeegees')) {
    return {
      overview: 'Explore tools for preparing and applying film with a tidy, repeatable workflow.',
      focus: 'Select tools by task, such as surface preparation, film positioning, edge work, and finishing.',
      next: 'Browse installation kits and film-specific resources to plan your setup.'
    };
  }
  if (route.includes('install-chemicals')) {
    return {
      overview: 'Explore installation-solution and surface-preparation products.',
      focus: 'Match each solution to its intended installation step and follow the product label.',
      next: 'Pair installation supplies with the tools and instructions for your film application.'
    };
  }
  if (route.includes('universal-fit') || route.includes('do-it-yourself') || route.includes('custom-length')) {
    return {
      overview: 'Explore kits and film options for planned protection projects.',
      focus: 'Check the product name, vehicle or surface fit, dimensions, and included-item details before choosing.',
      next: 'Browse related protection film and installation resources to prepare for the project.'
    };
  }
  if (route.includes('lifestyle') || route.includes('apparel')) {
    return {
      overview: 'Explore Club TAKAMASU apparel and lifestyle items.',
      focus: 'Compare the garment style and product details shown on each item page.',
      next: 'Browse the apparel collection to see the currently listed styles.'
    };
  }
  if (route.includes('accessories')) {
    return {
      overview: 'Explore accessories that support vehicle washing and detailing routines.',
      focus: 'Choose by the task, equipment connection, or vehicle-care step shown in the product name.',
      next: 'Browse exterior care and washing products to complete your setup.'
    };
  }
  return {
    overview: 'Explore this TAKAMASU collection and its related vehicle-care products.',
    focus: 'Use the product name, listed attributes, and care instructions to compare items for your task.',
    next: 'Browse related collections to plan a complete care or installation routine.'
  };
}

function getShopProductGuide(product) {
  const name = product?.name || 'TAKAMASU product';
  const lowerName = name.toLowerCase();
  const category = product?.category || 'Vehicle care';
  let overview = `${name} is listed in the ${category.toLowerCase()} collection.`;
  let focus = 'Use the product name and listed details to match this item to the task you have in mind.';
  let next = 'Explore the related TAKAMASU shop collections for complementary care and installation products.';
  let listedDetail = 'Product name and category';

  if (/microfiber|microsuede/.test(lowerName)) {
    overview = `${name} is a microfiber care textile for vehicle-cleaning and detailing routines.`;
    focus = 'Compare the GSM, weave, size, and fabric type shown in the product name when choosing a cloth for a task.';
    next = 'Explore wash products and other microfiber options to build a surface-care routine.';
    listedDetail = name.match(/\d+\s?GSM/i)?.[0] || 'Microfiber textile';
  } else if (/tee|shirt|apparel/.test(lowerName)) {
    overview = `${name} is part of the TAKAMASU apparel collection.`;
    focus = 'Review the garment style and item details shown on the product page.';
    next = 'Explore other Club TAKAMASU styles in the apparel collection.';
    listedDetail = 'Apparel';
  } else if (/kit|bundle/.test(lowerName)) {
    overview = `${name} is a grouped product listing for a vehicle-care or protection task.`;
    focus = 'Use the product title and item details to identify the intended task and contents.';
    next = 'Explore the matching care or installation category for related products.';
    listedDetail = 'Kit or bundle';
  } else if (/squeegee|tool|knife|ruler|tweezers|thermometer|heat gun/.test(lowerName)) {
    overview = `${name} is part of the TAKAMASU installation-tool collection.`;
    focus = 'Choose installation tools by the step they support, such as preparation, positioning, cutting, or finishing.';
    next = 'Explore installation kits and film resources to plan the complete workflow.';
    listedDetail = 'Installation tool';
  } else if (/shampoo|wash|cleaner|soap|remover|sealant|coating|care/.test(lowerName)) {
    overview = `${name} is part of the TAKAMASU vehicle-care collection.`;
    focus = 'Review the product label and surface guidance to select the right step in your care routine.';
    next = 'Explore microfiber towels and complementary care products for your vehicle.';
    listedDetail = 'Vehicle care';
  } else if (/paint protection film|armor/.test(lowerName)) {
    overview = `${name} is a film listing for a planned surface-protection project.`;
    focus = 'Compare the application area, dimensions, vehicle fit, and installation requirements for your project.';
    next = 'Explore TAKAMASU clear and color PPF options and the installation-planning guide.';
    listedDetail = 'Protection film';
  }

  return {
    overview,
    focus,
    next,
    listedDetail,
    category,
    faqs: [
      {
        q: `What is ${name}?`,
        a: overview
      },
      {
        q: 'How do I choose the right item?',
        a: focus
      },
      {
        q: 'What can I explore next?',
        a: next
      }
    ]
  };
}

function getCustomerSections(meta, data) {
  const route = meta.route;
  const title = meta.shortTitle || data.title;

  if (data.kind === 'legal') {
    return data.contentSections || [];
  }

  if (['business', 'dealer-login', 'retired-film', 'manufacturer'].includes(data.kind) || route.startsWith('/legal')) {
    return [];
  }

  if (route === '/login') {
    return [
      { title: 'Account questions', body: 'Contact the TAKAMASU team for help with account access, dealer resources, or product information.' },
      { title: 'Share your question', body: 'Include your name, the best way to reach you, and a short description of the assistance you need.' },
      { title: 'Explore TAKAMASU', body: 'Browse product details, FAQs, and installation resources while you explore the site.' }
    ];
  }

  if (route.startsWith('/products')) {
    const guide = PRODUCT_PAGE_GUIDES[route] || {
      overview: `Explore ${title} and its place in the TAKAMASU product range.`,
      focus: 'Compare the intended application, surface, appearance, fitment, and installation plan for your project.',
      next: 'Use the related product and care pages to plan your next step.'
    };
    return [
      { title: 'Product overview', body: guide.overview },
      { title: 'Plan your selection', body: guide.focus },
      { title: 'Explore next steps', body: guide.next }
    ];
  }

  if (route.startsWith('/coverage/')) {
    const guide = COVERAGE_PAGE_GUIDES[route] || {
      overview: `Explore protection ideas for ${title.toLowerCase()} applications.`,
      focus: 'Compare the surface, environment, desired appearance, and project coverage.',
      next: 'Open a product category to explore options for your application.'
    };
    return [
      { title: 'Explore this application', body: guide.overview },
      { title: 'Plan your coverage', body: guide.focus },
      { title: 'Build your project plan', body: guide.next }
    ];
  }

  if (data.kind === 'shop-list') {
    const guide = getShopCategoryGuide(route);
    return [
      { title: 'Collection overview', body: guide.overview },
      { title: 'Choose by task', body: guide.focus },
      { title: 'Build your routine', body: guide.next }
    ];
  }

  if (data.kind === 'shop-detail') {
    const guide = getShopProductGuide(data.product);
    return [
      { title: 'Product overview', body: guide.overview },
      { title: 'Choosing this product', body: guide.focus },
      { title: 'Related products', body: guide.next }
    ];
  }

  if (data.kind === 'installers') {
    return [
      { title: 'Explore TAKAMASU markets', body: `TAKAMASU PPF is manufactured in ${MANUFACTURING_COUNTRY} for markets across ${MARKET_REGIONS_LABEL}.` },
      { title: 'Browse by region', body: 'Use the regional map to explore subregions and countries, then select the area that matches your project.' },
      { title: 'Plan your installation', body: 'Compare the film options and prepare your vehicle or surface details before speaking with an installer.' }
    ];
  }

  if (data.kind === 'blog-article' || data.kind === 'blog-hub') {
    return [];
  }

  if (route === '/contact-us') {
    return [
      { title: 'Product guidance', body: 'Ask about TAKAMASU clear PPF, Color PPF, product care, or installation planning.' },
      { title: 'Share your project details', body: 'Include your vehicle or surface, preferred film option, location, and the questions you want answered.' },
      { title: 'Explore before you reach out', body: 'Compare the film options and browse the care and installation guides to prepare for a helpful conversation.' }
    ];
  }

  if (route === '/faqs' || route === '/help-center') {
    return [
      { title: 'Choosing a film', body: 'Compare 7.5 mil and 8.5 mil clear-gloss PPF, or browse Color PPF by color and finish.' },
      { title: 'Planning installation', body: 'Prepare vehicle or surface details, coverage goals, and questions for your installer.' },
      { title: 'Caring for your film', body: 'Explore the product-care guide for routine washing and information about the listed surface features.' }
    ];
  }

  if (route === '/installation-instructions' || route === '/product-care') {
    return [
      { title: 'Start with the product', body: 'Choose the film and finish that fit your project, then review the product information before planning the work.' },
      { title: 'Prepare the application', body: 'Discuss surface condition, coverage, tools, installation steps, and aftercare with your qualified installer.' },
      { title: 'Keep product guidance close', body: 'Use the current product-specific instructions and care guidance as part of the installation and maintenance plan.' }
    ];
  }

  if (route === '/product-specifications') {
    return [
      { title: 'Clear PPF choices', body: `Compare the ${FILM_VARIANTS.map((variant) => variant.thickness).join(' and ')} clear-gloss options.` },
      { title: 'Color PPF palette', body: `Explore ${COLOR_PPF.swatches.length} Color PPF choices by color and finish.` },
      { title: 'Surface features', body: 'Explore hydrophobic water beading and heat-activated recovery of light surface-level marks.' }
    ];
  }

  if (route === '/warranty-information') {
    return [
      { title: 'Authorized purchase and dealer registration', body: 'Warranty eligibility starts with purchasing through a registered, currently authorized TAKAMASU PPF dealer or installer. Confirm authorization in your market before ordering.' },
      { title: 'Authorized professional installation', body: 'The product should be installed by an active TAKAMASU PPF authorized installer. Keep the installation invoice or registration record, invoice date, vehicle or surface details, and proof of purchase.' },
      { title: 'Claim documents and exclusions', body: 'A claim may require product and batch details, photographs, installation records, and care history. Unauthorized purchase or installation, improper preparation or application, neglect, misuse, accident damage, and unauthorized repair may affect coverage.' }
    ];
  }

  if (route === '/safety-data-sheets') {
    return [
      { title: 'Product identification', body: 'Use the exact product name to find the safety information associated with a vehicle-care or installation product.' },
      { title: 'Handling and storage', body: 'Safety data sheets organize guidance for handling, storage, and first-aid information.' },
      { title: 'Get product guidance', body: 'Contact TAKAMASU with the product name when you need help locating product-specific safety information.' }
    ];
  }

  if (route === '/payment-information' || route === '/shipping-and-returns') {
    return [
      { title: 'Plan your order', body: 'Gather the product name, preferred option, and delivery region to make product and order discussions more efficient.' },
      { title: 'Find product information', body: 'Explore the shop categories and product pages to identify the items that match your project.' },
      { title: 'Get assistance', body: 'Use the Contact Us page to share your question and receive help from the TAKAMASU team.' }
    ];
  }

  if (route.startsWith('/blog/category/')) {
    return [
      { title: 'Explore this story collection', body: `Browse ${title.toLowerCase()} stories and related ideas from the TAKAMASU journal.` },
      { title: 'Find related topics', body: 'Explore vehicle projects, care routines, film options, and application guides across the site.' },
      { title: 'Continue exploring', body: 'Open a story or product page to learn more about the topic that interests you.' }
    ];
  }

  return [
    { title: `Explore ${title}`, body: `Discover information, ideas, and resources related to ${title.toLowerCase()} from TAKAMASU.` },
    { title: 'Find the right information', body: 'Use the related product pages and application guides to explore options for your vehicle or project.' },
    { title: 'Plan your next step', body: 'Compare product details, consider your application, and use the relevant care or installation resources.' }
  ];
}

function getCustomerFaqs(meta, data) {
  const route = meta.route;
  const sections = getCustomerSections(meta, data);

  if (!sections.length) return [];
  if (data.kind === 'legal') {
    return [];
  }
  if (data.kind === 'shop-detail') return getShopProductGuide(data.product).faqs;
  if (route === '/login') {
    return [
      { q: 'How can I get help with my account?', a: 'Use the Contact TAKAMASU link to share your question with the team.' },
      { q: 'Can I ask about dealer resources?', a: 'Yes. Contact TAKAMASU and mention the dealer resources you are looking for.' },
      { q: 'What information should I include?', a: 'Share your name, the best way to reach you, and a brief description of your question.' }
    ];
  }
  if (data.kind === 'product') {
    return [
      { q: 'What options does this page cover?', a: sections[0].body },
      { q: 'What should I compare for my project?', a: sections[1].body },
      { q: 'What can I explore next?', a: sections[2].body }
    ];
  }
  if (data.kind === 'coverage') {
    return [
      { q: 'Which application does this page cover?', a: sections[0].body },
      { q: 'How can I plan coverage?', a: sections[1].body },
      { q: 'Which product categories can I explore?', a: sections[2].body }
    ];
  }
  if (data.kind === 'shop-list') {
    return [
      { q: 'What can I find in this collection?', a: sections[0].body },
      { q: 'How can I choose products?', a: sections[1].body },
      { q: 'Which collections can I explore next?', a: sections[2].body }
    ];
  }
  if (data.kind === 'installers') {
    return [
      { q: 'Which regions can I explore?', a: sections[0].body },
      { q: 'How do I browse market information?', a: sections[1].body },
      { q: 'How can I prepare for an installation?', a: sections[2].body }
    ];
  }
  if (route === '/faqs' || route === '/help-center') {
    return [
      { q: 'Which TAKAMASU clear PPF options are listed?', a: `The clear-gloss options are ${FILM_VARIANTS.map((variant) => variant.thickness).join(' and ')}.` },
      { q: 'How is Color PPF presented?', a: `Explore ${COLOR_PPF.swatches.length} Color PPF choices by color and finish.` },
      { q: 'Where can I find care and installation guidance?', a: 'Explore the product-care and installation-planning pages for practical project information.' }
    ];
  }
  if (route === '/contact-us') {
    return [
      { q: 'What can I ask TAKAMASU about?', a: sections[0].body },
      { q: 'What details are helpful to share?', a: sections[1].body },
      { q: 'Where can I explore product information?', a: sections[2].body }
    ];
  }
  if (route === '/installation-instructions' || route === '/product-care') {
    return [
      { q: 'Where should I start?', a: sections[0].body },
      { q: 'What helps me prepare?', a: sections[1].body },
      { q: 'How do I keep guidance with my project?', a: sections[2].body }
    ];
  }
  if (route === '/payment-information' || route === '/shipping-and-returns') {
    return [
      { q: 'What details help with an order question?', a: sections[0].body },
      { q: 'Where can I review products?', a: sections[1].body },
      { q: 'How can I get assistance?', a: sections[2].body }
    ];
  }
  if (route === '/warranty-information') {
    return [
      { q: 'Must my dealer or installer be authorized?', a: 'Yes. Product purchases and warranty consideration generally require a registered, currently authorized TAKAMASU PPF dealer or installer.' },
      { q: 'Must an authorized installer install the product?', a: 'Yes. Keep proof of installation, the installer or dealer name, installation date, invoice, and product details for the warranty file.' },
      { q: 'What documents help with a warranty claim?', a: 'Provide proof of purchase, dealer or installer records, product and batch information, vehicle or surface details, photographs, and care or maintenance history.' },
      { q: 'Which situations may affect warranty coverage?', a: 'Unauthorized purchase or installation, missing records, improper preparation or application, misuse, neglect, accident damage, unauthorized repair, and conditions outside the applicable terms may limit or deny coverage.' }
    ];
  }
  if (route === '/safety-data-sheets') {
    return [
      { q: 'What does a safety data sheet cover?', a: 'Safety data sheets organize product identification, handling, storage, and first-aid information.' },
      { q: 'Which product details should I share?', a: 'Use the exact product name when asking for product-specific safety information.' },
      { q: 'Where can I get help?', a: 'Contact TAKAMASU with the product name and your question.' }
    ];
  }
  if (route === '/product-specifications') {
    return [
      { q: 'Which clear PPF options are listed?', a: `The clear-gloss options are ${FILM_VARIANTS.map((variant) => variant.thickness).join(' and ')}.` },
      { q: 'How is Color PPF presented?', a: `Explore ${COLOR_PPF.swatches.length} Color PPF choices by color and finish.` },
      { q: 'Which surface features are listed?', a: 'Hydrophobic water beading and heat-activated recovery of light surface-level marks.' }
    ];
  }
  return [];
}

export function buildSitemapPageData(meta) {
  const data = buildBaseSitemapPageData(meta);
  const contentSections = getCustomerSections(meta, data);
  const extraFaqs = getCustomerFaqs(meta, data);

  return {
    ...data,
    contentSections,
    faqs: [...(data.faqs || []), ...extraFaqs]
  };
}
