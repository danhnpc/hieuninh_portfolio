import { ViewTransition, type ReactNode } from 'react';

/* Page-level directional boundary. Placed in each page component (never in a layout, which persists and never
   fires enter/exit). `default: 'none'` keeps it silent for Suspense reveals and unrelated transitions. */
const DIRECTIONAL = { 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', next: 'next', prev: 'prev', default: 'none' } as const;

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={DIRECTIONAL} exit={DIRECTIONAL} default="none">
      {children}
    </ViewTransition>
  );
}

/** Shared-element boundary for a card/hero pair. Names must be unique per mounted view. */
export function SharedMedia({ name, children }: { name: string; children: ReactNode }) {
  return <ViewTransition name={name} share="morph" default="none">{children}</ViewTransition>;
}
export function SharedTitle({ name, children }: { name: string; children: ReactNode }) {
  return <ViewTransition name={name} share="text-morph" default="none">{children}</ViewTransition>;
}
