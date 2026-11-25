/**
 * Route prefetching utility
 * Warms up page chunks during browser idle time or on user interaction (hover/touch)
 * to deliver instantaneous zero-delay page transitions.
 */

export const pageImporters = {
  about: () => import("../pages/About"),
  programs: () => import("../pages/Programs"),
  reviews: () => import("../pages/Reviews"),
  contact: () => import("../pages/Contact"),
  workshop: () => import("../pages/Workshop"),
};

const prefetched = new Set();

export function prefetchRoute(href) {
  if (!href || typeof href !== 'string') return;
  const clean = href.replace(/^\//, '').split('/')[0].split('#')[0].toLowerCase();
  
  if (pageImporters[clean] && !prefetched.has(clean)) {
    prefetched.add(clean);
    pageImporters[clean]().catch(() => {
      prefetched.delete(clean);
    });
  }
}

export function prefetchAllRoutes() {
  Object.keys(pageImporters).forEach((key) => {
    prefetchRoute(key);
  });
}

