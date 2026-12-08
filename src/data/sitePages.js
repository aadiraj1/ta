import allSitemapPages from './allSitemapPages.json';
import { TAKAMASU_BLOG_POSTS } from './takamasuBlogData';
import {
  REMOVED_TAKAMASU_SHOP_PRODUCT_ROUTES,
  SHOP_PRODUCT_IMAGE_ROUTES,
  TAKAMASU_SHOP_PAGES
} from './takamasuShopProducts';

const isImageBackedShopRoute = (route) =>
  !route.startsWith('/shop/') ||
  route.startsWith('/shop/c/') ||
  SHOP_PRODUCT_IMAGE_ROUTES.has(route);

const TAKAMASU_BLOG_PAGES = TAKAMASU_BLOG_POSTS.map((post) => ({
  route: post.route,
  slug: post.route.replace('/blog/', ''),
  title: `${post.shortTitle} | TAKAMASU Blog`,
  shortTitle: post.shortTitle,
  category: 'Blog',
  priority: '0.8',
  isCloned: false
}));

export const SITE_PAGES = [
  ...TAKAMASU_BLOG_PAGES,
  ...allSitemapPages.filter(
    (page) =>
      !REMOVED_TAKAMASU_SHOP_PRODUCT_ROUTES.has(page.route) &&
      isImageBackedShopRoute(page.route)
  ),
  ...TAKAMASU_SHOP_PAGES.filter(
    (page) =>
      !REMOVED_TAKAMASU_SHOP_PRODUCT_ROUTES.has(page.route) &&
      SHOP_PRODUCT_IMAGE_ROUTES.has(page.route)
  )
];
