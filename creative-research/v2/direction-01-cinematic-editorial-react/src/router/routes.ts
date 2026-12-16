import { lazy } from 'react';

export type Route =
  | { name: 'home'; section?: string }
  | { name: 'work' }
  | { name: 'project'; slug: string }
  | { name: 'storyboard' }
  | { name: 'notfound' };

const SECTIONS: Record<string, string> = {
  '/selected': 'selected', '/preview': 'archive-preview', '/capabilities': 'capabilities', '/about': 'about', '/contact': 'contact',
};

export function parse(path: string): Route {
  const p = path.replace(/\/+$/, '') || '/';
  if (p === '/') return { name: 'home' };
  if (SECTIONS[p]) return { name: 'home', section: SECTIONS[p] };
  if (p === '/work') return { name: 'work' };
  if (p === '/reveal-states') return { name: 'storyboard' };
  const m = /^\/work\/([a-z0-9-]+)$/.exec(p);
  if (m) return { name: 'project', slug: m[1] };
  return { name: 'notfound' };
}

/** Hierarchy depth drives nav-forward (deeper) / nav-back (shallower). Equal depth = no directional slide. */
export function depthOf(path: string): number {
  const r = parse(path);
  switch (r.name) {
    case 'home': return 0;
    case 'project': return 2;
    default: return 1;
  }
}

export function routeKey(r: Route): string {
  return r.name === 'project' ? `project:${r.slug}` : r.name;
}

/* Code-split routes (bundle-dynamic-imports). Loaders are exported so links can preload on hover/focus (bundle-preload). */
export const loadProject = () => import('../pages/ProjectPage');
export const loadStoryboard = () => import('../pages/StoryboardPage');
export const ProjectPage = lazy(loadProject);
export const StoryboardPage = lazy(loadStoryboard);

export function preloadRoute(path: string) {
  const r = parse(path);
  if (r.name === 'project') void loadProject();
  if (r.name === 'storyboard') void loadStoryboard();
}
