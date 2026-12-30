(() => {
  'use strict';

  const key = 'forest-v6-theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  const browserColor = document.querySelector('meta[name="theme-color"]');
  const themes = {
    light: {
      name: 'Sunlit Forest',
      daylight: 1,
      background: '#22291b',
      sunTint: [1, .96, .86],
      sunStrength: 1.48,
      hazeTint: [.93, .91, .93],
      hazeStrength: .42,
      ambient: 1.14,
      foliageTint: [.73, 1.05, 1.02],
      pollenGold: [.91, .72, .39],
      pollenIvory: [1, .97, .84],
      pollenStrength: .61,
    },
    dark: {
      name: 'Moonlit Forest',
      daylight: 0,
      background: '#050b0d',
      sunTint: [.44, .68, .79],
      sunStrength: 1.18,
      hazeTint: [.26, .52, .58],
      hazeStrength: .66,
      ambient: .82,
      foliageTint: [.72, .98, .93],
      pollenGold: [1, .61, .18],
      pollenIvory: [1, .94, .78],
      pollenStrength: .88,
    },
  };
  let preference;
  try {
    const saved = localStorage.getItem(key);
    if (Object.hasOwn(themes, saved)) preference = saved;
  } catch {}

  let current;
  let toggle;
  const systemTheme = () => system.matches ? 'dark' : 'light';
  const nextTheme = () => current === 'light' ? 'dark' : 'light';
  function updateToggle() {
    if (!toggle) return;
    toggle.setAttribute('aria-pressed', String(current === 'dark'));
    toggle.title = 'Switch to ' + themes[nextTheme()].name;
  }
  function apply(theme) {
    if (theme === current) return;
    current = theme;
    root.dataset.theme = theme;
    browserColor.content = themes[theme].background;
    updateToggle();
    window.dispatchEvent(new Event('portfolio-theme'));
  }
  function setTheme(theme) {
    if (!Object.hasOwn(themes, theme)) return;
    preference = theme;
    try { localStorage.setItem(key, theme); } catch {}
    apply(theme);
  }

  function revealOrigin() {
    const rect = toggle.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))) + 2;
    return { origin: x + 'px ' + y + 'px', radius };
  }

  function renderTheme(target) {
    root.classList.add('theme-switching');
    setTheme(target);
    // Resolve the new glass and photo grades before the browser captures them.
    void root.offsetWidth;
    root.classList.remove('theme-switching');
  }

  async function revealPage(target, { origin, radius }, reduced, timing) {
    const transition = document.startViewTransition(() => renderTheme(target));
    await transition.ready;
    const frames = reduced
      ? [{ opacity: 0 }, { opacity: 1 }]
      : [{ clipPath: 'circle(0px at ' + origin + ')' },
         { clipPath: 'circle(' + radius + 'px at ' + origin + ')' }];
    root.animate(frames, { ...timing, pseudoElement: '::view-transition-new(root)' });
    await transition.finished;
  }

  // Keep the old page outside the growing aperture, including a still frame
  // from the live canvas. The real page underneath renders the new theme.
  async function revealFallback(target, { origin, radius }, reduced, timing) {
    const snapshot = document.createElement('div');
    snapshot.className = 'theme-snapshot';
    snapshot.dataset.theme = current;
    snapshot.inert = true;
    snapshot.setAttribute('aria-hidden', 'true');
    snapshot.style.setProperty('--origin', origin);
    for (const element of document.querySelectorAll('body > .woodland, body > header, body > main')) {
      const copy = element.cloneNode(true);
      if (copy.matches('main')) copy.style.top = -scrollY + 'px';
      const canvas = copy.querySelector('canvas');
      if (canvas) window.dispatchEvent(new CustomEvent('forest-snapshot', { detail: canvas }));
      snapshot.append(copy);
    }
    // Resolve lazy images in the visible viewport before the first paint.
    for (const image of snapshot.querySelectorAll('img')) {
      if (image.complete && image.naturalWidth) image.loading = 'eager';
    }
    const animations = document.getAnimations();
    document.body.append(snapshot);
    // Match the outgoing entrance animations at their current frame.
    for (const animation of snapshot.getAnimations({ subtree: true })) {
      const source = animations.find(item =>
        item.animationName === animation.animationName &&
        item.effect.target.isEqualNode(animation.effect.target));
      if (source) animation.currentTime = source.currentTime;
    }
    try {
      renderTheme(target);
      const frames = reduced
        ? [{ opacity: 1 }, { opacity: 0 }]
        : [{ '--reveal-radius': '0px' }, { '--reveal-radius': radius + 'px' }];
      await snapshot.animate(frames, timing).finished;
    } finally {
      snapshot.remove();
    }
  }

  let switching = false;
  let requested;
  async function switchTheme() {
    requested = (switching ? requested : current) === 'light' ? 'dark' : 'light';
    if (switching) return;
    switching = true;
    try {
      while (requested !== current) {
        const target = requested;
        const geometry = revealOrigin();
        const reduced = window.ForestTheme.reduceMotion;
        const timing = { duration: reduced ? 180 : 850, easing: 'cubic-bezier(.4,0,.2,1)' };
        try {
          if (document.startViewTransition) await revealPage(target, geometry, reduced, timing);
          else await revealFallback(target, geometry, reduced, timing);
        } catch {
          // A resize can cancel a native transition before its callback runs.
          if (current !== target) renderTheme(target);
        }
      }
    } finally {
      switching = false;
    }
  }

  window.ForestTheme = {
    get current() { return current; },
    get preference() { return preference; },
    get system() { return systemTheme(); },
    get config() { return themes[current]; },
    get reduceMotion() { return reducedMotion.matches || root.classList.contains('rm'); },
    setTheme,
  };
  apply(preference ?? systemTheme());
  system.addEventListener('change', () => {
    if (!preference) apply(systemTheme());
  });
  reducedMotion.addEventListener('change', () => {
    window.dispatchEvent(new Event('portfolio-theme-motion'));
  });
  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.querySelector('#theme-toggle');
    toggle.addEventListener('click', switchTheme);
    updateToggle();
    toggle.hidden = false;
  });
})();
