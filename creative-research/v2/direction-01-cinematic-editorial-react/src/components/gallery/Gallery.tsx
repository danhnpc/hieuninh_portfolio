import {
  addTransitionType, createContext, startTransition, use, useCallback, useEffect, useMemo, useRef, useState,
  ViewTransition, type KeyboardEvent, type ReactNode, type RefObject,
} from 'react';
import type { Still } from '../../data/projects';
import { isReducedMotion } from '../../hooks/useMotionPrefs';
import './Gallery.css';

/* Frame/plate gallery as a compound component. The Provider is the only place that knows how index and lightbox state
   are kept; Viewer, Filmstrip, Pager, Expand and Lightbox are siblings that read { state, actions, meta } from context.
   Direction is communicated with transition types: frame-next / frame-prev (ordered sequence). */

type Dir = 'frame-next' | 'frame-prev';
interface GalleryContextValue {
  state: { index: number; frame: Still; count: number; lightbox: boolean };
  actions: { go: (i: number) => void; step: (d: 1 | -1) => void; openLightbox: () => void; closeLightbox: () => void };
  meta: { frames: readonly Still[]; label: string; noun: string; fit: 'contain'; triggerRef: RefObject<HTMLButtonElement | null> };
}
const GalleryContext = createContext<GalleryContextValue | null>(null);
function useGallery() {
  const v = use(GalleryContext);
  if (!v) throw new Error('Gallery parts must be used inside <Gallery.Provider>');
  return v;
}

const FRAME_TYPES = { 'frame-next': 'frame-next', 'frame-prev': 'frame-prev', default: 'none' } as const;

function Provider({ frames, label, noun = 'Frame', children }: { frames: readonly Still[]; label: string; noun?: string; children: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const count = frames.length;

  // The current index lives in a ref too, so transition types are chosen outside state updaters (which must stay pure).
  const indexRef = useRef(0);
  const commitIndex = useCallback((next: number, type: Dir) => {
    if (next === indexRef.current) return;
    indexRef.current = next;
    startTransition(() => { addTransitionType(type); setIndex(next); });
  }, []);
  const go = useCallback((i: number) => {
    const next = Math.min(count - 1, Math.max(0, i));
    commitIndex(next, next > indexRef.current ? 'frame-next' : 'frame-prev');
  }, [count, commitIndex]);
  const step = useCallback((d: 1 | -1) => {
    commitIndex((indexRef.current + d + count) % count, d === 1 ? 'frame-next' : 'frame-prev');
  }, [count, commitIndex]);
  const openLightbox = useCallback(() => startTransition(() => setLightbox(true)), []);
  const closeLightbox = useCallback(() => {
    startTransition(() => setLightbox(false));
  }, []);

  // Return focus to the trigger once the dialog is really gone (after commit, not before)
  const wasOpen = useRef(false);
  useEffect(() => {
    if (lightbox) wasOpen.current = true;
    else if (wasOpen.current) { wasOpen.current = false; triggerRef.current?.focus(); }
  }, [lightbox]);

  // Warm the neighbours so the directional slide never reveals an unloaded image
  useEffect(() => {
    [index - 1, index + 1].forEach((i) => { const f = frames[(i + count) % count]; if (f) new Image().src = f.view; });
  }, [index, frames, count]);

  const value = useMemo<GalleryContextValue>(() => ({
    state: { index, frame: frames[index], count, lightbox },
    actions: { go, step, openLightbox, closeLightbox },
    meta: { frames, label, noun, fit: 'contain', triggerRef },
  }), [index, frames, count, lightbox, go, step, openLightbox, closeLightbox, label, noun]);
  return <GalleryContext value={value}>{children}</GalleryContext>;
}

/** Large, uncropped viewer. Keyed view transition = ordered-sequence slide between frames. */
function Viewer({ height = 'tall' }: { height?: 'tall' | 'wide' }) {
  const { state, actions, meta } = useGallery();
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); actions.step(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); actions.step(-1); }
    else if (e.key === 'Home') { e.preventDefault(); actions.go(0); }
    else if (e.key === 'End') { e.preventDefault(); actions.go(state.count - 1); }
  };
  const f = state.frame;
  return (
    <div className="gview" data-height={height} role="group" aria-roledescription="carousel" aria-label={`${meta.label} viewer`} tabIndex={0} onKeyDown={onKey}>
      <ViewTransition key={f.n} enter={FRAME_TYPES} exit={FRAME_TYPES} default="none">
        <img className="gview__img" src={f.view} width={f.w} height={f.h} alt={`${meta.label}, ${meta.noun.toLowerCase()} ${f.n} of ${state.count}`} decoding="async" />
      </ViewTransition>
    </div>
  );
}

