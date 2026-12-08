import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_PAGES as allSitemapPages } from '../data/sitePages';
import { isVisibleInSiteDirectory } from '../data/takamasuCatalog';

const activePageCount = allSitemapPages.filter((page) => isVisibleInSiteDirectory(page.route)).length;

const FOOTER_COLUMNS = [
  {
    title: 'TAKAMASU Paint Protection Film',
    links: [
      { label: 'TAKAMASU 7.5 mil PPF', to: '/products/takamasu-7-5-mil' },
      { label: 'TAKAMASU 8.5 mil PPF', to: '/products/takamasu-8-5-mil' },
      { label: 'TAKAMASU Color PPF', to: '/products/color-paint-protection-film' },
      { label: 'Other Protection Films', to: '/products/category/protection-film' }
    ]
  },
  {
    title: 'Coverage & Films',
    links: [
      { label: 'Automotive Coverage', to: '/coverage/automotive' },
      { label: 'Global Markets Map', to: '/global-markets' },
      { label: 'Marine Coverage', to: '/coverage/marine' },
      { label: 'Home & Office Architectural', to: '/coverage/home_and_office' },
      { label: 'Bike Protection', to: '/coverage/bike' },
      { label: 'Motorcycle Protection', to: '/coverage/motorcycle' },
      { label: 'Automotive Window Tint', to: '/products/automotive-window-tint' },
      { label: 'Ceramic Coatings', to: '/products/category/ceramic-coating' },
      { label: 'Windshield Protection Film', to: '/products/windshield-protection-film' },
      { label: 'Interior Protection Film', to: '/products/interior-protection-film' },
      { label: 'Headlight Protection Film', to: '/products/headlight-protection-film' },
      { label: 'ARMOR Heavy-Duty Film', to: '/products/armor' },
      { label: 'All Products Overview', to: '/products' }
    ]
  },
  {
    title: 'Shop & Business',
    links: [
      { label: 'TAKAMASU Shop', to: '/shop' },
      { label: 'Care & Detailing', to: '/shop/c/care-detailing' },
      { label: 'Exterior Care', to: '/shop/c/care-detailing/exterior' },
      { label: 'Microfibers & Towels', to: '/shop/c/care-detailing/microfibers' },
      { label: 'DIY & Universal Kits', to: '/shop/c/protection-films/universal-fit' },
      { label: 'Installation Tools', to: '/shop/c/installation-tools' },
      { label: 'Service Markets', to: '/installer-locator' },
      { label: 'Japanese Manufacturing', to: '/company' },
      { label: 'For Business & Dealers', to: '/for-business' },
      { label: 'DAP Pattern Software', to: '/dap' },
      { label: 'Training & Certifications', to: '/training-certifications' },
      { label: 'OEM & Auto Groups', to: '/for-business/oem' }
    ]
  },
  {
    title: 'Company & Technical',
    links: [
      { label: 'Innovation & Product Information', to: '/innovation' },
      { label: 'Product Care Guide', to: '/product-care' },
      { label: 'Product Specifications', to: '/product-specifications' },
      { label: 'Safety Data Sheets (SDS)', to: '/safety-data-sheets' },
      { label: 'Installation Instructions', to: '/installation-instructions' },
      { label: 'Warranty Information', to: '/warranty-information' },
      { label: 'Blog & Stories', to: '/blog' },
      { label: 'Live Fully', to: '/live-fully' },
      { label: 'Events & Partnerships', to: '/events' },
      { label: 'About TAKAMASU', to: '/company' },
      { label: 'Careers', to: '/careers' },
      { label: 'Contact Us', to: '/contact-us' }
    ]
  }
];

const LEGAL_LINKS = [
  { label: 'Legal Center', to: '/legal' },
  { label: 'Privacy Policy', to: '/legal/privacy-policy' },
  { label: 'Terms & Conditions', to: '/legal/terms-conditions' },
  { label: 'California Privacy', to: '/legal/california-privacy-notice' },
  { label: 'Cookie Policy', to: '/legal/cookie-policy' },
  { label: 'Purchasing Terms', to: '/legal/purchasing-terms-conditions' }
];

export default function SiteFooter() {
  return (
    <footer className="xpel-pro-footer">
      <div className="xpel-pro-footer-callouts">
        <div className="xpel-pro-footer-wrap xpel-pro-callouts-grid">
          <Link to="/products/category/automotive-protection-film" className="xpel-pro-callout">
            <span className="xpel-pro-callout-kicker">TAKAMASU PPF</span>
            <span className="xpel-pro-callout-title">7.5 mil · 8.5 mil →</span>
          </Link>
          <Link to="/products/color-paint-protection-film" className="xpel-pro-callout">
            <span className="xpel-pro-callout-kicker">Color Options</span>
            <span className="xpel-pro-callout-title">TAKAMASU Color PPF →</span>
          </Link>
        </div>
      </div>

      <div className="xpel-pro-footer-main">
        <div className="xpel-pro-footer-wrap xpel-pro-footer-grid">
          <div className="xpel-pro-footer-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Link to="/" className="tk-footer-brand">
                <img src="/assets/takamasu/logo-mark.png" alt="" />
                TAKAMASU <span style={{ color: '#e51f2b' }}>PPF</span>
              </Link>
            </div>
            <p className="xpel-pro-footer-tagline">
              PPF manufactured in Japan, for markets across Asia, Europe, the Americas, Oceania and Antarctica.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
              <Link to="/global-markets" className="xpel-btn-gold">
                Global Markets Map
              </Link>
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="xpel-pro-footer-col">
              <div className="xpel-pro-footer-col-title">{col.title}</div>
              <ul className="xpel-pro-footer-list">
                {col.links.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="xpel-pro-footer-link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="xpel-pro-footer-bottom">
        <div className="xpel-pro-footer-wrap xpel-pro-footer-bottom-inner">
          <div className="xpel-pro-footer-copy">
            © {new Date().getFullYear()} TAKAMASU · {activePageCount} Pages
          </div>
          <div className="xpel-pro-footer-legal">
            {LEGAL_LINKS.map((item) => (
              <Link key={item.to} to={item.to} className="xpel-pro-legal-link">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
