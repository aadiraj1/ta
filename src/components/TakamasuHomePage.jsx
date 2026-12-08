import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  COLOR_PPF,
  FILM_VARIANTS,
  MARKET_REGIONS_LABEL,
  PPF_COVERAGE_PACKAGES,
  PPF_LAYER_STACK
} from '../data/takamasuCatalog';
import { updatePageMetadata } from '../pageMetadata';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';
import TakamasuLineupSection from './TakamasuLineupSection';
import '../styles/takamasu-home.css';

const BOX_VIEWS = [
  { src: '/assets/takamasu/box.jpg', label: 'Front and side' },
  { src: '/assets/takamasu/box1.jpg', label: 'Top and long side' },
  { src: '/assets/takamasu/box2.jpg', label: 'Horizontal' },
  { src: '/assets/takamasu/box3.jpg', label: 'Alternate angle' }
];
const HOME_HERO_IMAGE = '/assets/takamasu/takamasu-home-hero-ppf-vehicle.jpg';

const SPECIALTY_FILMS = [
  {
    title: 'Windshield Protection Film',
    detail: 'Optical stone-chip barrier engineered for ADAS sensors and acoustic glass.',
    to: '/products/windshield-protection-film'
  },
  {
    title: 'Headlight Protection Film',
    detail: 'Defends polycarbonate LED and laser headlight lenses against pitting and UV haze.',
    to: '/products/headlight-protection-film'
  },
  {
    title: 'Interior Protection Film',
    detail: 'Precision shield for piano-black center consoles, carbon trim, and touchscreens.',
    to: '/products/interior-protection-film'
  },
  {
    title: 'ARMOR Heavy-Duty Film',
    detail: 'Rugged abrasion barrier for overland fenders, commercial fleets, and rockers.',
    to: '/products/armor'
  }
];

