import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

/**
 * Tiny hash router (works on GitHub Pages without any server rewrite).
 *   #/            → home
 *   #/journey     → a page
 *   #/work/<slug> → a page with a sub-path (opens a project case study)
 * Legacy one-page anchors (#skills, #contact, #project/<slug>…) still work:
 * they are redirected to the page that holds that section, then scrolled to it.
 */
export const PAGES = ['home', 'profile', 'expertise', 'journey', 'work', 'media', 'contact'] as const;
export type PageId = (typeof PAGES)[number];

/** Which page each section lives on (also drives the navigation groups). */
export const PAGE_SECTIONS: Record<Exclude<PageId, 'home'>, readonly string[]> = {
  profile: ['about'],
  expertise: ['skills', 'certifications'],
  journey: ['experience', 'training'],
  work: ['projects', 'research'],
  media: ['community', 'content'],
  contact: ['contact'],
};

const SECTION_TO_PAGE: Record<string, PageId> = Object.fromEntries(
  Object.entries(PAGE_SECTIONS).flatMap(([page, ids]) => ids.map((id) => [id, page as PageId])),
);

export type Route = { page: PageId; sub: string | null };

export const pageHref = (page: PageId, sub?: string) => (page === 'home' ? '#/' : `#/${page}${sub ? `/${encodeURIComponent(sub)}` : ''}`);

let pendingSection: string | null = null;
/** Section to scroll to once the page that holds it has mounted (read once). */
export function takePendingSection(): string | null {
  const s = pendingSection;
  pendingSection = null;
  return s;
}

function scrollToId(id: string, smooth: boolean) {
  requestAnimationFrame(() =>
    document.getElementById(id)?.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' }),
  );
}

/** Reads the hash. Returns null when the hash is a plain in-page action (#top, #main). */
function parse(hash: string): { route: Route; section?: string; canonical?: string } | null {
  const h = decodeURIComponent(hash.replace(/^#/, ''));
  if (h === '' || h === '/') return { route: { page: 'home', sub: null } };
  if (h.startsWith('/')) {
    const [seg, ...rest] = h.slice(1).split('/');
    const page = (PAGES as readonly string[]).includes(seg) ? (seg as PageId) : 'home';
    return { route: { page, sub: rest.join('/') || null } };
  }
  if (h.startsWith('project/')) {
    const slug = h.slice('project/'.length);
    return { route: { page: 'work', sub: slug }, canonical: pageHref('work', slug) };
  }
  const page = SECTION_TO_PAGE[h];
  if (page) return { route: { page, sub: null }, section: h, canonical: pageHref(page) };
  return null;
}

const RouterContext = createContext<Route>({ page: 'home', sub: null });

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(() => {
    const p = parse(window.location.hash);
    if (p?.section) pendingSection = p.section;
    if (p?.canonical) window.history.replaceState(null, '', p.canonical);
    return p?.route ?? { page: 'home', sub: null };
  });

  useEffect(() => {
    const onHash = () => {
      const p = parse(window.location.hash);
      if (!p) {
        // In-page action on the current page: #top, #main…
        const id = window.location.hash.slice(1);
        if (id === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
        else if (id) scrollToId(id, true);
        window.history.replaceState(null, '', pageHref(route.page, route.sub ?? undefined));
        return;
      }
      if (p.canonical) window.history.replaceState(null, '', p.canonical);
      if (p.section && p.route.page === route.page) {
        scrollToId(p.section, true); // same page: just scroll
        return;
      }
      if (p.section) pendingSection = p.section;
      if (p.route.page !== route.page || p.route.sub !== route.sub) setRoute(p.route);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [route]);

  return <RouterContext.Provider value={route}>{children}</RouterContext.Provider>;
}

export const useRoute = () => useContext(RouterContext);

/** On a page's first render: scroll to the requested section, else to the top. */
export function useScrollOnPageEnter() {
  useEffect(() => {
    const section = takePendingSection();
    if (section) scrollToId(section, false);
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);
}