function Pager({ children }: { children?: ReactNode }) {
  const { state, actions, meta } = useGallery();
  return (
    <div className="gpager">
      <button type="button" className="gbtn" onClick={() => actions.step(-1)} aria-label={`Previous ${meta.noun.toLowerCase()}`}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
      </button>
      <p className="mono gpager__count" aria-live="polite" aria-atomic="true">{meta.noun} {String(state.index + 1).padStart(2, '0')} / {String(state.count).padStart(2, '0')}</p>
      <button type="button" className="gbtn" onClick={() => actions.step(1)} aria-label={`Next ${meta.noun.toLowerCase()}`}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
      </button>
      {children}
    </div>
  );
}

function Expand() {
  const { actions, meta } = useGallery();
  return <button ref={meta.triggerRef} type="button" className="gbtn gbtn--text" onClick={actions.openLightbox} aria-haspopup="dialog">Full size</button>;
}

function Filmstrip({ aspect = '16 / 9' }: { aspect?: string }) {
  const { state, actions, meta } = useGallery();
  const listRef = useRef<HTMLUListElement | null>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const list = listRef.current; const el = list?.children[state.index] as HTMLElement | undefined;
    if (!list || !el) return;
    list.scrollTo({ left: el.offsetLeft - (list.clientWidth - el.clientWidth) / 2, behavior: isReducedMotion() ? 'auto' : 'smooth' });
  }, [state.index]);
  return (
    <ul ref={listRef} className="gstrip" aria-label={`${meta.label} ${meta.noun.toLowerCase()}s`} style={{ '--ta': aspect } as React.CSSProperties}>
      {meta.frames.map((f, i) => (
        <li key={f.n}>
          <button type="button" className="gstrip__b" onClick={() => actions.go(i)} aria-current={i === state.index ? 'true' : undefined} aria-label={`${meta.noun} ${f.n}`}>
            <img src={f.thumb} alt="" width={160} height={90} loading="lazy" decoding="async" />
            <span className="mono">{String(f.n).padStart(2, '0')}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/** Native <dialog>: modal focus trap, Esc, inert background. Full-size original loads only here. */
function Lightbox() {
  const { state, actions, meta } = useGallery();
  const ref = useCallback((d: HTMLDialogElement | null) => { if (d && !d.open) d.showModal(); }, []);
  if (!state.lightbox) return null;
  const f = state.frame;
  const onKey = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); actions.step(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); actions.step(-1); }
  };
  return (
    <ViewTransition enter="pop-in" exit="pop-out" default="none">
      <dialog ref={ref} className="glight" aria-label={`${meta.label}, full size`} onKeyDown={onKey}
        onClose={actions.closeLightbox} onClick={(e) => { if (e.target === e.currentTarget) actions.closeLightbox(); }}>
        <div className="glight__bar">
          <p className="mono" aria-live="polite">{meta.noun} {f.n} / {state.count}</p>
          <button type="button" className="gbtn gbtn--text" onClick={actions.closeLightbox} autoFocus>Close</button>
        </div>
        <div className="glight__stage">
          <button type="button" className="gbtn glight__nav glight__nav--prev" onClick={() => actions.step(-1)} aria-label={`Previous ${meta.noun.toLowerCase()}`}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
          </button>
          <img key={f.n} src={f.original} alt={`${meta.label}, ${meta.noun.toLowerCase()} ${f.n} of ${state.count}, full size`} width={f.w} height={f.h} decoding="async" />
          <button type="button" className="gbtn glight__nav glight__nav--next" onClick={() => actions.step(1)} aria-label={`Next ${meta.noun.toLowerCase()}`}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
          </button>
        </div>
      </dialog>
    </ViewTransition>
  );
}

export const Gallery = { Provider, Viewer, Pager, Expand, Filmstrip, Lightbox };
