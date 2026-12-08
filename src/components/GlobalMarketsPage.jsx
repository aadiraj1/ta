import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GLOBAL_MARKETS } from '../data/globalMarkets';
import { MARKET_REGIONS_LABEL } from '../data/takamasuCatalog';
import { updatePageMetadata } from '../pageMetadata';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import '../styles/global-markets.css';

const MAP_REGION_CLASS = {
  americas: 'tk-map-americas',
  europe: 'tk-map-europe',
  asia: 'tk-map-asia',
  oceania: 'tk-map-oceania',
  antarctica: 'tk-map-antarctica'
};

export default function GlobalMarketsPage({ searchOpen, setSearchOpen }) {
  const [activeId, setActiveId] = useState(() => {
    const regionId = new URLSearchParams(window.location.search).get('region');
    return GLOBAL_MARKETS.some((region) => region.id === regionId) ? regionId : 'europe';
  });
  const [query, setQuery] = useState('');

  useEffect(() => {
    updatePageMetadata({
      title: 'Global Markets | TAKAMASU PPF',
      description: 'Explore TAKAMASU PPF market regions and countries across Asia, Europe, the Americas, Oceania and Antarctica.'
    });
  }, []);

  const activeRegion = useMemo(
    () => GLOBAL_MARKETS.find((region) => region.id === activeId) || GLOBAL_MARKETS[0],
    [activeId]
  );

  const filteredSubregions = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return activeRegion.subregions;
    return activeRegion.subregions
      .map((subregion) => ({
        ...subregion,
        countries: subregion.countries.filter((country) =>
          country.toLowerCase().includes(normalized) ||
          subregion.name.toLowerCase().includes(normalized)
        )
      }))
      .filter((subregion) => subregion.countries.length > 0);
  }, [activeRegion, query]);

  const selectRegion = (regionId) => {
    setActiveId(regionId);
    setQuery('');
  };

  return (
    <div className="xpel-page-shell global-markets-page">
      <SiteHeader overlay={false} searchOpen={searchOpen} setSearchOpen={setSearchOpen} />

      <main id="main" className="tk-market-main">
        <section className="tk-market-hero">
          <div className="tk-market-heading">
            <span className="tk-market-kicker">TAKAMASU GLOBAL NETWORK</span>
            <h1>Explore markets by region.</h1>
            <p>Select a region on the globe to open its subregions and countries.</p>
          </div>

          <div className="tk-world-map" aria-label="Interactive TAKAMASU world market map">
            <div className="tk-world-map-glow" aria-hidden="true" />
            <svg viewBox="0 0 900 430" role="img" aria-label="World map">
              <g className="tk-map-grid" aria-hidden="true">
                <path d="M60 215H840" />
                <path d="M450 28V402" />
                <ellipse cx="450" cy="215" rx="390" ry="184" />
              </g>

              <g
                className={`${MAP_REGION_CLASS.americas} tk-map-region ${activeId === 'americas' ? 'active' : ''}`}
                role="button"
                tabIndex="0"
                aria-label="Americas"
                onClick={() => selectRegion('americas')}
                onKeyDown={(event) => event.key === 'Enter' && selectRegion('americas')}
              >
                <path d="M152 82l42-30 84 12 44 35-20 38-48 14-21 56-37 14-30-47-32-39z" />
                <path d="M305 207l36 20 20 49-20 77-30 25-24-64 10-53z" />
              </g>

              <g
                className={`${MAP_REGION_CLASS.europe} tk-map-region ${activeId === 'europe' ? 'active' : ''}`}
                role="button"
                tabIndex="0"
                aria-label="Europe"
                onClick={() => selectRegion('europe')}
                onKeyDown={(event) => event.key === 'Enter' && selectRegion('europe')}
              >
                <path d="M405 99l55-36 53 18 39 31-27 32-63-10-33 29-43-20z" />
              </g>

              <g
                className={`${MAP_REGION_CLASS.africa} tk-map-region tk-map-africa-note`}
                aria-hidden="true"
              >
                <path d="M420 168l67 13 42 55-31 82-49 54-38-80-30-75z" />
              </g>

              <g
                className={`${MAP_REGION_CLASS.asia} tk-map-region ${activeId === 'asia' ? 'active' : ''}`}
                role="button"
                tabIndex="0"
                aria-label="Asia"
                onClick={() => selectRegion('asia')}
                onKeyDown={(event) => event.key === 'Enter' && selectRegion('asia')}
              >
                <path d="M520 85l78-25 91 28 55 51-28 55-53 28-52-23-44 24-66-31-49-54z" />
                <path d="M663 221l31 21 17 39-18 29-35-13-14-44z" />
              </g>

              <g
                className={`${MAP_REGION_CLASS.oceania} tk-map-region ${activeId === 'oceania' ? 'active' : ''}`}
                role="button"
                tabIndex="0"
                aria-label="Oceania"
                onClick={() => selectRegion('oceania')}
                onKeyDown={(event) => event.key === 'Enter' && selectRegion('oceania')}
              >
                <path d="M706 287l48 7 39 35-25 38-58-8-28-36z" />
              </g>

              <g
                className={`${MAP_REGION_CLASS.antarctica} tk-map-region ${activeId === 'antarctica' ? 'active' : ''}`}
                role="button"
                tabIndex="0"
                aria-label="Antarctica"
                onClick={() => selectRegion('antarctica')}
                onKeyDown={(event) => event.key === 'Enter' && selectRegion('antarctica')}
              >
                <path d="M205 394l490 0-20 22H225z" />
              </g>

              {GLOBAL_MARKETS.map((region) => (
                <g
                  key={region.id}
                  className={`tk-map-label ${activeId === region.id ? 'active' : ''}`}
                  onClick={() => selectRegion(region.id)}
                >
                  <rect
                    x={region.id === 'americas' ? 165 : region.id === 'europe' ? 414 : region.id === 'asia' ? 610 : region.id === 'oceania' ? 704 : 400}
                    y={region.id === 'antarctica' ? 372 : region.id === 'oceania' ? 338 : 128}
                    width={region.id === 'antarctica' ? 100 : 112}
                    height="29"
                    rx="14"
                  />
                  <text
                    x={region.id === 'americas' ? 221 : region.id === 'europe' ? 470 : region.id === 'asia' ? 666 : region.id === 'oceania' ? 760 : 450}
                    y={region.id === 'antarctica' ? 391 : region.id === 'oceania' ? 357 : 147}
                  >
                    {region.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="tk-market-region-tabs" role="tablist" aria-label="Global market regions">
            {GLOBAL_MARKETS.map((region) => (
              <button
                key={region.id}
                type="button"
                role="tab"
                aria-selected={activeId === region.id}
                className={activeId === region.id ? 'active' : ''}
                onClick={() => selectRegion(region.id)}
              >
                <span>{region.name}</span>
                <small>{region.status}</small>
              </button>
            ))}
          </div>
        </section>

        <section className="tk-market-detail" aria-live="polite">
          <div className="tk-market-detail-heading">
            <div>
              <span className="tk-market-kicker">{activeRegion.status}</span>
              <h2>{activeRegion.name}</h2>
              <p>{activeRegion.summary}</p>
            </div>
            <label className="tk-market-search">
              <span>Search country or subregion</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={`Search ${activeRegion.name}`}
              />
            </label>
          </div>

          <div className="tk-market-subregion-grid">
            {filteredSubregions.map((subregion) => (
              <article key={subregion.name} className="tk-market-subregion-card">
                <div className="tk-market-card-top">
                  <h3>{subregion.name}</h3>
                  <span>{subregion.countries.length} countries</span>
                </div>
                <div className="tk-market-country-grid">
                  {subregion.countries.map((country) => {
                    const highlighted = activeRegion.highlighted?.includes(country);
                    const europe = activeRegion.id === 'europe';
                    const confirmed = highlighted || europe;
                    return (
                      <span
                        key={country}
                        className={`tk-market-country ${confirmed ? 'confirmed' : ''}`}
                        title="Explore this country in the TAKAMASU market map"
                      >
                        {confirmed && <i aria-hidden="true" />}
                        {country}
                      </span>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>

          {filteredSubregions.length === 0 && (
            <div className="tk-market-empty">Explore another region or try a different search.</div>
          )}

          <div className="tk-market-status">
            <div>
              <span>Markets by region</span>
              <strong>{MARKET_REGIONS_LABEL}</strong>
            </div>
            <p>
              Explore subregions and countries across all five market regions, then browse TAKAMASU product information for your project.
            </p>
            <Link to="/product-specifications">View PPF specifications →</Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
