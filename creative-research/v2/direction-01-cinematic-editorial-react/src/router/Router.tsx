import {
  createContext, startTransition, use, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, addTransitionType,
  type AnchorHTMLAttributes, type MouseEvent, type ReactNode,
} from 'react';
import { depthOf, parse, preloadRoute, type Route } from './routes';
import { isReducedMotion } from '../hooks/useMotionPrefs';
import { bySlug, heroImage } from '../data/projects';

/* Hash router. Every navigation runs in startTransition with addTransitionType so <ViewTransition>
   boundaries can pick nav-forward / nav-back / next / prev. Back/forward (popstate) also get a type,
   derived from hierarchy depth, because we own the popstate handler. */

export type NavMotion = 'auto' | 'next' | 'prev';

interface RouteState { route: Route; path: string; }
interface RouterActions { navigate: (to: string, motion?: NavMotion) => void; }

const RouteContext = createContext<RouteState | null>(null);
const ActionsContext = createContext<RouterActions | null>(null);

const currentPath = () => (window.location.hash.replace(/^#/, '') || '/');

type Pending = { kind: 'top' } | { kind: 'restore'; y: number } | { kind: 'section'; id: string };

function transitionTypes(fromPath: string, toPath: string, motion: NavMotion): string[] {
  if (motion === 'next') return ['next'];
  if (motion === 'prev') return ['prev'];
  const a = depthOf(fromPath), b = depthOf(toPath);
  return b > a ? ['nav-forward'] : b < a ? ['nav-back'] : [];
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(currentPath);
  const pathRef = useRef(path);
  const idxRef = useRef(0);
  const scrollByIdx = useRef(new Map<number, number>());
  const pending = useRef<Pending | null>(null);

  const commit = useCallback((to: string, types: string[], p: Pending) => {
    pending.current = p;
    pathRef.current = to;
    startTransition(() => {
      types.forEach((t) => addTransitionType(t));
      setPath(to);
    });
  }, []);

  const navigate = useCallback((to: string, motion: NavMotion = 'auto') => {
    const from = pathRef.current;
    if (to === from) return;
    scrollByIdx.current.set(idxRef.current, window.scrollY);
    idxRef.current += 1;
    history.pushState({ idx: idxRef.current }, '', `#${to}`);
    const r = parse(to);
    const section = r.name === 'home' && r.section ? r.section : null;
    commit(to, transitionTypes(from, to, motion), section ? { kind: 'section', id: section } : { kind: 'top' });
  }, [commit]);

  useEffect(() => {
    history.scrollRestoration = 'manual';
    history.replaceState({ idx: 0 }, '');
    const onPop = (e: PopStateEvent) => {
      const next = currentPath();
      const from = pathRef.current;
      scrollByIdx.current.set(idxRef.current, window.scrollY);
      const idx = (e.state as { idx?: number } | null)?.idx ?? 0;
      idxRef.current = idx;
      commit(next, transitionTypes(from, next, 'auto'), { kind: 'restore', y: scrollByIdx.current.get(idx) ?? 0 });
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [commit]);

  // Scroll after the new route has committed (still inside the transition's mutation phase).
  useLayoutEffect(() => {
    const p = pending.current;
    if (!p) return;
    pending.current = null;
    if (p.kind === 'restore') window.scrollTo(0, p.y);
    else if (p.kind === 'section') document.getElementById(p.id)?.scrollIntoView({ behavior: isReducedMotion() ? 'auto' : 'smooth' });
    else window.scrollTo(0, 0);
  }, [path]);

  const state = useMemo<RouteState>(() => ({ route: parse(path), path }), [path]);
  const actions = useMemo<RouterActions>(() => ({ navigate }), [navigate]);
  return (
    <ActionsContext value={actions}>
      <RouteContext value={state}>{children}</RouteContext>
    </ActionsContext>
  );
}

export function useRoute(): RouteState {
  const v = use(RouteContext);
  if (!v) throw new Error('useRoute outside RouterProvider');
  return v;
}
export function useNavigate(): RouterActions['navigate'] {
  const v = use(ActionsContext);
  if (!v) throw new Error('useNavigate outside RouterProvider');
  return v.navigate;
}

/* ---------- Links ---------- */
interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> { to: string; motion?: NavMotion; }

export function Link({ to, motion = 'auto', onClick, onPointerEnter, onFocus, children, ...rest }: LinkProps) {
  const navigate = useNavigate();
  const warm = () => {
    preloadRoute(to);
    const r = parse(to);
    if (r.name === 'project') { const p = bySlug(r.slug); if (p?.built) new Image().src = heroImage(p).src; }
  };
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target === '_blank') return;
    e.preventDefault();
    navigate(to, motion);
  };
  return (
    <a href={`#${to}`} onClick={handle} onPointerEnter={(e) => { warm(); onPointerEnter?.(e); }} onFocus={(e) => { warm(); onFocus?.(e); }} {...rest}>
      {children}
    </a>
  );
}

/** Explicit variants instead of a boolean/mode prop: ordered-sequence links slide like a carousel. */
export const NextLink = (props: Omit<LinkProps, 'motion'>) => <Link motion="next" {...props} />;
export const PrevLink = (props: Omit<LinkProps, 'motion'>) => <Link motion="prev" {...props} />;
