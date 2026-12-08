import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import layoutData from '../data/layout.json';
import pagesIndex from '../data/pagesIndex.json';
import { SITE_PAGES as allSitemapPages } from '../data/sitePages';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import TakamasuLineupSection from './TakamasuLineupSection';
import { updatePageMetadata } from '../pageMetadata';

const SHOWCASE_ROUTES = new Set([
  '/',
  '/products',
  '/products/category/automotive-protection-film',
  '/products/category/protection-film'
]);

const pageModules = import.meta.glob('../data/pages/*.json');
const validRoutes = new Set(allSitemapPages.map((p) => p.route));
const validLowerMap = new Map(allSitemapPages.map((p) => [p.route.toLowerCase(), p.route]));

function normalizeRoute(rawPath) {
  if (!rawPath || rawPath === '/') return '/';
  const cleaned = rawPath.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/';
  if (validRoutes.has(cleaned)) return cleaned;
  const lower = cleaned.toLowerCase();
  if (validLowerMap.has(lower)) return validLowerMap.get(lower);
  const parts = cleaned.split('/').filter(Boolean);
  for (let i = 1; i < parts.length; i++) {
    const sub = '/' + parts.slice(i).join('/');
    if (validRoutes.has(sub)) return sub;
    if (validLowerMap.has(sub.toLowerCase())) return validLowerMap.get(sub.toLowerCase());
  }
  return cleaned;
}

function replaceVisibleBranding(root) {
  const replaceBrand = (value) => value.replace(/\bMAYBAH\b/gi, 'TAKAMASU');
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();

  while (node) {
    node.nodeValue = replaceBrand(node.nodeValue);
    node = walker.nextNode();
  }

  root.querySelectorAll('[alt], [title], [aria-label]').forEach((element) => {
    ['alt', 'title', 'aria-label'].forEach((attribute) => {
      if (element.hasAttribute(attribute)) {
        element.setAttribute(attribute, replaceBrand(element.getAttribute(attribute)));
      }
    });
  });
}

