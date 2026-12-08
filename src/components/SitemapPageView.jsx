import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SITE_PAGES as allSitemapPages } from '../data/sitePages';
import { buildSitemapPageData } from '../data/pageContentBuilder';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import TakamasuLineupSection from './TakamasuLineupSection';
import WarrantyPortalSection, { StudioLoginCard } from './WarrantyPortalSection';
import { BlogArticleView, BlogHubView } from './BlogSectionView';
import { useStudioAuth } from '../context/StudioAuthContext';
import { useCart } from '../context/CartContext';
import { isPpfProductRoute } from '../data/takamasuShopPricing';
import { updatePageMetadata } from '../pageMetadata';

const validRoutes = new Set(allSitemapPages.map((p) => p.route));

export default function SitemapPageView({ meta, searchOpen, setSearchOpen }) {
  const navigate = useNavigate();
  const { studio, logoutStudio } = useStudioAuth();
  const { addItem } = useCart();
  const data = useMemo(() => buildSitemapPageData(meta), [meta]);
  const [activeSwatch, setActiveSwatch] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [searchFilter, setSearchFilter] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const galleryImages = useMemo(() => {
    if (data.images?.length) return data.images;
    if (data.image) return [{ src: data.image, alt: `${data.title} product packaging` }];
    return [];
  }, [data.images, data.image, data.title]);

  useEffect(() => {
    updatePageMetadata({
      title: `${data.title} | TAKAMASU`,
      description: data.subtitle || `Explore ${data.title} from TAKAMASU.`
    });
    setFormSubmitted(false);
    setSearchFilter('');
    setActiveSwatch(0);
    setSelectedImage(0);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [meta, data.title]);

  const crumbs = useMemo(() => {
    if (data.kind === 'installers') {
      return [{ label: 'Home', to: '/' }, { label: 'Markets', to: '/installer-locator', isLast: true }];
    }
    const parts = meta.route.split('/').filter(Boolean);
    const list = [{ label: 'Home', to: '/' }];
    let acc = '';
    parts.forEach((part, i) => {
      acc += '/' + part;
      list.push({
        label: decodeURIComponent(part).replace(/[-_]+/g, ' '),
        to: validRoutes.has(acc) ? acc : null,
        isLast: i === parts.length - 1
      });
    });
    return list;
  }, [data.kind, meta.route]);

  const filteredProducts = useMemo(() => {
    if (!data.products) return [];
    const q = searchFilter.trim().toLowerCase();
    return data.products
      .filter((p) => !q || p.name.toLowerCase().includes(q) || p.route.toLowerCase().includes(q))
      .slice(0, 48);
  }, [data.products, searchFilter]);

  const filteredMarkets = useMemo(() => {
    if (!data.markets) return [];
    const q = searchFilter.trim().toLowerCase();
    return data.markets.filter((market) =>
      !q || `${market.name} ${market.detail}`.toLowerCase().includes(q)
    );
  }, [data.markets, searchFilter]);

  return (
    <div className="xpel-page-shell">
      <SiteHeader overlay={false} searchOpen={searchOpen} setSearchOpen={setSearchOpen} />

      <main id="main" className="xpel-synth-main">
        <section className="xpel-synth-hero">
          <div className="xpel-synth-wrap">
            <nav className="xpel-synth-crumbs" aria-label="Breadcrumb">
              {crumbs.map((c, idx) => (
                <span key={idx}>
                  {idx > 0 && <span className="tk-breadcrumb-separator" aria-hidden="true">›</span>}
                  {c.to && !c.isLast ? (
                    <Link to={c.to} style={{ color: '#e51f2b', textDecoration: 'none' }}>{c.label}</Link>
                  ) : (
                    <span style={{ color: '#d0d0d8', textTransform: 'capitalize' }}>{c.label}</span>
                  )}
                </span>
              ))}
            </nav>

            <div className="xpel-synth-eyebrow">{data.eyebrow}</div>
            <h1 className="xpel-synth-h1">{data.title}</h1>
            <p className="xpel-synth-sub">{data.subtitle}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
              <Link to="/global-markets" className="xpel-btn-gold">Global Markets Map</Link>
              <Link to={data.kind === 'shop-list' ? '/shop' : '/shop/c/care-detailing'} className="xpel-btn-outline">
                Browse TAKAMASU Shop
              </Link>
            </div>
          </div>
        </section>

        <section className="xpel-synth-body">
          <div className="xpel-synth-wrap">
            {data.heroImage && (
              <figure className="tk-content-hero">
                <img src={data.heroImage.src} alt={data.heroImage.alt} loading="lazy" decoding="async" />
              </figure>
            )}

            {data.kind === 'retired-film' && (
              <div className="xpel-synth-card" style={{ maxWidth: 760 }}>
                <h2 style={{ margin: '18px 0 8px', fontSize: 22 }}>Current TAKAMASU PPF options</h2>
                <div className="xpel-synth-grid-2">
                  {data.relatedRoutes.map((route) => {
                    const linkMeta = allSitemapPages.find((page) => page.route === route);
                    return (
                      <Link key={route} to={route} className="xpel-synth-subcard">
                        {linkMeta?.shortTitle || 'TAKAMASU PPF option'}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {data.kind === 'manufacturer' && (
              <>
                <div className="tk-manufacturer-facts">
                  <article className="xpel-synth-card">
                    <span className="tk-manufacturer-label">Manufacturing origin</span>
                    <h2>{data.origin}</h2>
                    <p>TAKAMASU PPF is manufactured in {data.origin}.</p>
                  </article>
                  <article className="xpel-synth-card">
                    <span className="tk-manufacturer-label">Markets by region</span>
                    {data.markets.map((market) => (
                      <p key={market.name}><strong>{market.name}</strong> · {market.detail}</p>
                    ))}
                  </article>
                </div>
                <section className="tk-manufacturer-regions" aria-labelledby="tk-manufacturer-regions-title">
                  <div className="tk-manufacturer-regions-heading">
                    <span className="tk-manufacturer-label">ALL FIVE MARKET REGIONS</span>
                    <h2 id="tk-manufacturer-regions-title">Regions and subregions</h2>
                    <p>Select any market region to explore its subregions and countries.</p>
                  </div>
                  <div className="tk-manufacturer-regions-grid">
                    {data.regions.map((region) => (
                      <article key={region.id} className="xpel-synth-card tk-manufacturer-region-card">
                        <span className="tk-manufacturer-label">{region.status}</span>
                        <h3>{region.name}</h3>
                        <ul>
                          {region.subregions.map((subregion) => (
                            <li key={subregion.name}>{subregion.name}</li>
                          ))}
                        </ul>
                        {region.highlighted.length > 0 && (
                          <p className="tk-manufacturer-region-countries">
                            <strong>Listed Asian market countries:</strong> {region.highlighted.join(', ')}
                          </p>
                        )}
                        <Link to={`/global-markets?region=${region.id}`} className="tk-manufacturer-region-link">
                          Browse {region.name} countries →
                        </Link>
                      </article>
                    ))}
                  </div>
                </section>
                <div className="xpel-synth-grid-2 tk-manufacturer-sections">
                  {data.sections.map((section) => (
                    <article key={section.title} className="xpel-synth-card">
                      <h2>{section.title}</h2>
                      <p>{section.body}</p>
                    </article>
                  ))}
                </div>
              </>
            )}

            {data.swatches && (
              <div className="xpel-synth-card" style={{ marginBottom: 28 }}>
                <h2 style={{ margin: '0 0 8px', fontSize: 22 }}>Interactive Color PPF Finishes</h2>
                <p style={{ margin: '0 0 18px', color: '#555' }}>
                  Select a finish below to explore TAKAMASU Color Paint Protection Film:
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
                  {data.swatches.map((s, idx) => (
                    <button
                      key={s.name}
                      type="button"
                      onClick={() => setActiveSwatch(idx)}
                      aria-pressed={activeSwatch === idx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '8px 14px',
                        borderRadius: 999,
                        border: activeSwatch === idx ? '2px solid #111' : '1px solid #d0d0d5',
                        background: activeSwatch === idx ? '#fff0f1' : '#fff',
                        cursor: 'pointer',
                        fontWeight: 600,
                        fontSize: 13
                      }}
                    >
                      <span style={{ width: 18, height: 18, borderRadius: '50%', background: s.hex, display: 'inline-block', border: '1px solid rgba(0,0,0,0.2)' }} />
                      <span>{s.name}</span>
                    </button>
                  ))}
                </div>
                <div
                  className="tk-color-finish-preview"
                >
                  <img src={data.swatches[activeSwatch].image} alt={`${data.swatches[activeSwatch].name} Color PPF finish`} loading="lazy" decoding="async" />
                  <div className="tk-color-finish-copy">
                    <div style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.85 }}>
                      Selected Finish · {data.swatches[activeSwatch].finish}
                    </div>
                    <div style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>
                      {data.swatches[activeSwatch].name}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {data.ppfFeatures && (
              <section className="tk-ppf-features" aria-labelledby="tk-ppf-features-title">
                <div className="tk-section-eyebrow">CONFIRMED PPF FEATURES</div>
                <h2 id="tk-ppf-features-title">How TAKAMASU PPF behaves</h2>
                <div className="xpel-synth-grid-2">
                  {data.ppfFeatures.map((feature) => (
                    <article key={feature.title} className="xpel-synth-card">
                      <h3>{feature.title}</h3>
                      <p>{feature.description}</p>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {data.applicationSections && (
              <section className="tk-ppf-application" aria-label="Product information">
                <div className="xpel-synth-grid-2">
                  {data.applicationSections.map((section) => (
                    <article key={section.title} className="xpel-synth-card">
                      <h3>{section.title}</h3>
                      <p>{section.body}</p>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {data.kind === 'technical' && (
              <>
                <div className="xpel-synth-grid-2">
                  {data.specifications.map(([label, detail]) => (
                    <article key={label} className="xpel-synth-card">
                      <div className="tk-manufacturer-label">Confirmed catalog detail</div>
                      <h2>{label}</h2>
                      <p>{detail}</p>
                    </article>
                  ))}
                </div>
              </>
            )}

            {(data.kind === 'installation' || data.kind === 'care-guide') && (
              <>
                <div className="xpel-synth-grid-2">
                  {(data.steps || data.careItems).map((item, index) => (
                    <article key={item.title} className="xpel-synth-card">
                      <div className="tk-manufacturer-label">Step {String(index + 1).padStart(2, '0')}</div>
                      <h2>{item.title}</h2>
                      <p>{item.body}</p>
                    </article>
                  ))}
                </div>
              </>
            )}

            {data.kind === 'warranty-checker' && <WarrantyPortalSection />}

            {data.kind === 'documents' && (
              <section className="xpel-synth-card">
                <h2>Explore TAKAMASU product information</h2>
                <p>Browse product specifications, installation planning, care guidance, and contact resources for your project.</p>
                <div className="xpel-synth-grid-2" style={{ marginTop: 16 }}>
                  <Link to="/product-specifications" className="xpel-synth-subcard">Product specifications →</Link>
                  <Link to="/installation-instructions" className="xpel-synth-subcard">Installation planning →</Link>
                  <Link to="/product-care" className="xpel-synth-subcard">Product care →</Link>
                  <Link to="/contact-us" className="xpel-synth-subcard">Contact TAKAMASU →</Link>
                </div>
              </section>
            )}

            {data.kind === 'coverage' && (
              <div className="xpel-synth-grid-3">
                {data.coverageCards.map((card) => (
                  <Link key={card.title} to={card.route} className="xpel-synth-card tk-coverage-card">
                    <span className="tk-manufacturer-label">TAKAMASU product range</span>
                    <h2>{card.title}</h2>
                    <p>{card.detail}</p>
                    <span>View details →</span>
                  </Link>
                ))}
              </div>
            )}

            {galleryImages.length > 0 && (
              <div className="xpel-synth-card tk-product-gallery">
                <figure className="tk-product-gallery-main">
                  <img
                    src={galleryImages[selectedImage]?.src || galleryImages[0].src}
                    alt={galleryImages[selectedImage]?.alt || galleryImages[0].alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>{galleryImages[selectedImage]?.alt || galleryImages[0].alt}</figcaption>
                </figure>
                <div className="tk-product-gallery-thumbs" aria-label="TAKAMASU product photos">
                  {galleryImages.map((image, index) => (
                    <button
                      key={image.src}
                      type="button"
                      className={index === selectedImage ? 'active' : ''}
                      aria-label={`Show product photo ${index + 1}`}
                      aria-pressed={index === selectedImage}
                      onClick={() => setSelectedImage(index)}
                    >
                      <img src={image.src} alt="" loading="lazy" decoding="async" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {data.kind === 'product' && data.purchasable && (
              <div className="xpel-synth-card tk-purchase-banner">
                <div>
                  <div className="tk-manufacturer-label">AVAILABLE FOR PURCHASE · JAPAN DELIVERY</div>
                  <h2 style={{ margin: '4px 0 6px', fontSize: 22 }}>{data.purchasable.name}</h2>
                  <div className="tk-purchase-price-row">
                    <span className="tk-purchase-price">{data.purchasable.price}</span>
                    <span className="tk-purchase-ship-note">
                      We currently ship only in Japan (international shipping coming soon).
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="xpel-btn-gold"
                    onClick={() => addItem(data.purchasable)}
                  >
                    Add to Cart
                  </button>
                  <Link to="/checkout" className="xpel-btn-dark-outline">
                    Go to Checkout
                  </Link>
                </div>
              </div>
            )}

            {data.kind === 'product' && data.specs && (
              <div className="xpel-synth-grid-2">
                {data.specs.map(([label, desc]) => (
                  <div key={label} className="xpel-synth-card">
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#c8102e', textTransform: 'uppercase' }}>
                      Specification
                    </div>
                    <h3 style={{ margin: '6px 0 8px', fontSize: 20 }}>{label}</h3>
                    <p style={{ margin: 0, color: '#4a4a55', lineHeight: 1.55 }}>{desc}</p>
                  </div>
                ))}
              </div>
            )}

            {data.kind === 'shop-detail' && data.product && (
              <div className="xpel-synth-card" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 28, alignItems: 'center' }}>
                <div style={{ background: '#f8f8fa', borderRadius: 12, padding: 24, textAlign: 'center' }}>
                  {data.product.image ? (
                    <img src={data.product.image} alt={data.product.name} style={{ maxHeight: 280, maxWidth: '100%', objectFit: 'contain' }} />
                  ) : (
                    <div className="tk-product-image-coming">{data.product.name}</div>
                  )}
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#c8102e', textTransform: 'uppercase' }}>
                    {data.product.category || 'TAKAMASU product'}
                  </div>
                  <h2 style={{ margin: '8px 0', fontSize: 28 }}>{data.product.name}</h2>
                  {!isPpfProductRoute(data.product.route, data.product.category) && data.product.price ? (
                    <>
                      <div className="tk-purchase-price" style={{ marginBottom: 8 }}>{data.product.price}</div>
                      <div className="tk-purchase-ship-box">
                        <strong>Shipping Notice:</strong> We currently ship only in Japan. Shipping to other countries will be available soon.
                      </div>
                      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 14 }}>
                        <button
                          type="button"
                          className="xpel-btn-gold"
                          onClick={() =>
                            addItem({
                              route: data.product.route,
                              name: data.product.name,
                              price: data.product.price,
                              unitPrice: data.product.unitPrice,
                              image: data.product.image
                            })
                          }
                        >
                          Add to Cart
                        </button>
                        <Link to="/checkout" className="xpel-btn-dark-outline">
                          Checkout (Japan)
                        </Link>
                      </div>
                    </>
                  ) : (
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 12 }}>
                      <Link to="/shop" className="xpel-btn-gold">Browse TAKAMASU products</Link>
                      <Link to="/shop/c/care-detailing" className="xpel-btn-dark-outline">
                        Explore care products
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            )}

            {data.kind === 'shop-list' && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
                  <h2 style={{ margin: 0, fontSize: 24 }}>Products ({filteredProducts.length})</h2>
                  <input
                    type="search"
                    placeholder="Filter TAKAMASU shop products..."
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    className="xpel-light-input"
                  />
                </div>
                {filteredProducts.length ? (
                  <div className="xpel-synth-grid-3">
                    {filteredProducts.map((p) => {
                      const isPpf = isPpfProductRoute(p.route, p.category);
                      return (
                        <div key={p.route} className="xpel-synth-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
                          <Link to={p.route} style={{ textDecoration: 'none', color: 'inherit' }}>
                            <div style={{ height: 170, background: '#f7f7f9', borderRadius: 10, display: 'grid', placeItems: 'center', padding: 12, marginBottom: 12 }}>
                              <img
                                src={p.image}
                                alt={p.name}
                                loading="lazy"
                                decoding="async"
                                style={{ maxHeight: 146, maxWidth: '100%', objectFit: 'contain' }}
                              />
                            </div>
                            <h3 style={{ margin: '0 0 6px', fontSize: 16 }}>{p.name}</h3>
                            <div style={{ fontWeight: 700, color: '#111', fontSize: 15 }}>
                              {!isPpf && p.price ? p.price : p.detail || p.category || 'TAKAMASU product'}
                            </div>
                          </Link>
                          {isPpf ? (
                            <Link to={p.route} className="xpel-btn-gold" style={{ width: '100%', textAlign: 'center', boxSizing: 'border-box' }}>
                              View Film Details
                            </Link>
                          ) : (
                            <div style={{ display: 'flex', gap: 8 }}>
                              <button
                                type="button"
                                className="xpel-btn-gold"
                                style={{ flex: 1 }}
                                onClick={() =>
                                  addItem({
                                    route: p.route,
                                    name: p.name,
                                    price: p.price,
                                    unitPrice: p.unitPrice,
                                    image: p.image
                                  })
                                }
                              >
                                Add to Cart
                              </button>
                              <Link to={p.route} className="xpel-btn-dark-outline">
                                Details
                              </Link>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="xpel-synth-card">
                    <h3>{searchFilter.trim() ? 'Explore related collections' : 'Explore the TAKAMASU catalog'}</h3>
                    <p>{searchFilter.trim()
                      ? 'Try another product name or browse the catalog by collection.'
                      : 'Browse vehicle care, installation tools, protection kits, and product information.'}</p>
                    <Link to="/shop" className="xpel-btn-gold">Browse all products →</Link>
                  </div>
                )}
              </>
            )}

            {data.kind === 'installers' && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
                  <h2 style={{ margin: 0, fontSize: 24 }}>Service markets ({filteredMarkets.length})</h2>
                  <input
                    type="search"
                    placeholder="Search markets..."
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    className="xpel-light-input"
                  />
                </div>
                <div className="xpel-synth-grid-3">
                  {filteredMarkets.map((market) => (
                    <article key={market.name} className="xpel-synth-card">
                      <div className="tk-manufacturer-label">Market</div>
                      <h3>{market.name}</h3>
                      <p>{market.detail}</p>
                    </article>
                  ))}
                </div>
              </>
            )}

            {data.kind === 'business' && (
              <div className="xpel-synth-grid-3">
                {data.highlights.map((h) => (
                  <div key={h.head} className="xpel-synth-card">
                    <h3 style={{ margin: '0 0 8px', fontSize: 19 }}>{h.head}</h3>
                    <p style={{ margin: 0, color: '#4a4a55', lineHeight: 1.55 }}>{h.body}</p>
                  </div>
                ))}
              </div>
            )}

            {data.kind === 'dealer-login' && (
              studio ? (
                <section className="xpel-synth-card tk-studio-login-card">
                  <div className="tk-manufacturer-label">SIGNED IN DETAILING STUDIO</div>
                  <h2 style={{ margin: '6px 0 8px', fontSize: 24 }}>{studio.studioName}</h2>
                  <p style={{ margin: '0 0 18px', color: '#4a4a55', lineHeight: 1.6 }}>
                    You are signed in as <strong>{studio.studioName}</strong> ({studio.location}). Open the Warranty Checker to verify TAKAMASU warranty numbers.
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    <Link to="/warranty-information" className="xpel-btn-gold">
                      Open Warranty Checker →
                    </Link>
                    <button type="button" className="xpel-btn-dark-outline" onClick={logoutStudio}>
                      Sign Out
                    </button>
                  </div>
                </section>
              ) : (
                <StudioLoginCard
                  title="Dealer & Detailing Studio Sign-In"
                  subtitle="Sign in with your authorized detailing studio name (or username) and password to open the TAKAMASU Warranty Checker."
                  buttonLabel="Sign In & Open Warranty Checker"
                  onSuccess={() => navigate('/warranty-information')}
                />
              )
            )}

            {data.kind === 'blog-hub' && <BlogHubView route={meta.route} />}

            {data.kind === 'blog-article' && data.article && (
              <BlogArticleView article={data.article} />
            )}

            {data.kind === 'info' && (
              <div className="xpel-synth-card">
                {data.isFormPage ? (
                  meta.route === '/create-account' ? (
                    <div>
                      <h2 style={{ margin: '0 0 12px', fontSize: 22 }}>TAKAMASU Account Support</h2>
                      <p style={{ color: '#4a4a55', lineHeight: 1.65 }}>
                        Contact our team for account questions, product guidance, or help planning an installation.
                      </p>
                      <Link to="/contact-us" className="xpel-btn-gold">Contact TAKAMASU →</Link>
                    </div>
                  ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setFormSubmitted(true);
                    }}
                    style={{ display: 'grid', gap: 14, maxWidth: 520 }}
                  >
                    <h2 style={{ margin: 0, fontSize: 22 }}>{data.title}</h2>
                    {formSubmitted ? (
                      <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="contact-preview-title"
                        aria-describedby="contact-preview-message"
                        style={{
                          position: 'fixed',
                          inset: 0,
                          zIndex: 1000,
                          display: 'grid',
                          placeItems: 'center',
                          padding: 20,
                          background: 'rgba(0, 0, 0, 0.62)'
                        }}
                      >
                        <div style={{ width: '100%', maxWidth: 460, padding: 28, borderRadius: 14, background: '#fff', boxShadow: '0 20px 60px rgba(0, 0, 0, 0.28)' }}>
                          <h2 id="contact-preview-title" style={{ margin: '0 0 12px', fontSize: 24 }}>
                            Thank you for contacting us
                          </h2>
                          <p id="contact-preview-message" style={{ margin: '0 0 20px', color: '#4a4a55', lineHeight: 1.6 }}>
                            Our team will contact you in 3 to 4 days.
                          </p>
                          <button
                            type="button"
                            className="xpel-btn-gold"
                            onClick={() => setFormSubmitted(false)}
                          >
                            Close
                          </button>
                        </div>
                      </div>
                    ) : null}
                    <label className="tk-form-field">
                      Full Name
                      <input required autoComplete="name" name="name" type="text" placeholder="Full Name" className="xpel-light-input" style={{ width: '100%' }} />
                    </label>
                    <label className="tk-form-field">
                      Email Address
                      <input required autoComplete="email" name="email" type="email" placeholder="Email Address" className="xpel-light-input" style={{ width: '100%' }} />
                    </label>
                    <label className="tk-form-field">
                      How can TAKAMASU help you?
                      <textarea rows={4} name="message" placeholder="How can TAKAMASU help you?" className="xpel-light-input" style={{ width: '100%' }} />
                    </label>
                    <button type="submit" className="xpel-btn-gold" style={{ width: 'fit-content' }}>
                      Send Message
                    </button>
                  </form>
                  )
                ) : (
                  <div>
                    <h2 style={{ margin: '0 0 12px', fontSize: 22 }}>{data.title} Overview</h2>
                    <p style={{ margin: '0 0 14px', color: '#4a4a55', lineHeight: 1.65 }}>
                      TAKAMASU offers paint protection film and related vehicle care products.
                    </p>
                    <div className="xpel-synth-grid-2" style={{ marginTop: 16 }}>
                      <Link to="/products/takamasu-7-5-mil" className="xpel-synth-subcard">TAKAMASU 7.5 mil Clear PPF →</Link>
                      <Link to="/products/takamasu-8-5-mil" className="xpel-synth-subcard">TAKAMASU 8.5 mil Clear PPF →</Link>
                      <Link to="/products/color-paint-protection-film" className="xpel-synth-subcard">TAKAMASU Color PPF →</Link>
                      <Link to="/products/automotive-window-tint" className="xpel-synth-subcard">Automotive Window Tint →</Link>
                      <Link to="/product-care" className="xpel-synth-subcard">TAKAMASU Product Care Guide →</Link>
                    </div>
                  </div>
                )}
              </div>
            )}

            {data.contentSections?.length > 0 && (
              <section className="tk-customer-details" aria-labelledby="tk-customer-details-title">
                <div className="tk-section-eyebrow">TAKAMASU INFORMATION</div>
                <h2 id="tk-customer-details-title">Explore the details</h2>
                <div className="xpel-synth-grid-3">
                  {data.contentSections.map((section) => (
                    <article key={section.title} className="xpel-synth-card">
                      <h3>{section.title}</h3>
                      <p>{section.body}</p>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {data.faqs && data.faqs.length > 0 && (
              <div style={{ marginTop: 28 }}>
                <h2 style={{ fontSize: 22, marginBottom: 14 }}>Frequently Asked Questions</h2>
                {data.faqs.map((f, idx) => (
                  <div key={f.q} className="xpel-synth-card" style={{ marginBottom: 10, padding: 16 }}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                      style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', fontWeight: 700, fontSize: 16, cursor: 'pointer', display: 'flex', justifyContent: 'space-between' }}
                    >
                      <span>{f.q}</span>
                      <span>{openFaq === idx ? '−' : '+'}</span>
                    </button>
                    {openFaq === idx && (
                      <p style={{ margin: '10px 0 0', color: '#4a4a55', lineHeight: 1.55 }}>{f.a}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {data.relatedRoutes && (
              <section className="tk-related-pages" aria-labelledby="tk-related-pages-title">
                <div className="tk-related-pages-heading">
                  <span className="tk-manufacturer-label">KEEP EXPLORING</span>
                  <h2 id="tk-related-pages-title">Related TAKAMASU pages</h2>
                </div>
                <div className="tk-related-pages-grid">
                  {data.relatedRoutes.map((route) => {
                    const relatedPage = allSitemapPages.find((page) => page.route === route);
                    const label = relatedPage?.shortTitle || relatedPage?.title || 'Explore TAKAMASU';
                    return (
                      <Link
                        key={route}
                        to={route}
                        className="tk-related-page-card"
                        aria-label={`Open ${label}`}
                      >
                        <span className="tk-related-page-category">{relatedPage?.category || 'TAKAMASU'}</span>
                        <span className="tk-related-page-title">{label}</span>
                        <span className="tk-related-page-action">
                          Explore page <span aria-hidden="true">→</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        </section>

        {data.showLineup && <TakamasuLineupSection />}
      </main>

      <SiteFooter />
    </div>
  );
}
