import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { SITE_PAGES as allSitemapPages } from '../data/sitePages';
import { isVisibleInSiteDirectory } from '../data/takamasuCatalog';

const NAV_GROUPS = [
  {
    id: 'film',
    label: 'PPF',
    to: '/products/category/automotive-protection-film',
    spotlight: {
      kicker: 'TAKAMASU Paint Protection Film',
      title: 'Two clear-film options',
      desc: 'Choose between TAKAMASU 7.5 mil and 8.5 mil PPF, or explore the color range.',
      ctaLabel: 'Explore TAKAMASU PPF',
      ctaTo: '/products/category/automotive-protection-film'
    },
    columns: [
      {
        heading: 'TAKAMASU Clear PPF',
        links: [
          { label: 'TAKAMASU 7.5 mil PPF', to: '/products/takamasu-7-5-mil', desc: 'Clear gloss paint protection film' },
          { label: 'TAKAMASU 8.5 mil PPF', to: '/products/takamasu-8-5-mil', desc: 'Clear gloss paint protection film' }
        ]
      },
      {
        heading: 'Specialty Film Products',
        links: [
          { label: 'TAKAMASU Color PPF', to: '/products/color-paint-protection-film', desc: 'Explore available colors and finishes' },
          { label: 'Interior Protection Film', to: '/products/interior-protection-film' },
          { label: 'Headlight Protection Film', to: '/products/headlight-protection-film' },
          { label: 'Windshield Protection Film', to: '/products/windshield-protection-film', desc: 'Optical impact defense for ADAS glass' }
        ]
      }
    ]
  },
  {
    id: 'color',
    label: 'Color PPF',
    to: '/products/color-paint-protection-film',
    spotlight: {
      kicker: 'TAKAMASU Color PPF',
      title: 'Choose a color and finish',
      desc: 'Browse the available TAKAMASU Color PPF palette.',
      ctaLabel: 'Open Color PPF Studio',
      ctaTo: '/products/color-paint-protection-film'
    },
    columns: [
      {
        heading: 'TAKAMASU Color PPF',
        links: [
          { label: 'Color PPF Palette', to: '/products/color-paint-protection-film', desc: 'View colors and finishes' },
          { label: 'TAKAMASU 7.5 mil PPF', to: '/products/takamasu-7-5-mil' },
          { label: 'TAKAMASU 8.5 mil PPF', to: '/products/takamasu-8-5-mil' }
        ]
      },
      {
        heading: 'Window Film & Ceramic',
        links: [
          { label: 'Automotive Ceramic Window Tint', to: '/products/automotive-window-tint' },
          { label: 'Automotive Ceramic Coating', to: '/products/automotive-ceramic-coating' },
          { label: 'Ceramic Coatings', to: '/products/category/ceramic-coating' },
          { label: 'Architectural Solar & Security', to: '/products/category/home-and-office-window-film' }
        ]
      }
    ]
  },
  {
    id: 'coverage',
    label: 'Coverage',
    to: '/coverage/automotive',
    spotlight: {
      kicker: 'Multi-Surface Defense',
      title: 'Automotive, Marine, Moto & Architectural',
      desc: 'Protection products for vehicles, boats, motorcycles, bicycles, and buildings.',
      ctaLabel: 'View Automotive Coverage',
      ctaTo: '/coverage/automotive'
    },
    columns: [
      {
        heading: 'Coverage Applications',
        links: [
          { label: 'Automotive Coverage', to: '/coverage/automotive', desc: 'PPF, tint, ceramic & care' },
          { label: 'Global Markets Map', to: '/global-markets', desc: 'Explore regions and countries' },
          { label: 'Marine Coverage', to: '/coverage/marine', desc: 'Saltwater-ready hull, glass & ceramic defense' },
          { label: 'Home & Office Architectural', to: '/coverage/home_and_office', desc: 'Solar, decorative & security glazing films' },
          { label: 'Bike Protection', to: '/coverage/bike', desc: 'Frame, fork & carbon component armor' },
          { label: 'Motorcycle Protection', to: '/coverage/motorcycle', desc: 'Tank, fairing & headlight precision kits' }
        ]
      }
    ]
  },
  {
    id: 'shop',
    label: 'Shop',
    to: '/shop',
    spotlight: {
      kicker: 'TAKAMASU Shop',
      title: 'Care Products, Kits & Tools',
      desc: 'Shop soaps, care kits, microfibers, and installation tools.',
      ctaLabel: 'Shop Care & Detailing',
      ctaTo: '/shop/c/care-detailing'
    },
    columns: [
      {
        heading: 'Detailing & Chemicals',
        links: [
          { label: 'TAKAMASU Shop', to: '/shop' },
          { label: 'Care & Detailing', to: '/shop/c/care-detailing' },
          { label: 'Exterior Care & Soaps', to: '/shop/c/care-detailing/exterior' },
          { label: 'Interior Care', to: '/shop/c/care-detailing/interior' },
          { label: 'Microfiber Towels', to: '/shop/c/care-detailing/microfibers' }
        ]
      },
      {
        heading: 'Films, Tools & Gear',
        links: [
          { label: 'Protection Film Rolls', to: '/shop/c/protection-films' },
          { label: 'Universal Fit & DIY Kits', to: '/shop/c/protection-films/universal-fit' },
          { label: 'Installation Tools & Squeegees', to: '/shop/c/installation-tools' },
          { label: 'Apparel & Lifestyle', to: '/shop/c/lifestyle' }
        ]
      }
    ]
  },
  {
    id: 'business',
    label: 'Business',
    to: '/for-business',
    spotlight: {
      kicker: 'Business Information',
      title: 'DAP Software & Dealer Programs',
      desc: 'Explore dealer, installer, and business resources for TAKAMASU products.',
      ctaLabel: 'Business Information',
      ctaTo: '/for-business/dealers'
    },
    columns: [
      {
        heading: 'Dealers, OEM & Commercial',
        links: [
          { label: 'For Business Hub', to: '/for-business' },
          { label: 'Dealer Information', to: '/for-business/dealers' },
          { label: 'Dealerships & Auto Groups', to: '/for-business/dealerships-auto-groups' },
          { label: 'OEM Partnerships', to: '/for-business/oem' },
          { label: 'DAP Pattern Software', to: '/dap' },
          { label: 'Training & Certifications', to: '/training-certifications' },
          { label: 'Dealer Conference', to: '/dealer-conference' }
        ]
      },
      {
        heading: 'Architecture & Technical',
        links: [
        { label: 'About TAKAMASU', to: '/company' },
        { label: 'Manufacturing & Technology', to: '/innovation' },
          { label: 'Architects & Specifiers', to: '/for-business/architects' },
          { label: 'Energy Engineers', to: '/for-business/energy-engineers' },
          { label: 'K–12 & Higher Education', to: '/for-business/K-12-Higher-Education' },
          { label: 'Innovation & Lab Testing', to: '/innovation' },
          { label: 'Confirmed Product Specifications', to: '/product-specifications' },
          { label: 'Warranty & FAQs', to: '/warranty-information' },
          { label: 'Blog & Technical Guides', to: '/blog' },
        ]
      }
    ]
  }
];

