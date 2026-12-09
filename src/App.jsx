import React, { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SITE_PAGES as allSitemapPages } from './data/sitePages';
import ClonedPageView from './components/ClonedPageView';
import SitemapPageView from './components/SitemapPageView';
import CartDrawer from './components/CartDrawer';
import NotFoundPage from './components/NotFoundPage';
import TakamasuHomePage from './components/TakamasuHomePage';
import GlobalMarketsPage from './components/GlobalMarketsPage';
import CheckoutPage from './components/CheckoutPage';
import WarrantyScanPage from './components/WarrantyScanPage';
import WarrantyCheckPage from './components/WarrantyCheckPage';
import InstallerWarrantyPage from './components/InstallerWarrantyPage';
import { CartProvider } from './context/CartContext';
import { StudioAuthProvider } from './context/StudioAuthContext';
import { getShopRedirectRoute, isRetiredFilmRoute } from './data/takamasuCatalog';

function usesTakamasuPageBuilder(route) {
  return [
    '/products',
    '/shop',
    '/coverage',
    '/coverage/',
    '/installers',
    '/installers/',
    '/installer-locator',
    '/global-markets',
    '/for-business',
    '/company',
    '/innovation',
    '/product-care',
    '/product-specifications',
    '/installation-instructions',
    '/safety-data-sheets',
    '/warranty-information',
    '/contact-us',
    '/login',
    '/create-account',
    '/dap',
    '/dealer-conference',
    '/training-certifications'
  ].some((prefix) => route === prefix || route.startsWith(prefix));
}

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <StudioAuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route
              path="/global-markets"
              element={<GlobalMarketsPage searchOpen={searchOpen} setSearchOpen={setSearchOpen} />}
            />
            <Route
              path="/checkout"
              element={<CheckoutPage searchOpen={searchOpen} setSearchOpen={setSearchOpen} />}
            />
            <Route
              path="/warranty/scan"
              element={<WarrantyScanPage searchOpen={searchOpen} setSearchOpen={setSearchOpen} />}
            />
            <Route
              path="/warranty/check"
              element={<WarrantyCheckPage searchOpen={searchOpen} setSearchOpen={setSearchOpen} />}
            />
            <Route
              path="/installer/register-warranty"
              element={<InstallerWarrantyPage searchOpen={searchOpen} setSearchOpen={setSearchOpen} />}
            />
            {allSitemapPages.filter((page) => page.route !== '/global-markets' && page.route !== '/all-pages').map((page) => {
              const shopRedirect = getShopRedirectRoute(page.route);
              return (
              <Route
                key={page.route}
                path={page.route}
                element={
                  page.route === '/' ? (
                    <TakamasuHomePage searchOpen={searchOpen} setSearchOpen={setSearchOpen} />
                  ) : isRetiredFilmRoute(page.route) ? (
                    <Navigate to="/products/category/automotive-protection-film" replace />
                  ) : shopRedirect ? (
                    <Navigate to={shopRedirect} replace />
                  ) : usesTakamasuPageBuilder(page.route) ? (
                    <SitemapPageView meta={page} searchOpen={searchOpen} setSearchOpen={setSearchOpen} />
                  ) : page.isCloned ? (
                    <ClonedPageView route={page.route} searchOpen={searchOpen} setSearchOpen={setSearchOpen} />
                  ) : (
                    <SitemapPageView meta={page} searchOpen={searchOpen} setSearchOpen={setSearchOpen} />
                  )
                }
              />
            );
            })}
            <Route path="/all-pages" element={<Navigate to="/" replace />} />
            <Route path="/index.html" element={<Navigate to="/" replace />} />
            <Route
              path="*"
              element={<NotFoundPage searchOpen={searchOpen} setSearchOpen={setSearchOpen} />}
            />
          </Routes>
          <CartDrawer />
        </BrowserRouter>
      </CartProvider>
    </StudioAuthProvider>
  );
}