export default function TakamasuHomePage({ searchOpen, setSearchOpen }) {
  const [activeBox, setActiveBox] = useState(-1);
  const activeHeroImage = activeBox < 0 ? HOME_HERO_IMAGE : BOX_VIEWS[activeBox].src;
  const activeHeroLabel = activeBox < 0 ? 'TAKAMASU PPF on vehicle' : `Package · ${BOX_VIEWS[activeBox].label}`;

  useEffect(() => {
    updatePageMetadata({
      title: 'TAKAMASU PPF | Japanese Paint Protection Film (7.5 mil, 8.5 mil & Color PPF)',
      description: 'Explore TAKAMASU paint protection film manufactured in Japan: 7.5 mil (6-year warranty), 8.5 mil (8-year warranty), Color PPF (5-year warranty), 4-layer TPU engineering, and authorized studio verification.'
    });
  }, []);

  return (
    <div className="xpel-page-shell takamasu-home">
      <SiteHeader overlay={false} searchOpen={searchOpen} setSearchOpen={setSearchOpen} />

      <main id="main">
        <section className="tk-home-hero">
          <div className="tk-home-hero-copy">
            <span className="tk-home-kicker">MANUFACTURED IN JAPAN · ALIPHATIC TPU PAINT PROTECTION FILM</span>
            <h1>Japanese-engineered paint protection film, built for real roads.</h1>
            <p>
              TAKAMASU pairs cleanroom Japanese polyurethane extrusion with hydrophobic water beading and heat-activated self-healing. Choose <strong>7.5 mil Clear Gloss (6-year warranty)</strong>, <strong>8.5 mil Clear Gloss (8-year warranty)</strong>, or <strong>Color PPF (5-year warranty)</strong> across 8 finishes.
            </p>
            <div className="tk-home-actions">
              <a className="tk-home-button tk-home-button-primary" href="#film-options">Compare PPF lineup</a>
              <Link className="tk-home-button tk-home-button-secondary" to={COLOR_PPF.route}>Explore Color PPF</Link>
              <Link className="tk-home-button tk-home-button-secondary" to="/warranty-information">Studio Warranty Check</Link>
            </div>
            <div className="tk-home-hero-facts" aria-label="TAKAMASU film options">
              {FILM_VARIANTS.map((variant) => (
                <span key={variant.id}>
                  {variant.thickness} Clear <small>{variant.warrantyDuration} Warranty · {variant.finish}</small>
                </span>
              ))}
              <span>Color PPF <small>{COLOR_PPF.warrantyDuration} Warranty · 8 Finishes</small></span>
            </div>
          </div>

          <div className="tk-home-hero-visual">
            <div className="tk-home-hero-photo">
              <img className={activeBox < 0 ? 'tk-home-vehicle-hero' : ''} src={activeHeroImage} alt={activeBox < 0 ? 'Vehicle protected with TAKAMASU paint protection film' : `TAKAMASU PPF package, ${BOX_VIEWS[activeBox].label.toLowerCase()} view`} />
              <span className="tk-home-photo-label">{activeHeroLabel}</span>
            </div>
            <div className="tk-home-box-thumbnails" aria-label="Choose a TAKAMASU product photo">
              <button
                type="button"
                className={activeBox < 0 ? 'active' : ''}
                onClick={() => setActiveBox(-1)}
                aria-label="Show vehicle protected with TAKAMASU PPF"
                aria-pressed={activeBox < 0}
              >
                <img src={HOME_HERO_IMAGE} alt="" />
              </button>
              {BOX_VIEWS.map((view, index) => (
                <button
                  key={view.src}
                  type="button"
                  className={index === activeBox ? 'active' : ''}
                  onClick={() => setActiveBox(index)}
                  aria-label={`Show package photo, ${view.label.toLowerCase()}`}
                  aria-pressed={index === activeBox}
                >
                  <img src={view.src} alt="" />
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="tk-home-option-bar" aria-label="TAKAMASU product choices">
          <span><strong>7.5 mil</strong> 6-Yr Warranty</span>
          <span><strong>8.5 mil</strong> 8-Yr Warranty</span>
          <span><strong>08</strong> Color PPF (5-Yr)</span>
          <span>Manufactured in Japan</span>
          <span>5 Global Market Regions</span>
        </div>

        <div id="film-options">
          <TakamasuLineupSection />
        </div>

        <section className="tk-home-features tk-home-section">
          <div className="tk-home-section-heading">
            <span className="tk-home-kicker">MULTI-LAYER PPF ENGINEERING</span>
            <h2>Surface science and 4-layer Japanese TPU construction.</h2>
            <p>
              Every TAKAMASU film roll combines elastomeric swirl recovery, water-repellent chemistry, and cleanroom aliphatic urethane casting for lasting optical clarity.
            </p>
          </div>
          <div className="tk-home-feature-grid">
            <article>
              <span className="tk-home-feature-index">01 · TOP-COAT CHEMISTRY</span>
              <img className="tk-home-feature-image" src="/assets/takamasu/takamasu-hydrophobic-water-beading.jpg" alt="Water beading on TAKAMASU paint protection film" loading="lazy" decoding="async" />
              <h3>Hydrophobic water beading</h3>
              <p>High-contact-angle top-coat forces rain, mud, and road grime to bead and roll cleanly off protected panels, reducing wash friction and staining.</p>
            </article>
            <article>
              <span className="tk-home-feature-index">02 · ELASTOMERIC RECOVERY</span>
              <img className="tk-home-feature-image" src="/assets/takamasu/takamasu-self-healing-surface.jpg" alt="Close-up illustrating the TAKAMASU film surface" loading="lazy" decoding="async" />
              <h3>Heat-activated self-healing</h3>
              <p>Cross-linked top-coat polymers relax under sunlight, warm water, or gentle bay heat to erase light wash swirls and fine surface marks.</p>
            </article>
            <article>
              <span className="tk-home-feature-index">03 · JAPANESE ORIGIN</span>
              <img className="tk-home-feature-image" src="/assets/takamasu/takamasu-japan-manufacturing-hero.jpg" alt="TAKAMASU PPF manufacturing in Japan" loading="lazy" decoding="async" />
              <h3>Cleanroom TPU in Japan</h3>
              <p>Extruded in Japan with lot-tracked warranty serialization for authorized detailing studios across {MARKET_REGIONS_LABEL}.</p>
            </article>
          </div>

          <div className="tk-home-stack-grid" aria-label="4-layer PPF film architecture">
            {PPF_LAYER_STACK.map((item) => (
              <article key={item.layer} className="tk-home-stack-card">
                <span className="tk-home-feature-index">{item.layer}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="tk-home-compare tk-home-section">
          <div className="tk-home-section-heading">
            <span className="tk-home-kicker">PPF SPECIFICATION MATRIX</span>
            <h2>Compare all three TAKAMASU PPF series</h2>
            <p>Side-by-side comparison of film thickness, finish, manufacturer warranty duration, and ideal vehicle applications.</p>
          </div>
          <div className="tk-home-compare-table-wrap">
            <table className="tk-home-compare-table">
              <thead>
                <tr>
                  <th scope="col">Specification</th>
                  <th scope="col">TAKAMASU 7.5 mil</th>
                  <th scope="col">TAKAMASU 8.5 mil</th>
                  <th scope="col">TAKAMASU Color PPF</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Film Type</th>
                  <td>Clear Paint Protection Film</td>
                  <td>Heavy-Duty Clear PPF</td>
                  <td>Pigmented Urethane Color PPF</td>
                </tr>
                <tr>
                  <th scope="row">Gauge / Series</th>
                  <td>7.5 mil (Series TKM-75)</td>
                  <td>8.5 mil (Series TKM-85)</td>
                  <td>Color &amp; Finish Series (Series TKM-CP)</td>
                </tr>
                <tr>
                  <th scope="row">Finish Options</th>
                  <td>High-Clarity Clear Gloss</td>
                  <td>High-Clarity Clear Gloss</td>
                  <td>8 Finishes (Gloss, Pearl &amp; Stealth Satin)</td>
                </tr>
                <tr>
                  <th scope="row">Manufacturer Warranty</th>
                  <td><strong>6 Years</strong></td>
                  <td><strong>8 Years</strong></td>
                  <td><strong>5 Years</strong></td>
                </tr>
                <tr>
                  <th scope="row">Hydrophobic &amp; Self-Healing</th>
                  <td>Yes — water beading &amp; heat recovery</td>
                  <td>Yes — water beading &amp; heat recovery</td>
                  <td>Yes — water beading &amp; heat recovery</td>
                </tr>
                <tr>
                  <th scope="row">Best Applications</th>
                  <td>Complex front bumpers, mirrors, full-body daily wraps</td>
                  <td>Highway hoods, track front packs, SUVs, gravel rockers</td>
                  <td>Full color transformation with OEM-paint shield</td>
                </tr>
                <tr>
                  <th scope="row">Manufacturing Origin</th>
                  <td>Japan</td>
                  <td>Japan</td>
                  <td>Japan</td>
                </tr>
                <tr>
                  <th scope="row">Full Details</th>
                  <td><Link to={FILM_VARIANTS[0].route}>View 7.5 mil →</Link></td>
                  <td><Link to={FILM_VARIANTS[1].route}>View 8.5 mil →</Link></td>
                  <td><Link to={COLOR_PPF.route}>View Color PPF →</Link></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="tk-home-note">
            Warranty coverage applies when installed by an active TAKAMASU authorized detailing studio and verified in the{' '}
            <Link to="/warranty-information">Warranty Verification Portal</Link>.
          </p>
        </section>

        <section className="tk-home-coverage-zones tk-home-section">
          <div className="tk-home-section-heading">
            <span className="tk-home-kicker">COVERAGE PLANNING &amp; SPECIALTY FILMS</span>
            <h2>From partial front packs to full-body &amp; specialty defense</h2>
            <p>Match your driving conditions with studio coverage packages and dedicated glass, lens, interior, and heavy-duty films.</p>
          </div>
          <div className="tk-home-package-cards">
            {PPF_COVERAGE_PACKAGES.map((pkg) => (
              <article key={pkg.title} className="tk-home-package-card">
                <span className="tk-home-feature-index">{pkg.recommended}</span>
                <h3>{pkg.title}</h3>
                <p className="tk-home-package-panels"><strong>Panels:</strong> {pkg.panels}</p>
                <p>{pkg.detail}</p>
              </article>
            ))}
          </div>

          <div className="tk-home-specialty-grid">
            {SPECIALTY_FILMS.map((film) => (
              <Link key={film.to} to={film.to} className="tk-home-specialty-card">
                <h3>{film.title}</h3>
                <p>{film.detail}</p>
                <span>Explore film details →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="tk-home-packaging tk-home-section">
          <div className="tk-home-section-heading">
            <span className="tk-home-kicker">THE TAKAMASU PACKAGE</span>
            <h2>Official studio packaging from every angle</h2>
            <p>Batch-serialized Japanese film boxes delivered to authorized TAKAMASU detailing studios worldwide.</p>
          </div>
          <div className="tk-home-package-grid">
            {BOX_VIEWS.map((view) => (
              <figure key={view.src}>
                <img src={view.src} alt={`TAKAMASU PPF box, ${view.label.toLowerCase()}`} loading="lazy" decoding="async" />
                <figcaption>{view.label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="tk-home-steps tk-home-section">
          <div className="tk-home-section-heading">
            <span className="tk-home-kicker">AUTHORIZED STUDIO WORKFLOW</span>
            <h2>Choose. Install with DAP. Verify Warranty.</h2>
            <p>Every authorized installation follows surface decontamination, precision DAP plotting, bay curing, and warranty verification.</p>
          </div>
          <div className="tk-home-step-grid">
            <article>
              <span>01 · SELECT FILM</span>
              <h3>Compare 7.5 mil, 8.5 mil &amp; Color PPF</h3>
              <p>Match 6-year 7.5 mil, 8-year 8.5 mil, or 5-year Color PPF to your panels, road speed, and finish goals.</p>
            </article>
            <article>
              <span>02 · DAP &amp; STUDIO PREP</span>
              <h3>Precision pattern installation</h3>
              <p>Authorized studios use TAKAMASU DAP templates and clean-bay prep to wrap edges cleanly without blade marks on OEM paint.</p>
            </article>
            <article>
              <span>03 · VERIFY COVERAGE</span>
              <h3>Confirm manufacturer warranty</h3>
              <p>Authorized studios sign in to the TAKAMASU Warranty Portal to verify issued warranty numbers (TKM-75, TKM-85, TKM-CP).</p>
            </article>
          </div>
        </section>

        <section className="tk-home-comments" aria-labelledby="tk-home-comments-title">
          <div className="tk-home-comments-copy">
            <span className="tk-home-kicker">AUTHORIZED PRODUCT &amp; STUDIO SUPPORT</span>
            <h2 id="tk-home-comments-title">Explore technical guides, specs, and studio warranty lookup.</h2>
            <p>Read deep technical comparisons in our journal, verify a studio warranty number, or review care and installation planning.</p>
            <div className="tk-home-feedback-actions">
              <Link to="/warranty-information" className="tk-home-feedback-link">Warranty Verification Portal →</Link>
              <Link to="/blog" className="tk-home-feedback-link">Read Technical PPF Journal →</Link>
              <Link to="/product-specifications" className="tk-home-feedback-link">Review PPF Specifications →</Link>
              <Link to="/product-care" className="tk-home-feedback-link">PPF Care Guide →</Link>
            </div>
          </div>
          <div className="tk-home-feedback-status">
            <span className="tk-home-feature-index">TAKAMASU WARRANTY COVERAGE</span>
            <strong>6 Years · 8 Years · 5 Years</strong>
            <span>7.5 mil Clear (6 Yr) · 8.5 mil Clear (8 Yr) · Color PPF (5 Yr) · Verified by Authorized Studios</span>
          </div>
        </section>

        <section className="tk-home-final-cta">
          <span className="tk-home-kicker">YOUR TAKAMASU PPF STARTS HERE</span>
          <h2>Ready to explore TAKAMASU paint protection film?</h2>
          <p>Review clear film specifications, preview all 8 Color PPF finishes, or browse our technical guides.</p>
          <div className="tk-home-actions">
            <Link className="tk-home-button tk-home-button-primary" to={FILM_VARIANTS[0].route}>View 7.5 mil (6-Yr)</Link>
            <Link className="tk-home-button tk-home-button-primary" to={FILM_VARIANTS[1].route}>View 8.5 mil (8-Yr)</Link>
            <Link className="tk-home-button tk-home-button-secondary" to={COLOR_PPF.route}>View Color PPF (5-Yr)</Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
