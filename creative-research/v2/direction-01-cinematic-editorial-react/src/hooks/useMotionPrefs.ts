import { useSyncExternalStore } from 'react';

/* Reduced motion = OS preference OR the on-page toggle (persisted, versioned, tiny).
   Kept as an external store so any component (and the CSS class on <html>) reads one source. */
const KEY = 'd01r:prefs';
const VERSION = 1;
const mq = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

function readManual(): boolean {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { v?: number; rm?: boolean };
    return parsed.v === VERSION && parsed.rm === true;
  } catch { return false; }
}

let manual = readManual();
const listeners = new Set<() => void>();
const reduced = () => manual || !!mq?.matches;

function applyClass() {
  document.documentElement.classList.toggle('rm', reduced());
}
applyClass();
mq?.addEventListener('change', () => { applyClass(); listeners.forEach((l) => l()); });

function subscribe(cb: () => void) { listeners.add(cb); return () => { listeners.delete(cb); }; }

export function setManualReducedMotion(next: boolean) {
  manual = next;
  try { localStorage.setItem(KEY, JSON.stringify({ v: VERSION, rm: next })); } catch { /* storage unavailable */ }
  applyClass();
  listeners.forEach((l) => l());
}

/** Reads without subscribing (for event handlers, rAF loops). */
export const isReducedMotion = reduced;

export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, reduced, () => false);
}
export function useManualReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, () => manual, () => false);
}
