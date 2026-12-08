import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { COLOR_PPF, FILM_VARIANTS } from '../data/takamasuCatalog';

export default function TakamasuLineupSection() {
  const [swatchIdx, setSwatchIdx] = useState(2);
  const activeSwatch = COLOR_PPF.swatches[swatchIdx] || COLOR_PPF.swatches[0];

  return (
    <section className="takamasu-showcase" aria-label="Takamasu paint protection film">
      <div className="takamasu-wrap">
        <header className="takamasu-header">
          <div className="takamasu-eyebrow">TAKAMASU PAINT PROTECTION FILM LINEUP</div>
          <h2>Two clear-film gauges. Eight Color PPF finishes.</h2>
          <p>
            Manufactured in Japan for authorized detailing studios: choose 7.5 mil (6-year warranty), 8.5 mil (8-year warranty), or Color PPF (5-year warranty).
          </p>
        </header>

        <div className="takamasu-film-grid">
          {FILM_VARIANTS.map((variant) => (
            <Link key={variant.id} to={variant.route} className="takamasu-film-card">
              <div className="takamasu-image-frame">
                <img
                  className="takamasu-box-photo"
                  src={variant.image}
                  alt={`${variant.name}, ${variant.finish}`}
                  loading="lazy"
                  decoding="async"
                />
                <span className="takamasu-warranty-pill">{variant.warrantyDuration} Warranty</span>
              </div>
              <div className="takamasu-card-copy">
                <div className="takamasu-card-meta-row">
                  <span className="takamasu-thickness">{variant.thickness} · {variant.finish}</span>
                  <span className="takamasu-series-code">Series {variant.seriesCode}</span>
                </div>
                <h3>{variant.name}</h3>
                <p>{variant.summary}</p>
                <ul className="takamasu-card-highlights">
                  {variant.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <span className="takamasu-card-link">Explore full specifications →</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="takamasu-color-studio">
          <div className="takamasu-color-copy">
            <div className="takamasu-eyebrow">COLOR PPF · {COLOR_PPF.warrantyDuration.toUpperCase()} WARRANTY · SERIES {COLOR_PPF.seriesCode}</div>
            <h3>{COLOR_PPF.title}</h3>
            <p>{COLOR_PPF.summary}</p>
            <div className="takamasu-swatches">
              {COLOR_PPF.swatches.map((swatch, idx) => (
                <button
                  key={swatch.name}
                  type="button"
                  className={`takamasu-swatch ${idx === swatchIdx ? 'selected' : ''}`}
                  onClick={() => setSwatchIdx(idx)}
                  aria-pressed={idx === swatchIdx}
                >
                  <span style={{ backgroundColor: swatch.hex }} />
                  {swatch.name}
                </button>
              ))}
            </div>
          </div>
          <div
            className="takamasu-color-preview"
            style={{ backgroundImage: `linear-gradient(0deg, rgba(10, 10, 13, .88), rgba(10, 10, 13, .12) 80%), url("${activeSwatch.image}")` }}
          >
            <span>{activeSwatch.finish} · {COLOR_PPF.warrantyDuration} Warranty</span>
            <strong>{activeSwatch.name}</strong>
            <Link to={COLOR_PPF.route} className="xpel-btn-gold">Explore Color PPF</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
