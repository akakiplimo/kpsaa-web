/**
 * A tiny section router: every route is a section of one continuous page.
 *  - /events (or #/events in hash mode) deep-links straight to that section
 *  - nav clicks push a history entry and scroll there
 *  - scrolling keeps the URL and the active nav item in sync
 *  - back / forward buttons scroll between sections
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { routes } from './content';
import type { RouteId } from './content';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const hashMode =
  import.meta.env.VITE_ROUTER === 'hash' || window.location.protocol === 'file:';

export function hrefFor(id: RouteId): string {
  const slug = routes.find((r) => r.id === id)!.slug;
  return hashMode ? `#/${slug}` : `${base}/${slug}`;
}

function currentRoute(): RouteId {
  const raw = hashMode
    ? window.location.hash.replace(/^#/, '')
    : window.location.pathname.slice(base.length);
  const slug = raw.replace(/^\/+|\/+$/g, '');
  return routes.find((r) => r.slug === slug)?.id ?? 'home';
}

function writeUrl(id: RouteId, mode: 'push' | 'replace') {
  try {
    if (mode === 'push') window.history.pushState(null, '', hrefFor(id));
    else window.history.replaceState(null, '', hrefFor(id));
  } catch {
    // Sandboxed previews can refuse history changes; scrolling still works.
  }
}

function scrollToRoute(id: RouteId, smooth: boolean) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior: ScrollBehavior = smooth && !reduceMotion ? 'smooth' : 'auto';
  if (id === 'home') {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  document
    .querySelector<HTMLElement>(`[data-route="${id}"]`)
    ?.scrollIntoView({ behavior, block: 'start' });
}

type Router = { active: RouteId; navigate: (id: RouteId) => void };

const RouterContext = createContext<Router>({ active: 'home', navigate: () => {} });

export const useRouter = () => useContext(RouterContext);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<RouteId>(currentRoute);

  // Deep link on first load, and back / forward afterwards.
  useEffect(() => {
    scrollToRoute(currentRoute(), false);
    const onPop = () => {
      const id = currentRoute();
      setActive(id);
      scrollToRoute(id, true);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Scroll-spy: the section crossing the middle of the viewport is the active route.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = (entry.target as HTMLElement).dataset.section as RouteId;
          setActive(id);
          if (id !== currentRoute()) writeUrl(id, 'replace');
        }
      },
      { rootMargin: '-45% 0px -55% 0px' },
    );
    document
      .querySelectorAll('[data-section]')
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navigate = useCallback((id: RouteId) => {
    if (id !== currentRoute()) writeUrl(id, 'push');
    setActive(id);
    scrollToRoute(id, true);
  }, []);

  const value = useMemo(() => ({ active, navigate }), [active, navigate]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

type RouteLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: RouteId;
};

/** A real <a href> (so it can be opened in a new tab) that navigates in-page. */
export function RouteLink({ to, onClick, children, ...rest }: RouteLinkProps) {
  const { navigate } = useRouter();
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onClick?.(event);
    navigate(to);
  };
  return (
    <a href={hrefFor(to)} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
