import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_PAGES as allSitemapPages } from '../data/sitePages';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import { updatePageMetadata } from '../pageMetadata';
import { isVisibleInSiteDirectory } from '../data/takamasuCatalog';

const CATEGORIES = [
  'All',
  'Home',
  'Coverage',
  'Product Categories',
  'Products',
  'Shop',
  'For Business',
  'Installers',
  'Blog & Stories',
  'Support & Company',
  'Legal'
];

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const directoryPages = allSitemapPages.filter((page) => isVisibleInSiteDirectory(page.route));

export default function AllPagesDirectory({ searchOpen, setSearchOpen }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [letter, setLetter] = useState('All');
  const [onlyCloned, setOnlyCloned] = useState(false);

  useEffect(() => {
    updatePageMetadata({
      title: 'Complete Site Directory (A–Z) | TAKAMASU',
      description: `Browse all ${directoryPages.length} TAKAMASU site pages by category and title.`
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return directoryPages.filter((p) => {
      if (onlyCloned && !p.isCloned) return false;
      if (category !== 'All' && p.category !== category) return false;
      if (letter !== 'All' && !p.shortTitle.toUpperCase().startsWith(letter)) return false;
      if (!q) return true;
      return (
        p.shortTitle.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.route.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [query, category, letter, onlyCloned]);

  return (
    <div className="xpel-page-shell">
      <SiteHeader overlay={false} searchOpen={searchOpen} setSearchOpen={setSearchOpen} />

      <main className="xpel-dir-page">
        <div className="xpel-dir-container">
          <div className="xpel-dir-hero">
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.09em', color: '#e51f2b' }}>
                TAKAMASU · Product Directory
              </div>
              <h1 style={{ margin: '8px 0 6px', fontSize: 34, fontWeight: 800, color: '#fff' }}>
                Complete Site Directory (A–Z)
              </h1>
              <p style={{ margin: 0, color: '#b4b4be', fontSize: 15 }}>
                All {directoryPages.length} active pages arranged alphabetically by section and title.
              </p>
            </div>
            <input
              type="search"
              className="xpel-az-search"
              style={{ width: 320, maxWidth: '100%' }}
              placeholder="Filter pages..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
            <button
              type="button"
              className={`xpel-az-pill ${!onlyCloned ? 'active' : ''}`}
              onClick={() => setOnlyCloned(false)}
            >
              All Sitemap ({directoryPages.length})
            </button>
            <button
              type="button"
              className={`xpel-az-pill ${onlyCloned ? 'active' : ''}`}
              onClick={() => setOnlyCloned(true)}
            >
              Core Cloned Pages (25)
            </button>
          </div>

          <div className="xpel-az-pills" style={{ marginBottom: 16 }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`xpel-az-pill ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="xpel-az-pills" style={{ marginBottom: 24 }}>
            <button
              type="button"
              className={`xpel-az-pill ${letter === 'All' ? 'active' : ''}`}
              onClick={() => setLetter('All')}
            >
              A–Z
            </button>
            {LETTERS.map((l) => (
              <button
                key={l}
                type="button"
                className={`xpel-az-pill ${letter === l ? 'active' : ''}`}
                onClick={() => setLetter(l)}
              >
                {l}
              </button>
            ))}
          </div>

          <div style={{ marginBottom: 14, fontSize: 13, color: '#9e9ea8' }}>
            Showing {filtered.length} pages
          </div>

          <div className="xpel-dir-grid">
            {filtered.map((p, idx) => (
              <Link key={p.route} to={p.route} className="xpel-dir-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 11, color: '#e51f2b', fontWeight: 700 }}>
                    #{String(idx + 1).padStart(3, '0')} · {p.shortTitle[0]?.toUpperCase()}
                  </span>
                  <span className="xpel-az-item-cat">{p.category}</span>
                </div>
                <div style={{ fontSize: 17, fontWeight: 700, color: '#ffffff' }}>{p.shortTitle}</div>
                <div className="xpel-dir-card-action">Explore page →</div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
