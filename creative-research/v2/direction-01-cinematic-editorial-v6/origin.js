(() => {
  'use strict';

  const opening = document.getElementById('origin');
  const stage = opening.querySelector('.origin-stage');
  const video = opening.querySelector('video');
  const toggle = opening.querySelector('.origin-toggle');
  const hero = document.querySelector('#home .hero');
  const header = document.querySelector('header');
  const woodland = document.querySelector('.woodland');
  let resumeOnReturn = false;
  let volume = 1;
  let gain;

  function updateButton() {
    toggle.classList.toggle('playing', !video.paused);
    toggle.setAttribute('aria-label', video.paused ? 'Play My Origin with sound' : 'Pause My Origin');
  }

  function setVolume(value) {
    volume = value;
    if (gain) {
      gain.gain.setTargetAtTime(value, gain.context.currentTime, .02);
    } else {
      video.volume = value;
    }
  }

  function play() {
    // The browser may require another gesture after an interruption.
    video.play().catch(updateButton);
  }

  toggle.addEventListener('click', () => {
    if (!video.paused) {
      video.pause();
      return;
    }
    // Use a gain node on devices that lock the media volume.
    if (!gain && window.AudioContext && location.protocol !== 'file:') {
      video.volume = .5;
      if (video.volume !== .5) {
        const context = new AudioContext();
        gain = context.createGain();
        context.createMediaElementSource(video).connect(gain).connect(context.destination);
      }
    }
    gain?.context.resume();
    setVolume(volume);
    video.muted = false;
    play();
  });
  video.addEventListener('play', updateButton);
  // Keep the introductory copy off the film's own titles, even when paused.
  video.addEventListener('playing', () => stage.classList.add('started'), { once: true });
  video.addEventListener('pause', updateButton);
  video.addEventListener('error', () => { toggle.hidden = true; });
  toggle.hidden = Boolean(video.error);

  if (!window.ForestLib) return;
  const { gsap, ScrollTrigger } = window.ForestLib;
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('cinematic');

  // Follow the film's two zooms on phones. On laptops favor the side with the titles.
  gsap.matchMedia().add({
    narrow: '(max-aspect-ratio: 4/3)',
    cropped: '(max-aspect-ratio: 16/9)',
  }, ({ conditions: { narrow } }) => {
    const crop = gsap.timeline({ paused: true, defaults: { ease: 'sine.inOut', duration: 1.4 } });
    if (narrow) {
      crop.fromTo(video, { objectPosition: '33% 50%' }, { objectPosition: '58% 50%' });
    }
    crop.to(video, { objectPosition: narrow ? '25% 50%' : '60% 78%' }, 4.55);
    const followMap = () => crop.time(video.currentTime);
    const start = () => gsap.ticker.add(followMap);
    const stop = () => gsap.ticker.remove(followMap);
    video.addEventListener('play', start);
    video.addEventListener('pause', stop);
    followMap();
    if (!video.paused) start();
    return () => {
      stop();
      video.removeEventListener('play', start);
      video.removeEventListener('pause', stop);
    };
  });

  function syncPlayback(level) {
    if (volume !== level) setVolume(level);
    if (!level && !video.paused) {
      resumeOnReturn = true;
      video.pause();
    } else if (level && resumeOnReturn) {
      resumeOnReturn = false;
      play();
    }
  }

  function buildEntrance(reduced) {
    const exit = reduced ? .45 : .22;
    const reveal = gsap.timeline({ paused: true, defaults: { ease: 'sine.inOut' } });
    reveal.fromTo(stage, { autoAlpha: 1, scale: 1 },
      { autoAlpha: 0, scale: reduced ? 1 : .96, duration: exit, ease: 'none' }, 0);

    if (reduced) {
      reveal.fromTo(header, { autoAlpha: 1 }, { autoAlpha: 0, duration: exit, ease: 'none' }, 0)
        .fromTo([hero, woodland, header], { autoAlpha: 0 },
          { autoAlpha: 1, duration: 1 - exit, ease: 'none', immediateRender: false }, exit);
      reveal.set([hero, woodland], { autoAlpha: 0 }, 0);
    } else {
      // One unit is the full scroll distance. Leave a short beat of bare canvas.
      reveal
        .fromTo(header, { autoAlpha: 1, y: 0 },
          { autoAlpha: 0, y: '-12svh', duration: exit, ease: 'sine.in' }, 0)
        .to(header, { autoAlpha: 1, y: 0, duration: .17 }, .27)
        .fromTo(hero, { opacity: 0 }, { opacity: 1, duration: .08 }, .27)
        .fromTo('#name span', { autoAlpha: 0, xPercent: -105 },
          { autoAlpha: 1, xPercent: 0, duration: .22 }, .34)
        .fromTo('#name em', { autoAlpha: 0, xPercent: 105 },
          { autoAlpha: 1, xPercent: 0, duration: .22 }, .39)
        .fromTo('.portrait', { autoAlpha: 0, x: 0, xPercent: -50, yPercent: 48 },
          { autoAlpha: 1, yPercent: 0, duration: .25 }, .48)
        .fromTo(woodland, { autoAlpha: 0 },
          { autoAlpha: 1, duration: .29, ease: 'sine.inOut' }, .56)
        .fromTo('.point', { autoAlpha: 0 },
          { autoAlpha: 1, duration: .14, stagger: .025, ease: 'sine.inOut' }, .75)
        .fromTo('.hero-base', { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: .18 }, .82);
    }

    // Audio follows the actual playhead in both directions.
    function sync() {
      syncPlayback(Math.max(0, 1 - reveal.time() / exit));
    }
    reveal.eventCallback('onUpdate', sync);
    let travel;
    const trigger = ScrollTrigger.create({
      trigger: opening,
      start: 'top top',
      end: 'bottom top',
      animation: reveal,
      scrub: true,
      snap: {
        // Let touch, keyboard and scrollbar input settle after release.
        snapTo: (progress, self) => travel ? progress : self.direction > 0 ? 1 : 0,
        directional: true,
        inertia: false,
        delay: .08,
        duration: reduced ? .25 : { min: .38, max: .9 },
        ease: 'sine.inOut',
      },
      onRefresh: sync,
    });

    // Start the wheel transition immediately. A trackpad burst shares one
    // tween, and a reversal starts from the current position.
    function moveWheel(event) {
      if (event.ctrlKey || !event.deltaY || !event.cancelable) return;
      const end = trigger.end;
      const y = window.scrollY;
      const down = event.deltaY > 0;
      if (y > end || (!travel && (down ? y >= end : y <= 0))) return;
      if (document.querySelector('dialog[open]')) return;
      event.preventDefault();
      const destination = down ? 1 : 0;
      if (travel?.vars.progress === destination) return;
      cancelTravel();
      const snapTween = trigger.getTween(true);
      if (snapTween) snapTween.kill();
      const position = { progress: y / end };
      const distance = Math.abs(destination - position.progress);
      if (!distance) return;
      travel = gsap.to(position, {
        progress: destination,
        duration: reduced ? .25 : .25 + .95 * Math.sqrt(distance),
        ease: 'sine.inOut',
        onUpdate: () => {
          trigger.scroll(Math.round(position.progress * trigger.end));
          trigger.update();
        },
        onComplete: () => { travel = null; },
      });
    }
    function cancelTravel() {
      travel?.kill();
      travel = null;
    }
    function interrupt(event) {
      if (!travel) return;
      if (event.type === 'keydown') {
        const scrollKeys = ['Home', 'End', 'PageUp', 'PageDown', 'ArrowUp', 'ArrowDown', ' '];
        if (scrollKeys.includes(event.key)) cancelTravel();
      } else if (event.target === document.documentElement || event.target.closest('a[href^="#/"]')) {
        cancelTravel();
      }
    }
    window.addEventListener('wheel', moveWheel, { passive: false });
    window.addEventListener('pointerdown', interrupt);
    window.addEventListener('keydown', interrupt);
    return () => {
      cancelTravel();
      window.removeEventListener('wheel', moveWheel);
      window.removeEventListener('pointerdown', interrupt);
      window.removeEventListener('keydown', interrupt);
    };
  }

  let entrance, reducedMotion;
  function applyMotion() {
    const reduced = window.ForestTheme.reduceMotion;
    if (reduced === reducedMotion) return;
    reducedMotion = reduced;
    entrance?.revert();
    entrance = gsap.context(() => buildEntrance(reduced));
  }
  applyMotion();
  window.addEventListener('portfolio-motion', applyMotion);
  window.addEventListener('portfolio-theme-motion', applyMotion);
})();
