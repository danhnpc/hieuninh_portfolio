import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Letterform } from './letterform';

gsap.registerPlugin(ScrollTrigger);

export function setupTypographic(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('[data-type-stage]');
  const portrait = root.querySelector<HTMLElement>('[data-type-portrait]');
  const letter = root.querySelector<HTMLElement>('[data-type-letter]');
  const surface = root.querySelector<HTMLElement>('[data-type-canvas]');
  const names = root.querySelectorAll<HTMLElement>('[data-type-name] h1 span');
  const notes = Array.from(root.querySelectorAll<HTMLDetailsElement>('[data-type-marker]'));
  if (!stage || !portrait || !letter || !surface || !names.length) return;

  const lifecycle = new AbortController();
  const { signal } = lifecycle;
  const motion = gsap.matchMedia();
  let progress = 0;
  let refreshFrame = 0;
  let scene: Letterform | undefined;

  function readNote() {
    const url = new URL(location.href);
    const key = url.searchParams.get('field');
    const active = notes.find((note) => note.dataset.typeMarker === key);
    for (const note of notes) note.open = note === active;
    return Boolean(active);
  }

  const direct = readNote() || location.hash === '#identity';
  if (direct) requestAnimationFrame(() => root.scrollIntoView({ block: 'start' }));
  window.addEventListener('popstate', readNote, { signal });

  for (const note of notes) {
    const summary = note.querySelector('summary');
    if (!summary) continue;
    function syncNote(open: boolean) {
      if (open) for (const other of notes) if (other !== note) other.open = false;
      const url = new URL(location.href);
      if (open && note.dataset.typeMarker) url.searchParams.set('field', note.dataset.typeMarker);
      else url.searchParams.delete('field');
      history.replaceState(history.state, '', url);
    }
    summary.addEventListener('click', () => syncNote(!note.open), { signal });
    note.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !note.open) return;
      note.open = false;
      syncNote(false);
      summary.focus();
    }, { signal });
    note.addEventListener('toggle', () => {
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    }, { signal });
  }

  motion.add({
    desktop: '(min-width: 62rem) and (min-height: 46rem)',
    compact: '(max-width: 61.99rem), (max-height: 45.99rem)',
    reduce: '(prefers-reduced-motion: reduce)',
  }, (context) => {
    if (context.conditions?.reduce) return;
    const desktop = context.conditions?.desktop;
    let cancelled = false;
    const load = new IntersectionObserver(async ([entry]) => {
      if (!entry?.isIntersecting) return;
      load.disconnect();
      try {
        const { mountLetterform } = await import('./letterform');
        if (cancelled) return;
        scene = mountLetterform(letter, surface);
        scene?.update(progress);
      } catch {
        letter.dataset.typeFallback = '';
      }
    }, { rootMargin: '15% 0px' });
    load.observe(letter);

    if (!direct) {
      gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: desktop ? 'top top' : 'top 95%',
          end: desktop ? '+=510' : 'top 12%',
          pin: desktop ? stage : false,
          scrub: true,
          onUpdate: (state) => { progress = state.progress; scene?.update(progress); },
        },
      })
        .from(portrait, { y: desktop ? 34 : 14, autoAlpha: 0, duration: .27 }, 0)
        .from(names, { yPercent: desktop ? 40 : 17, opacity: 0, stagger: .1, duration: .34 }, .14)
        .from(notes, { y: 12, opacity: 0, stagger: .06, duration: .18 }, .56);
    } else {
      progress = 1;
    }

    for (const media of document.querySelectorAll<HTMLElement>('[data-type-media]')) {
      gsap.from(media, {
        x: desktop ? 44 : 10,
        scrollTrigger: { trigger: media, start: 'top bottom', end: 'top 68%', scrub: true },
      });
    }

    return () => {
      cancelled = true;
      progress = 0;
      load.disconnect();
      scene?.dispose();
      scene = undefined;
    };
  });

  window.addEventListener('pagehide', (event) => {
    if (event.persisted) return;
    motion.revert();
    cancelAnimationFrame(refreshFrame);
    lifecycle.abort();
  }, { signal });
}
