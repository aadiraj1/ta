import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BLOG_CATEGORIES,
  TAKAMASU_BLOG_POSTS,
  getCategoryFilterForRoute
} from '../data/takamasuBlogData';

function BlogPostCard({ post }) {
  return (
    <Link to={post.route} className="tk-blog-card">
      <div className="tk-blog-card-media">
        <img src={post.heroImage} alt={post.imageAlt} loading="lazy" decoding="async" />
        <span className="tk-blog-card-cat">{post.category}</span>
      </div>
      <div className="tk-blog-card-body">
        <div className="tk-blog-card-meta">
          <span>{post.publishedDate}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
        </div>
        <h3 className="tk-blog-card-title">{post.shortTitle}</h3>
        <p className="tk-blog-card-excerpt">{post.summary}</p>
        <div className="tk-blog-card-footer">
          <span className="tk-blog-product-pill">{post.productTag}</span>
          <span className="tk-blog-read-more">Read guide →</span>
        </div>
      </div>
    </Link>
  );
}

export function BlogHubView({ route }) {
  const initialCategories = getCategoryFilterForRoute(route);
  const [selectedCategory, setSelectedCategory] = useState(
    initialCategories?.length === 1 ? initialCategories[0] : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TAKAMASU_BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All'
          ? !initialCategories?.length || initialCategories.includes(post.category)
          : post.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!q) return true;

      const haystack = `${post.title} ${post.shortTitle} ${post.category} ${post.productTag} ${post.summary}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, searchQuery, initialCategories]);

  const showFeaturedBanner =
    selectedCategory === 'All' && !searchQuery.trim() && filteredPosts.length > 1;
  const featuredPost = showFeaturedBanner ? filteredPosts[0] : null;
  const gridPosts = showFeaturedBanner ? filteredPosts.slice(1) : filteredPosts;

  return (
    <div className="tk-blog-hub">
      {featuredPost && (
        <article className="tk-blog-featured-card">
          <div className="tk-blog-featured-media">
            <img src={featuredPost.heroImage} alt={featuredPost.imageAlt} loading="lazy" decoding="async" />
          </div>
          <div className="tk-blog-featured-copy">
            <div className="tk-blog-featured-badges">
              <span className="tk-blog-featured-label">FEATURED TECHNICAL GUIDE</span>
              <span className="tk-blog-product-pill">{featuredPost.productTag}</span>
            </div>
            <h2>{featuredPost.title}</h2>
            <div className="tk-blog-card-meta">
              <span>{featuredPost.author}</span>
              <span aria-hidden="true">·</span>
              <span>{featuredPost.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{featuredPost.readTime}</span>
            </div>
            <p className="tk-blog-featured-summary">{featuredPost.summary}</p>
            <ul className="tk-blog-featured-bullets">
              {featuredPost.keyTakeaways.slice(0, 2).map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="tk-blog-featured-actions">
              <Link to={featuredPost.route} className="xpel-btn-gold">
                Read Full Technical Guide →
              </Link>
              <Link to="/warranty-information" className="xpel-btn-dark-outline">
                Check Warranty Portal
              </Link>
            </div>
          </div>
        </article>
      )}

      <div className="xpel-synth-card tk-blog-toolbar">
        <div className="tk-blog-toolbar-top">
          <div>
            <span className="tk-manufacturer-label">TAKAMASU JOURNAL & PRODUCT GUIDES</span>
            <h2 style={{ margin: '4px 0 0', fontSize: 24 }}>
              All Technical Articles ({filteredPosts.length})
            </h2>
          </div>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 7.5 mil, 8.5 mil, Color PPF, ceramic, care..."
            aria-label="Search TAKAMASU blog articles"
            className="xpel-light-input tk-blog-search-input"
          />
        </div>

        <div className="tk-blog-filter-pills" role="tablist" aria-label="Filter articles by topic">
          {BLOG_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`tk-blog-filter-pill ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {gridPosts.length > 0 ? (
        <div className="tk-blog-grid">
          {gridPosts.map((post) => (
            <BlogPostCard key={post.route} post={post} />
          ))}
        </div>
      ) : (
        <div className="xpel-synth-card" style={{ textAlign: 'center', padding: 36 }}>
          <h3 style={{ margin: '0 0 8px', fontSize: 20 }}>No matching guides found</h3>
          <p style={{ margin: '0 0 16px', color: '#4a4a55' }}>
            Try another keyword or reset the category filter to view all TAKAMASU technical articles.
          </p>
          <button
            type="button"
            className="xpel-btn-gold"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
          >
            Show All Articles
          </button>
        </div>
      )}

      <section className="tk-blog-product-strip" aria-labelledby="tk-blog-strip-title">
        <div className="tk-blog-strip-header">
          <span className="tk-manufacturer-label">EXPLORE FEATURED PRODUCTS</span>
          <h2 id="tk-blog-strip-title">Core TAKAMASU Lineup Referenced in Our Guides</h2>
        </div>
        <div className="tk-blog-strip-grid">
          <Link to="/products/takamasu-7-5-mil" className="tk-blog-strip-card">
            <span className="tk-blog-strip-kicker">6-Year Warranty</span>
            <strong>TAKAMASU 7.5 mil Clear PPF</strong>
            <span>Complex-contour clear gloss defense →</span>
          </Link>
          <Link to="/products/takamasu-8-5-mil" className="tk-blog-strip-card">
            <span className="tk-blog-strip-kicker">8-Year Warranty</span>
            <strong>TAKAMASU 8.5 mil Clear PPF</strong>
            <span>Heavy-duty highway &amp; track film →</span>
          </Link>
          <Link to="/products/color-paint-protection-film" className="tk-blog-strip-card">
            <span className="tk-blog-strip-kicker">5-Year Warranty</span>
            <strong>TAKAMASU Color PPF</strong>
            <span>8 gloss, pearl &amp; stealth finishes →</span>
          </Link>
          <Link to="/warranty-information" className="tk-blog-strip-card">
            <span className="tk-blog-strip-kicker">Authorized Studios</span>
            <strong>Warranty Verification Portal</strong>
            <span>Studio login &amp; number lookup →</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

export function BlogArticleView({ article }) {
  const relatedPosts = useMemo(() => {
    const candidates = TAKAMASU_BLOG_POSTS.filter((p) => p.route !== article.route);
    const sameCategory = candidates.filter((p) => p.category === article.category);
    const others = candidates.filter((p) => p.category !== article.category);
    return [...sameCategory, ...others].slice(0, 3);
  }, [article.route, article.category]);

  return (
    <div className="tk-blog-article-wrap">
      <div className="tk-blog-article-meta-bar">
        <span className="tk-blog-featured-label">{article.category}</span>
        <span className="tk-blog-product-pill">{article.productTag}</span>
        <span className="tk-blog-article-meta-text">
          {article.author} · {article.publishedDate} · {article.readTime}
        </span>
      </div>

      <figure className="tk-blog-article-hero">
        <img src={article.heroImage} alt={article.imageAlt} loading="lazy" decoding="async" />
        <figcaption>{article.imageAlt}</figcaption>
      </figure>

      <div className="tk-blog-article-layout">
        <div className="tk-blog-article-main">
          <div className="xpel-synth-card tk-blog-takeaways-card">
            <p className="tk-blog-lead">{article.summary}</p>
            <div className="tk-blog-takeaways-box">
              <div className="tk-manufacturer-label">KEY TAKEAWAYS</div>
              <ul>
                {article.keyTakeaways.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {article.sections.map((section) => (
            <section key={section.id} id={section.id} className="xpel-synth-card tk-blog-section-card">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}

              {section.highlights && (
                <ul className="tk-blog-section-list">
                  {section.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              {section.comparisonTable && (
                <div className="tk-blog-table-wrap">
                  <table className="tk-blog-table">
                    <thead>
                      <tr>
                        {section.comparisonTable.headers.map((header) => (
                          <th key={header} scope="col">{header}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.comparisonTable.rows.map((row, rowIdx) => (
                        <tr key={rowIdx}>
                          {row.map((cell, cellIdx) => (
                            <td key={cellIdx}>
                              {cellIdx === 0 ? <strong>{cell}</strong> : cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.proTip && (
                <div className="tk-blog-protip">
                  <strong>TAKAMASU Studio Tip:</strong> {section.proTip}
                </div>
              )}
            </section>
          ))}
        </div>

        <aside className="tk-blog-article-sidebar" aria-label="Article navigation and product specifications">
          <div className="xpel-synth-card tk-blog-sidebar-card">
            <span className="tk-manufacturer-label">IN THIS GUIDE</span>
            <h3>Contents</h3>
            <nav aria-label="Article table of contents">
              <ul className="tk-blog-toc-list">
                {article.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>{section.heading}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="xpel-synth-card tk-blog-sidebar-card">
            <span className="tk-manufacturer-label">PRODUCT SPECS SNAPSHOT</span>
            <h3>Technical Quick Reference</h3>
            <dl className="tk-blog-specs-list">
              {article.specsSnapshot.map((spec) => (
                <div key={spec.label}>
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="xpel-synth-card tk-blog-sidebar-card">
            <span className="tk-manufacturer-label">REFERENCED PRODUCTS</span>
            <h3>Explore TAKAMASU</h3>
            <div className="tk-blog-linked-products">
              {article.linkedProducts.map((prod) => (
                <Link key={prod.to + prod.label} to={prod.to} className="xpel-synth-subcard tk-blog-linked-item">
                  <strong>{prod.label}</strong>
                  <span>{prod.detail} →</span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <section className="tk-blog-related-section" aria-labelledby="tk-blog-related-title">
        <div className="tk-blog-related-header">
          <div>
            <span className="tk-manufacturer-label">CONTINUE READING</span>
            <h2 id="tk-blog-related-title">More TAKAMASU Technical Guides</h2>
          </div>
          <Link to="/blog" className="xpel-btn-dark-outline">
            View All {TAKAMASU_BLOG_POSTS.length} Guides →
          </Link>
        </div>
        <div className="tk-blog-grid">
          {relatedPosts.map((post) => (
            <BlogPostCard key={post.route} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
