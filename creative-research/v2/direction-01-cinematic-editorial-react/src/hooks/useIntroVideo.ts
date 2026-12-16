import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { isReducedMotion, useReducedMotion } from './useMotionPrefs';

/* Intro video behaviour per creative-research/v2/INTRO-VIDEO-SPEC.md.
   Frame-rate work (scroll fade of opacity + volume, overlay) writes to DOM refs directly, never React state
   (rerender-use-ref-transient-values). React state only holds things that change a handful of times. */

export type IntroStatus = 'loading' | 'playing' | 'paused' | 'blocked';

export interface IntroState { status: IntroStatus; muted: boolean; soundOn: boolean; hintVisible: boolean; reduced: boolean; }
export interface IntroActions { playWithSound: () => void; toggleMute: () => void; scrollDown: () => void; skip: () => void; }
export interface IntroMeta { videoRef: RefObject<HTMLVideoElement | null>; veilRef: RefObject<HTMLDivElement | null>; }
export interface IntroContextValue { state: IntroState; actions: IntroActions; meta: IntroMeta; }

const HINT_SECONDS = 3;
const IDLE_MS = 2000;
/** One auto-scroll per page load: the first playthrough end is the only opportunity (module scope survives route changes). */
let firstEndHandled = false;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export function useIntroVideo(): IntroContextValue {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  const [status, setStatus] = useState<IntroStatus>('loading');
  const [muted, setMuted] = useState(true);
  const [soundOn, setSoundOn] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);

  const lastInteract = useRef(performance.now());
  const autoPaused = useRef(false);
  const hintShown = useRef(false);
  const lastTime = useRef(0);

  const fadeNow = () => clamp01(window.scrollY / Math.max(1, window.innerHeight));

  /* Scroll-linked fade: opacity + volume (video) and veil, pause when fully past, resume on the way back */
  const applyScroll = useCallback(() => {
    const v = videoRef.current, veil = veilRef.current;
    if (!v || !veil) return;
    const fade = fadeNow();
    if (!isReducedMotion()) {
      v.style.opacity = String(1 - fade);
      veil.style.opacity = String(fade);
      if (!v.muted) v.volume = 1 - fade;
    } else {
      v.style.opacity = '1';
      veil.style.opacity = '0';
    }
    if (fade >= 1) {
      if (!v.paused) { v.pause(); autoPaused.current = true; }
    } else if (autoPaused.current && !isReducedMotion()) {
      autoPaused.current = false;
      v.play().catch(() => setStatus('blocked'));
    }
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onPlay = () => setStatus('playing');
    const onPause = () => setStatus((s) => (s === 'blocked' ? s : 'paused'));
    const onVol = () => setMuted(v.muted);
    const onTime = () => {
      const t = v.currentTime, d = v.duration;
      if (Number.isFinite(d) && d - t <= HINT_SECONDS && !hintShown.current) { hintShown.current = true; setHintVisible(true); }
      // First playthrough end: `ended` (no loop) or the loop wrapping back to ~0
      if (!firstEndHandled && lastTime.current - t > 1) onFirstEnd();
      lastTime.current = t;
    };
    const onEnded = () => { if (!firstEndHandled) onFirstEnd(); };
    const onFirstEnd = () => {
      firstEndHandled = true;
      if (isReducedMotion()) return;
      const idle = performance.now() - lastInteract.current > IDLE_MS;
      if (window.scrollY < 0.5 * window.innerHeight && idle) window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    };
    v.addEventListener('play', onPlay); v.addEventListener('pause', onPause); v.addEventListener('volumechange', onVol);
    v.addEventListener('timeupdate', onTime); v.addEventListener('ended', onEnded);
    return () => {
      v.removeEventListener('play', onPlay); v.removeEventListener('pause', onPause); v.removeEventListener('volumechange', onVol);
      v.removeEventListener('timeupdate', onTime); v.removeEventListener('ended', onEnded);
    };
  }, []);

  /* Interaction clock for the auto-scroll idle check */
  useEffect(() => {
    const mark = () => { lastInteract.current = performance.now(); };
    const evts = ['wheel', 'touchstart', 'touchmove', 'keydown', 'pointerdown'] as const;
    evts.forEach((e) => window.addEventListener(e, mark, { passive: true }));
    return () => evts.forEach((e) => window.removeEventListener(e, mark));
  }, []);

  /* Scroll listener (passive, rAF-throttled) */
  useEffect(() => {
    let raf = 0;
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; applyScroll(); }); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    applyScroll();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [applyScroll]);

  /* Autoplay muted unless reduced motion; blocked autoplay falls back to the first frame + play button */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    applyScroll();
    if (reduced) { v.pause(); setStatus('paused'); return; }
    if (fadeNow() >= 1) { autoPaused.current = true; setStatus('paused'); return; }
    v.play().catch(() => setStatus('blocked'));
  }, [reduced, applyScroll]);

  const actions = useMemo<IntroActions>(() => ({
    playWithSound: () => {
      const v = videoRef.current; if (!v) return;
      v.muted = false; v.volume = isReducedMotion() ? 1 : 1 - fadeNow();
      setSoundOn(true); setMuted(false);
      v.play().catch(() => setStatus('blocked'));
    },
    toggleMute: () => {
      const v = videoRef.current; if (!v) return;
      if (v.muted) { v.muted = false; v.volume = isReducedMotion() ? 1 : 1 - fadeNow(); setSoundOn(true); if (v.paused && fadeNow() < 1) v.play().catch(() => setStatus('blocked')); }
      else v.muted = true;
    },
    scrollDown: () => window.scrollTo({ top: window.innerHeight, behavior: isReducedMotion() ? 'auto' : 'smooth' }),
    skip: () => window.scrollTo({ top: window.innerHeight, behavior: 'auto' }),
  }), []);

  return {
    state: { status, muted, soundOn, hintVisible, reduced },
    actions,
    meta: { videoRef, veilRef },
  };
}