export default function ClonedPageView({ route, searchOpen, setSearchOpen }) {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const [pageData, setPageData] = useState(null);

  const pageMeta = useMemo(
    () => pagesIndex.find((p) => p.route === route),
    [route]
  );

  useEffect(() => {
    const id = 'xpel-shared-inline-css';
    if (!document.getElementById(id) && layoutData.inlineCss) {
      const styleEl = document.createElement('style');
      styleEl.id = id;
      styleEl.textContent = layoutData.inlineCss;
      document.head.appendChild(styleEl);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const slug = pageMeta ? pageMeta.slug : 'home';
    const loader = pageModules[`../data/pages/${slug}.json`];
    if (!loader) return;

    loader().then((mod) => {
      if (!active) return;
      const data = mod.default || mod;
      setPageData(data);
      const title = (data.title || 'TAKAMASU').replace(/MAYBAH/gi, 'TAKAMASU');
      updatePageMetadata({
        title,
        description: data.metaDescription || data.description || `Explore ${title} and TAKAMASU paint protection film options.`
      });
      window.scrollTo({ top: 0, behavior: 'instant' });
    });

    return () => {
      active = false;
    };
  }, [pageMeta]);

  useEffect(() => {
    if (!pageData?.css) return;
    pageData.css.forEach((href) => {
      if (!document.querySelector(`link[data-xpel-css="${href}"]`)) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        link.setAttribute('data-xpel-css', href);
        document.head.appendChild(link);
      }
    });
  }, [pageData]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root || !pageData) return;

    replaceVisibleBranding(root);

    root.querySelectorAll('.hero-slider-video-banner').forEach((el) => {
      el.classList.add('loaded');
    });

    const handleClick = (e) => {
      const anchor = e.target.closest('a');
      if (anchor) {
        const href = anchor.getAttribute('href');
        if (!href) return;
        if (href.startsWith('#')) {
          const target = root.querySelector(href) || document.getElementById(href.slice(1));
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
          }
          return;
        }
        if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:') || href.startsWith('tel:')) {
          return;
        }

        const [pathPart, hashPart] = href.split('#');
        const targetRoute = normalizeRoute(pathPart);
        e.preventDefault();

        if (validRoutes.has(targetRoute)) {
          navigate(targetRoute);
          if (hashPart) {
            setTimeout(() => {
              document.getElementById(hashPart)?.scrollIntoView({ behavior: 'smooth' });
            }, 150);
          }
        } else {
          navigate('/');
        }
        return;
      }

      const accBtn = e.target.closest('.zr-accordion-header, .accordion-header, button[aria-expanded]');
      if (accBtn) {
        const expanded = accBtn.getAttribute('aria-expanded') === 'true';
        accBtn.setAttribute('aria-expanded', String(!expanded));
        const parent = accBtn.closest('.zr-accordion, .accordion-item, [data-accordion-item]') || accBtn.parentElement;
        parent?.classList.toggle('open', !expanded);
        parent?.classList.toggle('active', !expanded);
        const content = parent?.querySelector('.zr-accordion-content, .accordion-content, [role="region"]');
        if (content) {
          content.style.display = expanded ? 'none' : 'block';
          content.hidden = expanded;
        }
        return;
      }

      const tabBtn = e.target.closest('[role="tab"], .tab-label, .tab-button');
      if (tabBtn) {
        const tabContainer = tabBtn.closest('[role="tablist"], .tabs, .media-with-tabbed-content') || tabBtn.parentElement?.parentElement;
        if (tabContainer) {
          const tabs = [...tabContainer.querySelectorAll('[role="tab"], .tab-label, .tab-button')];
          const idx = tabs.indexOf(tabBtn);
          tabs.forEach((t, i) => {
            t.classList.toggle('active', i === idx);
            t.setAttribute('aria-selected', String(i === idx));
          });
          const panels = [...tabContainer.querySelectorAll('[role="tabpanel"], .tab-panel, .tab-content-item')];
          panels.forEach((p, i) => {
            p.classList.toggle('active', i === idx);
            p.hidden = i !== idx;
            p.style.display = i === idx ? 'block' : 'none';
          });
        }
        return;
      }

      const slideDot = e.target.closest('.hero-slider-dots button, .slider-dot, .carousel-dot');
      if (slideDot) {
        const slider = slideDot.closest('.hero-slider-video-banner, .slider, .carousel');
        if (slider) {
          const dots = [...slider.querySelectorAll('.hero-slider-dots button, .slider-dot, .carousel-dot')];
          const items = [...slider.querySelectorAll('.hero-slider-item, .slider-item')];
          const idx = dots.indexOf(slideDot);
          if (idx >= 0 && items.length) {
            dots.forEach((d, i) => d.classList.toggle('active', i === idx));
            items.forEach((it, i) => it.classList.toggle('active', i === idx));
          }
        }
        return;
      }

      const navBtn = e.target.closest('.slider-next, .slider-prev, [aria-label*="Next"], [aria-label*="Previous"]');
      if (navBtn) {
        const isNext = navBtn.classList.contains('slider-next') || /next/i.test(navBtn.getAttribute('aria-label') || '');
        const wrapper = navBtn.closest('section, .zr-base-card-slider, .dtc-product-slider, .video-slider');
        const track = wrapper?.querySelector('.slider-track, .cards-wrapper, .swiper-wrapper, ul');
        if (track && track.scrollBy) {
          track.scrollBy({ left: isNext ? 340 : -340, behavior: 'smooth' });
        }
      }
    };

    root.addEventListener('click', handleClick);
    return () => root.removeEventListener('click', handleClick);
  }, [pageData, navigate]);

  const isOverlayHero = Boolean(pageData?.headerClass?.includes('overlay'));

  if (!pageData) {
    return (
      <div style={{ minHeight: '100vh', background: '#111', color: '#fff', display: 'grid', placeItems: 'center', fontFamily: 'system-ui' }}>
        Loading TAKAMASU page...
      </div>
    );
  }

  return (
    <div className="xpel-page-shell">
      <SiteHeader overlay={isOverlayHero} searchOpen={searchOpen} setSearchOpen={setSearchOpen} />
      <div className="tk-legacy-content-note" role="note">
        Legacy page content is being reviewed. Product specifications, image rights, warranties, and partnership claims have not been verified for TAKAMASU.
      </div>
      <div ref={containerRef} dangerouslySetInnerHTML={{ __html: pageData.mainHtml }} />
      {SHOWCASE_ROUTES.has(route) && <TakamasuLineupSection />}
      <SiteFooter />
    </div>
  );
}
