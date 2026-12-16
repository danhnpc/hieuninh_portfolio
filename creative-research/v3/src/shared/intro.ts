export function setupIntro(root: HTMLElement): void {
  const video = root.querySelector('video');
  const play = root.querySelector<HTMLButtonElement>('[data-intro-play]');
  const mute = root.querySelector<HTMLButtonElement>('[data-intro-mute]');
  const skip = root.querySelector<HTMLAnchorElement>('[data-intro-skip]');
  const status = root.querySelector<HTMLElement>('[data-intro-status]');
  const target = document.getElementById(root.dataset.target ?? '');
  if (!video || !video.dataset.source || !play || !mute || !skip || !status || !target) return;

  const source = video.dataset.source;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let height = root.offsetHeight;
  let distance = 0;
  let frame = 0;
  let pending = false;
  const startsAway = Boolean(location.hash || new URLSearchParams(location.search).has('point'));
  let canResume = !reduced.matches && !startsAway;
  let failed = false;
  let handedOff = false;
  let wantsPlayback = canResume;
  let lastMovement = -Infinity;
  let movedFromIntro = startsAway;

  function updateControls() {
    if (!video || !play || !mute) return;
    play.textContent = video.ended ? 'Replay Film' : video.paused ? 'Play Film' : 'Pause Film';
    mute.textContent = video.muted ? 'Unmute' : 'Mute';
  }

  function openIdentity(behavior: ScrollBehavior) {
    if (!target) return;
    handedOff = true;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior, block: 'start' });
  }

  async function requestPlay(manual = false) {
    if (!video || !status || failed || pending) return;
    pending = true;
    if (!video.getAttribute('src')) video.src = source;
    if (manual) {
      video.muted = false;
      status.textContent = '';
    }
    try {
      await video.play();
      if (distance >= 1 || document.hidden || !wantsPlayback) video.pause();
    } catch {
      if (!failed && distance < 1 && wantsPlayback && !document.hidden) {
        canResume = false;
        wantsPlayback = false;
        status.textContent = 'Press Play Film to start the opening.';
      }
    } finally {
      pending = false;
      updateControls();
    }
  }

  function updateScroll() {
    frame = 0;
    if (!video) return;
    distance = Math.max(0, Math.min(1, scrollY / height));
    const level = reduced.matches ? 1 : 1 - distance;
    root.style.setProperty('--opening-opacity', String(level));
    video.volume = level;
    if (distance >= 1 || document.hidden) video.pause();
    else if (canResume && wantsPlayback && video.paused && !video.ended) void requestPlay();
  }

  function queueScroll() {
    if (!frame) frame = requestAnimationFrame(updateScroll);
  }

  function recordInteraction() {
    lastMovement = performance.now();
  }

  play.hidden = false;
  mute.hidden = reduced.matches;

  play.addEventListener('click', () => {
    if (!video.paused) {
      wantsPlayback = false;
      video.pause();
      return;
    }
    wantsPlayback = true;
    canResume = true;
    mute.hidden = false;
    void requestPlay(true);
  }, options);
  mute.addEventListener('click', () => {
    video.muted = !video.muted;
    updateControls();
  }, options);
  skip.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.pushState(null, '', skip.hash);
    openIdentity(reduced.matches ? 'instant' : 'smooth');
  }, options);

  for (const name of ['play', 'pause', 'volumechange']) video.addEventListener(name, updateControls, options);
  video.addEventListener('timeupdate', () => {
    if (!Number.isFinite(video.duration)) return;
    root.style.setProperty('--film-progress', String(video.currentTime / video.duration));
    root.toggleAttribute('data-ending', video.duration - video.currentTime <= 3);
  }, options);
  video.addEventListener('error', () => {
    failed = true;
    canResume = false;
    play.hidden = true;
    mute.hidden = true;
    status.textContent = 'The opening film is unavailable. Skip to the portfolio.';
  }, options);
  video.addEventListener('ended', () => {
    wantsPlayback = false;
    updateControls();
    const active = document.activeElement;
    const interacting = active !== document.body && Boolean(active?.closest('a, button, input, summary, video[controls]'));
    if (!handedOff && !reduced.matches && !movedFromIntro && !interacting && document.visibilityState === 'visible'
      && scrollY < height * .5 && performance.now() - lastMovement > 2100) openIdentity('smooth');
  }, options);

  window.addEventListener('scroll', () => {
    recordInteraction();
    if (scrollY >= height * .5) movedFromIntro = true;
    queueScroll();
  }, { passive: true, ...options });
  for (const name of ['pointerdown', 'wheel', 'keydown']) {
    window.addEventListener(name, recordInteraction, { passive: true, ...options });
  }
  window.addEventListener('resize', () => {
    height = root.offsetHeight;
    queueScroll();
  }, options);
  document.addEventListener('visibilitychange', queueScroll, options);
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      wantsPlayback = false;
      canResume = false;
      video.pause();
    }
    queueScroll();
  }, options);

  updateScroll();
  window.addEventListener('pagehide', (event) => {
    if (event.persisted) {
      video.pause();
      return;
    }
    listeners.abort();
    cancelAnimationFrame(frame);
    video.pause();
  }, options);
  window.addEventListener('pageshow', queueScroll, options);
}
