import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Sculpture } from './sculpture';

gsap.registerPlugin(ScrollTrigger);

function setupHotspots(root: HTMLElement, signal: AbortSignal) {
  const group = root.querySelector<HTMLElement>('[data-hotspots]');
  if (!group) return;
  const points = Array.from(group.querySelectorAll<HTMLElement>('[data-point]')).flatMap((point) => {
    const marker = point.querySelector<HTMLButtonElement>('[data-marker]');
    const panel = point.querySelector<HTMLElement>('[data-panel]');
    const close = point.querySelector<HTMLButtonElement>('[data-close]');
    return marker && panel && close ? [{ point, marker, panel, close }] : [];
  });

  function open(id: string | null, updateUrl: boolean) {
    for (const { point, marker, panel } of points) {
      const active = point.dataset.point === id;
      marker.setAttribute('aria-expanded', String(active));
      panel.hidden = !active;
    }
    if (updateUrl) {
      const url = new URL(location.href);
      if (id) url.searchParams.set('point', id);
      else url.searchParams.delete('point');
      history.replaceState(history.state, '', url);
    }
  }

  for (const { point, marker, close } of points) {
    marker.hidden = false;
    close.hidden = false;
    marker.addEventListener('click', () => open(marker.getAttribute('aria-expanded') === 'true' ? null : point.dataset.point ?? null, true), { signal });
    close.addEventListener('click', () => {
      open(null, true);
      marker.focus();
    }, { signal });
  }

  group.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const active = points.find(({ marker }) => marker.getAttribute('aria-expanded') === 'true');
    if (!active) return;
    open(null, true);
    active.marker.focus();
  }, { signal });

  function openFromUrl() {
    const address = new URL(location.href);
    const requested = address.searchParams.get('point');
    open(requested, false);
    return points.some(({ point }) => point.dataset.point === requested);
  }

  group.setAttribute('data-hotspots-ready', '');
  if (openFromUrl()) {
    root.dataset.directArrival = '';
    requestAnimationFrame(() => {
      if (!location.hash || location.hash === '#identity') root.scrollIntoView({ block: 'start' });
    });
  }
  window.addEventListener('popstate', openFromUrl, { signal });
}

export function setupIdentity(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('[data-identity-stage]');
  const art = root.querySelector<HTMLElement>('[data-sculpture]');
  if (!stage || !art) return;

  const controller = new AbortController();
  const { signal } = controller;
  const breakpoints = gsap.matchMedia();
  let sculpture: Sculpture | undefined;
  let progress = 1;
  let disposed = false;

  if (location.hash === '#identity') root.dataset.directArrival = '';
  setupHotspots(root, signal);

  const near = new IntersectionObserver(async ([entry]) => {
    if (!entry?.isIntersecting) return;
    near.disconnect();
    try {
      const { createSculpture } = await import('./sculpture');
      if (disposed) return;
      const newSculpture = await createSculpture(art);
      if (disposed) newSculpture?.dispose();
      else {
        sculpture = newSculpture;
        sculpture?.setProgress(progress);
      }
    } catch {
      art.setAttribute('data-sculpture-fallback', '');
    }
  }, { rootMargin: '35px' });
  near.observe(art);

  breakpoints.add({
    desktop: '(min-width: 960px) and (min-height: 672px)',
    mobile: '(width < 960px), (height < 672px)',
    reduced: '(prefers-reduced-motion: reduce)',
  }, (context) => {
    const { desktop, reduced } = context.conditions ?? {};
    if (reduced) {
      progress = 1;
      sculpture?.setProgress(progress);
      return;
    }
    root.setAttribute('data-motion-ready', '');

    if (!root.hasAttribute('data-direct-arrival')) {
      const points = Array.from(root.querySelectorAll<HTMLElement>('[data-point]'));
      const timeline = gsap.timeline({
        defaults: { ease: 'power1.out' },
        scrollTrigger: {
          trigger: root,
          start: desktop ? 'top top' : 'top 70%',
          end: desktop ? () => `+=${Math.max(430, innerHeight * .72)}` : 'top 13%',
          pin: desktop ? stage : false,
          anticipatePin: desktop ? 1 : 0,
          scrub: true,
          onUpdate(self) {
            progress = self.progress;
            sculpture?.setProgress(progress);
            root.toggleAttribute('data-identity-revealed', progress > .65);
          },
        },
      });
      timeline
        .fromTo(stage, { '--room-light': .52 }, { '--room-light': 1, duration: .24 }, 0)
        .fromTo(stage, { '--portrait-opacity': .03, '--portrait-rise': '48px', '--portrait-scale': .93 },
          { '--portrait-opacity': 1, '--portrait-rise': '0px', '--portrait-scale': 1, duration: .35 }, .025)
        .fromTo(stage, { '--name-opacity': 0, '--name-rise': '28px' }, { '--name-opacity': 1, '--name-rise': '0px', duration: .32 }, .22)
        .fromTo(points, { '--marker-opacity': 0, '--marker-shift': '8px' },
          { '--marker-opacity': 1, '--marker-shift': '0px', duration: .15, stagger: .075 }, .49)
        .to(stage, { '--portrait-rise': '-9px', '--portrait-scale': .975, duration: .21, ease: 'none' }, .79);
    }

    for (const card of document.querySelectorAll<HTMLElement>('[data-work-card]')) {
      const visual = card.querySelector('[data-work-media]');
      if (!visual) continue;
      gsap.from(visual, {
        y: desktop ? 35 : 15,
        ease: 'none',
        scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 52%', scrub: true },
      });
    }

    return () => {
      root.removeAttribute('data-motion-ready');
      root.removeAttribute('data-identity-revealed');
    };
  });

  window.addEventListener('pagehide', (event) => {
    if (event.persisted) return;
    disposed = true;
    near.disconnect();
    breakpoints.revert();
    sculpture?.dispose();
    controller.abort();
  }, { signal });
}
