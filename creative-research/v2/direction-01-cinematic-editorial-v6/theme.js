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
      sunTint: [1, .85, .56],
      sunStrength: 1.38,
      hazeTint: [.78, .75, .49],
      hazeStrength: .55,
      ambient: 1.14,
      foliageTint: [.89, 1.08, .82],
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
    toggle.setAttribute('aria-pressed', String(current === 'light'));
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
    toggle.addEventListener('click', () => setTheme(nextTheme()));
    updateToggle();
    toggle.hidden = false;
  });
})();