function TakamasuLogo() {
  return (
    <span className="maybah-brand-lockup">
      <img className="takamasu-logo-mark" src="/assets/takamasu/logo-mark.png" alt="" />
      <span className="maybah-brand-text">
        <span className="maybah-brand-main">TAKAMASU <span style={{ color: '#e51f2b' }}>PPF</span></span>
        <span className="maybah-brand-sub">PAINT PROTECTION FILM</span>
      </span>
    </span>
  );
}

export default function SiteHeader({ overlay = false, searchOpen, setSearchOpen }) {
  const location = useLocation();
  const { count, setCartOpen } = useCart();
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState('');
  const [japanese, setJapanese] = useState(() => {
    return localStorage.getItem('takamasu-language') === 'ja';
  });

  useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (!window.google?.translate?.TranslateElement) return;
      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          includedLanguages: 'en,ja',
          autoDisplay: false
        },
        'google_translate_element'
      );
    };

    if (!document.getElementById('takamasu-google-translate')) {
      const script = document.createElement('script');
      script.id = 'takamasu-google-translate';
      script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    } else if (window.google?.translate?.TranslateElement) {
      window.googleTranslateElementInit();
    }
  }, []);

  const toggleLanguage = () => {
    const nextJapanese = !japanese;
    const languageCookie = nextJapanese ? '/en/ja' : '/en/en';

    document.cookie = `googtrans=${languageCookie}; path=/`;
    document.cookie = `googtrans=${languageCookie}; domain=${window.location.hostname}; path=/`;
    localStorage.setItem('takamasu-language', nextJapanese ? 'ja' : 'en');
    setJapanese(nextJapanese);
    window.location.reload();
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname, setSearchOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSearchOpen]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return allSitemapPages
        .filter((p) => isVisibleInSiteDirectory(p.route))
        .filter((p) => p.priority === '1.0' || p.priority === '0.9' || p.priority === '0.8')
        .slice(0, 18);
    }
    return allSitemapPages
      .filter(
        (p) =>
          isVisibleInSiteDirectory(p.route) && (
            p.shortTitle.toLowerCase().includes(q) ||
            p.route.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
          )
      )
      .slice(0, 26);
  }, [query]);

  const currentGroup = NAV_GROUPS.find((g) => g.id === activeMenu);

  return (
    <>
      <header
        className={`xpel-pro-header ${overlay && !scrolled && !activeMenu ? 'is-overlay' : 'is-solid'}`}
        onMouseLeave={() => setActiveMenu(null)}
      >
        {/* Brand and product promotion */}
        <div className="xpel-pro-promo maybah-top-strip">
          <span>
            <strong>TAKAMASU PPF</strong> · MANUFACTURED IN JAPAN · MARKETS: ASIA · EUROPE · AMERICAS · OCEANIA · ANTARCTICA
          </span>
          <Link to="/products/takamasu-7-5-mil" className="xpel-pro-promo-link">
            VIEW FILM OPTIONS
          </Link>
        </div>

        {/* Main Navigation Bar */}
        <div className="xpel-pro-bar">
          <div className="xpel-pro-bar-inner">
            <Link to="/" className="xpel-pro-logo" aria-label="TAKAMASU PPF Home">
              <TakamasuLogo />
            </Link>

            <nav className="xpel-pro-nav" aria-label="Primary Navigation">
              {NAV_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className={`xpel-pro-nav-item ${activeMenu === group.id ? 'active' : ''}`}
                  onMouseEnter={() => setActiveMenu(group.id)}
                >
                  <Link
                    to={group.to}
                    className="xpel-pro-nav-link"
                    onClick={() => setActiveMenu(null)}
                  >
                    {group.label}
                  </Link>
                </div>
              ))}
            </nav>

            <div className="xpel-pro-actions">
              <div id="google_translate_element" className="takamasu-translate-hidden" aria-hidden="true" />
              <button
                type="button"
                className="takamasu-language-toggle"
                onClick={toggleLanguage}
                aria-label={japanese ? 'Switch website language to English' : 'Switch website language to Japanese'}
                title={japanese ? 'English' : '日本語'}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
                </svg>
                <span>{japanese ? 'English' : '日本語'}</span>
              </button>
              <Link to="/global-markets" className="xpel-pro-installer-cta">
              Global Map
              </Link>
              <button
                type="button"
                className="xpel-pro-icon-btn"
                onClick={() => setSearchOpen(true)}
                aria-label="Search TAKAMASU"
                title="Search All Pages (Ctrl+K)"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <span className="xpel-pro-icon-label">Search</span>
              </button>
              <Link to="/login" className="xpel-pro-icon-btn" aria-label="Account" title="Account">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </Link>
              <button
                type="button"
                className="xpel-pro-icon-btn"
                onClick={() => setCartOpen(true)}
                aria-label="Shopping Cart"
                title="Cart"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
                {count > 0 && <span className="xpel-pro-cart-dot">{count}</span>}
              </button>
              <button
                type="button"
                className="xpel-pro-mobile-btn"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle Menu"
              >
                {mobileOpen ? '✕' : '☰'}
              </button>
            </div>
          </div>
        </div>

        {/* Luxury Desktop Mega-Menu with Spotlight Card */}
        {currentGroup && (
          <div className="xpel-pro-megamenu">
            <div className="xpel-pro-megamenu-inner maybah-megamenu-grid">
              {currentGroup.columns.map((col) => (
                <div key={col.heading} className="xpel-pro-mega-col">
                  <div className="xpel-pro-mega-heading">{col.heading}</div>
                  <ul className="xpel-pro-mega-list">
                    {col.links.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          className="xpel-pro-mega-link"
                          onClick={() => setActiveMenu(null)}
                        >
                          <span className="xpel-pro-mega-title">{item.label}</span>
                          {item.desc && <span className="xpel-pro-mega-desc">{item.desc}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {currentGroup.spotlight && (
                <div className="maybah-mega-spotlight">
                  <div className="maybah-mega-spot-kicker">{currentGroup.spotlight.kicker}</div>
                  <div className="maybah-mega-spot-title">{currentGroup.spotlight.title}</div>
                  <p className="maybah-mega-spot-desc">{currentGroup.spotlight.desc}</p>
                  <Link
                    to={currentGroup.spotlight.ctaTo}
                    className="xpel-btn-gold"
                    onClick={() => setActiveMenu(null)}
                  >
                    {currentGroup.spotlight.ctaLabel} →
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Full Drawer */}
        {mobileOpen && (
          <div className="xpel-pro-mobile-drawer">
            <div style={{ padding: '12px 20px 0' }}>
              <button
                type="button"
                className="takamasu-language-toggle takamasu-language-toggle-mobile"
                onClick={toggleLanguage}
                aria-label={japanese ? 'Switch website language to English' : 'Switch website language to Japanese'}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
                </svg>
                <span>{japanese ? 'English' : '日本語'}</span>
              </button>
            </div>
            <div style={{ padding: '12px 20px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', gap: 10 }}>
              <Link to="/global-markets" className="xpel-btn-gold" style={{ flex: 1, textAlign: 'center' }}>
                Global Map
              </Link>
              <Link to="/products/category/automotive-protection-film" className="xpel-btn-outline" style={{ flex: 1, textAlign: 'center' }}>
                TAKAMASU PPF
              </Link>
            </div>
            <div style={{ padding: '8px 20px' }}>
              <Link to="/login" className="xpel-pro-mobile-link" onClick={() => setMobileOpen(false)}>
                Account
              </Link>
            </div>
            {NAV_GROUPS.map((group) => (
              <div key={group.id} className="xpel-pro-mobile-section">
                <div className="xpel-pro-mobile-heading">{group.label}</div>
                <div className="xpel-pro-mobile-links">
                  {group.columns.flatMap((c) => c.links).map((item) => (
                    <Link key={item.to} to={item.to} className="xpel-pro-mobile-link">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </header>

      {/* Command Search Modal */}
      {searchOpen && (
        <div className="xpel-search-backdrop" onClick={() => setSearchOpen(false)}>
          <div className="xpel-search-modal" role="dialog" aria-modal="true" aria-label="Search TAKAMASU pages" onClick={(e) => e.stopPropagation()}>
            <div className="xpel-search-top">
              <label className="xpel-search-field">
                <svg className="xpel-search-field-icon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>
                <input
                  type="search"
                  className="xpel-search-input"
                  placeholder="Search TAKAMASU PPF, Color PPF, products, or installers..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoFocus
                />
              </label>
              <button type="button" className="xpel-search-close" onClick={() => setSearchOpen(false)} aria-label="Close search">
                Close
              </button>
            </div>
            <div className="xpel-search-meta">
              <span>{query ? `${searchResults.length} results` : 'TAKAMASU products and pages'}</span>
            </div>
            <div className="xpel-search-results">
              {searchResults.map((p) => (
                <Link
                  key={p.route}
                  to={p.route}
                  className="xpel-search-row"
                  onClick={() => setSearchOpen(false)}
                >
                  <div>
                    <div style={{ fontWeight: 600, color: '#fff', fontSize: 14 }}>{p.shortTitle}</div>
                  </div>
                  <span className="xpel-az-item-cat">{p.category}</span>
                </Link>
              ))}
              {searchResults.length === 0 && (
                <div style={{ padding: 28, textAlign: 'center', color: '#8e8e99' }}>
                  No results for "{query}".
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
