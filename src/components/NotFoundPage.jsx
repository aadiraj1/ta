import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { updatePageMetadata } from '../pageMetadata';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';

export default function NotFoundPage({ searchOpen, setSearchOpen }) {
  useEffect(() => {
    updatePageMetadata({
      title: 'Page not found | TAKAMASU',
      description: 'The page you requested could not be found. Browse TAKAMASU film options or return to the homepage.'
    });
  }, []);

  return (
    <div className="xpel-page-shell">
      <SiteHeader overlay={false} searchOpen={searchOpen} setSearchOpen={setSearchOpen} />
      <main id="main" className="tk-not-found">
        <span className="tk-home-kicker">404 · PAGE NOT FOUND</span>
        <h1>We couldn't find that page.</h1>
        <p>Try the TAKAMASU homepage or browse the clear-film options.</p>
        <div className="tk-home-actions">
          <Link className="tk-home-button tk-home-button-primary" to="/">Go to homepage</Link>
          <Link className="tk-home-button tk-home-button-secondary" to="/products/category/automotive-protection-film">Explore TAKAMASU PPF</Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
