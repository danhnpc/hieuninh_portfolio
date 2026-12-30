'use strict';

const newFilms = [
  {
    slug: 'fantasy-drama-ep-4',
    name: 'Fantasy Drama — Episode 4',
    type: 'AI',
    desc: 'An AI video edit that cuts from a confrontation in a dimly lit room to a chase through the streets.',
    file: 'AI VIDEO EDITOR/Final/EP 4(1).mp4'
  },
  {
    slug: 'they-broke-me-now-they-beg',
    name: 'They Broke Me, Now They Beg',
    type: 'AI',
    desc: 'Episode 9 of a vertical AI drama. Close-ups and reaction shots build tension during a public judgment.',
    file: 'AI VIDEO EDITOR/They Broke Me, Now They Beg/EP 9.mp4'
  },
  {
    slug: 'tsui-wah',
    name: 'Tsui Wah',
    desc: 'A restaurant reel that cuts between two diners, a cup of milk tea and a stolen bite.',
    file: 'CO Angency/20 Tsui Wah NovDec 2026 REELS/Nov POST 6 Food So Good, You’ll Sneak a Bite.mp4'
  },
  {
    slug: 'kafey-haus',
    name: 'Kafey Haus — This or That',
    desc: 'A split-screen reel puts tea and matcha affogato side by side, from the first scoop to the final pour.',
    file: 'CO Angency/Kafey Haus/Mar POST 8 This or That (Reel).mp4'
  },
  {
    slug: 'shopquantum',
    name: 'Shopquantum',
    desc: 'A short web animation showing how a chat request brings up product and order details.',
    file: 'Shopquantum web/GIF 5.mp4',
    landscape: true
  }
];
const projects = [
  ...newFilms.map(({file, landscape, ...project}) => ({
    type: 'project',
    ...project,
    thumb: {w: 1280, h: landscape ? 960 : 2276},
    videos: [{s: file, root: '../../../new-project/'}],
    images: []
  })),
  ...window.PORTFOLIO.projects
];
const asset = (path, root = window.ASSET_ROOT) => root + path.split('/').map(encodeURIComponent).join('/');
const archivePoster = project => `archive-thumbs/${project.slug}-1280.webp`;
const findProject = slug => projects.find(project => project.slug === slug);
const hero = document.querySelector('#home');
const scene = document.querySelector('.scene');
const works = document.querySelector('#works');
const archive = document.querySelector('#archive');
const projectDialog = document.querySelector('#project');
const lightbox = document.querySelector('#lightbox');
const motion = document.querySelector('#motion');
const systemMotion = matchMedia('(prefers-reduced-motion: reduce)');
const smallScreen = matchMedia('(max-width: 740px), (max-aspect-ratio: 4/5)');
const disciplines = [
  ['Design', 'From printed spreads to an augmented reality book.', 'afk-forever'],
  ['Video editing', 'Illustrated scenes cut to tell a story.', 'heoro'],
  ['AI art', 'A series of eleven AI-generated compositions.', 'ai-generated-art-1'],
  ['Photography', 'A collection of portraits and candid moments.', 'photo-project-1']
];
const features = [
  { slug: 'afk-forever', cover: 30, kind: 'Augmented reality book' },
  { slug: 'heoro', cover: 10, kind: 'Animated short' },
  { slug: 'tu-tu-final-animation', kind: '3D animation' }
];
const descriptions = {
  'afk-forever': 'An augmented reality book in 49 spreads.',
  'heoro': 'An animated short, from character sketches to the finished film.',
  'ai-generated-art-1': 'Eleven experiments with generative imagery.'
};

function artwork(item, alt = '') {
  const image = new Image(item.w, item.h);
  image.alt = alt;
  image.loading = 'lazy';
  image.decoding = 'async';
  image.src = asset(item.s);
  return image;
}

function setPoint(active) {
  document.querySelectorAll('.point').forEach(point => {
    point.querySelector('button').setAttribute('aria-expanded', point === active);
    point.querySelector('.note').hidden = point !== active;
  });
}

function buildPoints() {
  const group = document.querySelector('.points');
  disciplines.forEach(([label, copy, slug], index) => {
    const point = document.createElement('div');
    point.className = 'point';
    point.style.setProperty('--offset', (1.05 + index * .11) + 's');
    point.innerHTML = `
      <button aria-label="${label}" aria-expanded="false" aria-controls="note-${slug}">
        <b aria-hidden="true">0${index + 1}</b> ${label}<span class="leader"></span>
      </button>
      <div class="note" id="note-${slug}" data-title="${label}" hidden>
        <p>${copy}</p><a href="#/work/${slug}">View ${findProject(slug).name} ↗</a>
      </div>`;
    point.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') setPoint(point);
    });
    point.addEventListener('pointerleave', event => {
      if (event.pointerType === 'mouse' && !point.matches(':has(:focus-visible)')) setPoint(null);
    });
    point.querySelector('button').addEventListener('click', event => {
      const mouse = event.pointerType === 'mouse' && event.detail > 0;
      setPoint(mouse || point.querySelector('.note').hidden ? point : null);
    });
    point.addEventListener('focusout', event => {
      if (!point.contains(event.relatedTarget)) setPoint(null);
    });
    group.append(point);
  });
  document.addEventListener('pointerdown', event => {
    if (!group.contains(event.target)) setPoint(null);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const active = group.querySelector('[aria-expanded=true]');
    if (active && group.contains(document.activeElement)) active.focus();
    setPoint(null);
  });
}

function stopPreview(card) {
  const video = card.querySelector('video');
  card.classList.remove('playing');
  if (video) video.pause();
}

function buildFeatures() {
  const grid = works.querySelector('.features');
  features.forEach(({slug, cover, kind}) => {
    const project = findProject(slug);
    const card = document.createElement('a');
    card.href = '#/work/' + slug;
    card.className = 'feature';
    card.addEventListener('pointermove', reflect);
    card.addEventListener('pointerleave', resetReflection);
    card.addEventListener('pointercancel', resetReflection);
    card.innerHTML = `
      <span class="open-arrow" aria-hidden="true">↗</span>
      <div class="caption"><span class="kind">${kind}</span><h3>${project.name}</h3></div>`;
    card.prepend(cover ? artwork(project.images[cover - 1]) : archiveThumbnail(project));
    card.addEventListener('pointerenter', event => {
      if (!project.videos.length || event.pointerType !== 'mouse' || reduced || getComputedStyle(card.querySelector('.caption')).opacity !== '1') return;
      let preview = card.querySelector('video');
      if (!preview) {
        preview = document.createElement('video');
        preview.setAttribute('aria-hidden', 'true');
        preview.muted = true;
        preview.playsInline = true;
        preview.src = asset(project.videos[0].s, project.videos[0].root);
        preview.addEventListener('timeupdate', () => {
          if (preview.currentTime >= 4.5) stopPreview(card);
        });
        preview.addEventListener('ended', () => stopPreview(card));
        card.prepend(preview);
      }
      preview.currentTime = 0;
      preview.play().then(() => {
        if (!preview.paused) card.classList.add('playing');
      }).catch(() => stopPreview(card));
    });
    card.addEventListener('pointerleave', () => stopPreview(card));
    grid.append(card);
  });
}

let observer;
let reduced;
let preference;
try { preference = localStorage.getItem('forest-v6-motion'); } catch {}
function setupSequence() {
  observer?.disconnect();
  const cards = [...works.querySelectorAll('.feature')];
  cards.forEach(stopPreview);
  works.classList.toggle('animated', !reduced);
  if (reduced) return;

  function reveal(element, visible, delay) {
    element.style.setProperty('--delay', delay + 's');
    element.classList.toggle('visible', visible);
  }
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const card = entry.target;
      const show = entry.isIntersecting;
      const delay = smallScreen.matches ? .15 : .25 + cards.indexOf(card) * .18;
      reveal(card, show, delay);
      reveal(card.querySelector('img'), show, delay + .1);
      reveal(card.querySelector('.caption'), show, delay + .55);
      reveal(card.querySelector('.open-arrow'), show, delay + .45);
      if (!show) stopPreview(card);
    }
    reveal(works.querySelector('.more'), cards.some(card => card.classList.contains('visible')), .6);
  });
  cards.forEach(card => observer.observe(card));
}

let scrollFrame;
let previousY = 0;
function moveScene() {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    const y = Math.max(0, window.scrollY - hero.offsetTop);
    if (!reduced && (y <= window.innerHeight || previousY <= window.innerHeight)) {
      scene.style.setProperty('--drift', Math.min(y, window.innerHeight) * .16 + 'px');
    }
    previousY = y;
    scrollFrame = null;
  });
}
function applyMotion() {
  reduced = preference ? preference === 'reduce' : systemMotion.matches;
  document.documentElement.classList.toggle('rm', reduced);
  document.documentElement.classList.toggle('motion-enabled', !reduced);
  motion.setAttribute('aria-pressed', reduced);
  motion.querySelector('.motion-label').textContent = reduced ? 'Motion off' : 'Motion on';
  setupSequence();
  moveScene();
  window.dispatchEvent(new Event('portfolio-motion'));
}
motion.addEventListener('click', () => {
  preference = reduced ? 'full' : 'reduce';
  try { localStorage.setItem('forest-v6-motion', preference); } catch {}
  applyMotion();
});
systemMotion.addEventListener('change', applyMotion);
window.addEventListener('scroll', moveScene, { passive: true });

const filters = {
  All: () => true,
  Design: project => project.type === 'design',
  Video: project => project.videos.length > 0,
  'AI': project => project.type === 'AI',
  Photography: project => project.slug === 'photo-project-1'
};
const catalogue = archive.querySelector('.catalogue');

// Keep the existing Archive order independent of the project viewer.
// Keep older direct links available while curating the archive and its next/previous links.
const galleryOrder = [
  'fantasy-drama-ep-4', 'tu-tu-final-animation', 'tsui-wah', 'heoro',
  'ai-generated-art-1', 'afk-forever', 'they-broke-me-now-they-beg',
  'shopquantum', 'neopets-faeries-fragments', 'shegan', 'kafey-haus',
  'cupid', 'call-of-duty', 'photo-project-1', 'horse-racing-solitaire',
  'wedding-days', 'kien-tre'
].map(findProject);

function archiveThumbnail(project) {
  const {slug, thumb} = project;
  const image = new Image(thumb.w, thumb.h);
  image.alt = '';
  image.loading = 'lazy';
  image.decoding = 'async';
  image.sizes = 'auto, (max-width: 640px) 90vw, (max-width: 1100px) 45vw, min(41vw, 620px)';
  image.srcset = [720, 1280].map(width => `archive-thumbs/${slug}-${width}.webp ${width}w`).join(', ');
  image.src = thumb.s ? asset(thumb.s) : archivePoster(project);
  return image;
}
const cardReveals = new IntersectionObserver(entries => {
  let order = 0;
  for (const {target, isIntersecting} of entries) {
    if (!isIntersecting || !target.isConnected) continue;
    cardReveals.unobserve(target);
    target.style.setProperty('--delay', Math.min(order++, 3) * 110 + 'ms');
    target.classList.remove('waiting');
    if (!reduced && !target.matches(':focus-visible')) target.classList.add('arriving');
  }
}, {rootMargin: '0px 0px 36px'});
// A card that already appeared must stay visible when tabbing past it.
function finishReveal(event) {
  const card = event.target.closest('.catalogue a');
  if (!card) return;
  cardReveals.unobserve(card);
  card.classList.remove('waiting', 'arriving');
}
catalogue.addEventListener('animationend', finishReveal);
catalogue.addEventListener('animationcancel', finishReveal);
catalogue.addEventListener('focusin', finishReveal);

// Only the reflection tracks the pointer. The grid and caption stay aligned.
function reflect(event) {
  if (reduced || event.pointerType !== 'mouse') return;
  const link = event.currentTarget;
  const {clientX, clientY} = event;
  cancelAnimationFrame(link.glintFrame);
  link.glintFrame = requestAnimationFrame(() => {
    const rect = link.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    const glass = link.style;
    glass.setProperty('--glint-x', x * 100 + '%');
    glass.setProperty('--glint-y', y * 100 + '%');
  });
}
function resetReflection(event) {
  const link = event.currentTarget;
  cancelAnimationFrame(link.glintFrame);
  const glass = link.style;
  glass.removeProperty('--glint-x');
  glass.removeProperty('--glint-y');
}

function showArchive(filter) {
  const selected = Object.keys(filters).find(key => key.toLowerCase() === filter) || 'All';
  const choices = archive.querySelector('.filters');
  if (!choices.children.length) {
    for (const group of document.querySelectorAll('.filters')) {
      for (const key of Object.keys(filters)) {
        const link = document.createElement('a');
        link.href = '#/work' + (key === 'All' ? '' : '?filter=' + key.toLowerCase());
        link.textContent = key;
        group.append(link);
      }
    }
  }
  for (const link of choices.children) {
    if (link.textContent === selected) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  if (catalogue.dataset.filter === selected) return;
  catalogue.dataset.filter = selected;
  cardReveals.disconnect();
  catalogue.replaceChildren();
  galleryOrder.filter(filters[selected]).forEach(project => {
    const link = document.createElement('a');
    link.href = '#/work/' + project.slug;
    const glass = document.createElement('span');
    glass.className = 'archive-glass';
    const caption = document.createElement('span');
    caption.className = 'archive-label';
    caption.textContent = project.name;
    const art = document.createElement('span');
    art.className = 'archive-art';
    art.append(archiveThumbnail(project));
    glass.append(art, caption);
    if (project.slug === 'tu-tu-final-animation' || project.slug === 'afk-forever') {
      const tag = document.createElement('span');
      tag.className = 'archive-tag';
      tag.setAttribute('aria-hidden', 'true');
      tag.textContent = project.slug === 'tu-tu-final-animation' ? '3D' : 'Design';
      glass.append(tag);
    }
    link.append(glass);
    link.addEventListener('pointermove', reflect);
    link.addEventListener('pointerleave', resetReflection);
    link.addEventListener('pointercancel', resetReflection);
    link.classList.add('waiting');
    catalogue.append(link);
    cardReveals.observe(link);
  });
}

let currentProject;
let slide;
function showSlide(index) {
  const { images, name } = currentProject;
  slide = (index + images.length) % images.length;
  const image = artwork(images[slide], name + ' — image ' + (slide + 1));
  image.loading = 'eager';
  lightbox.querySelector('img').replaceWith(image);
  lightbox.querySelector('.bar span').textContent = (slide + 1) + ' / ' + images.length;
  if (!lightbox.open) lightbox.showModal();
}
lightbox.querySelector('.bar button').onclick = () => lightbox.close();
lightbox.querySelector('.viewer button:first-child').onclick = () => showSlide(slide - 1);
lightbox.querySelector('.viewer button:last-child').onclick = () => showSlide(slide + 1);
lightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') showSlide(slide + 1);
  if (event.key === 'ArrowLeft') showSlide(slide - 1);
});

function showProject(project) {
  currentProject = project;
  works.querySelectorAll('.feature').forEach(stopPreview);
  const article = projectDialog.querySelector('article');
  article.innerHTML = '<h2 id="project-title"></h2><p></p>';
  article.querySelector('h2').textContent = project.name;
  article.querySelector('p').textContent = descriptions[project.slug] || project.desc;
  project.videos.forEach((item, index) => {
    const film = document.createElement('video');
    film.controls = true;
    film.playsInline = true;
    film.preload = 'none';
    const poster = item.poster || project.thumb.s;
    film.poster = poster ? asset(poster) : archivePoster(project);
    film.src = asset(item.s, item.root);
    film.setAttribute('aria-label', project.name + ' — video ' + (index + 1));
    film.onplay = () => {
      article.querySelectorAll('video').forEach(other => {
        if (other !== film) other.pause();
      });
    };
    article.append(film);
  });
  const gallery = document.createElement('div');
  gallery.className = 'gallery';
  project.images.forEach((item, index) => {
    const button = document.createElement('button');
    button.setAttribute('aria-label', 'Enlarge image ' + (index + 1));
    button.append(artwork(item));
    button.onclick = () => showSlide(index);
    gallery.append(button);
  });
  article.append(gallery);
  const adjacent = projectDialog.querySelector('.adjacent');
  adjacent.replaceChildren();
  for (const direction of [-1, 1]) {
    const order = galleryOrder.includes(project) ? galleryOrder : projects;
    const next = order[(order.indexOf(project) + direction + order.length) % order.length];
    const link = document.createElement('a');
    link.href = '#/work/' + next.slug;
    link.textContent = direction < 0 ? '← ' + next.name : next.name + ' →';
    adjacent.append(link);
  }
  if (!projectDialog.open) projectDialog.showModal();
  projectDialog.scrollTop = 0;
  projectDialog.querySelector('button').focus({preventScroll: true});
}
const homeTitle = document.title;
let projectTrigger;
function route({initial = false, restore = false} = {}) {
  const [path, query] = location.hash.slice(2).split('?');
  const [key, slug] = path.split('/');
  const project = key === 'work' && findProject(slug);
  setPoint(null);
  if (lightbox.open) lightbox.close();
  if (project) {
    document.title = project.name + ' — Ninh Phan Quang Hiếu';
    showProject(project);
    return;
  }
  document.title = homeTitle;
  if (projectDialog.open) {
    projectDialog.close();
    projectDialog.querySelector('article').replaceChildren();
    if (restore && projectTrigger?.isConnected) {
      projectTrigger.focus({preventScroll: true});
      return;
    }
  }
  const section = key === 'work' ? 'archive' : key || 'origin';
  if (section === 'archive') showArchive(new URLSearchParams(query).get('filter'));
  const target = ['origin', 'works', 'archive', 'about', 'contact'].includes(section) ? document.getElementById(section) : hero;
  if (initial && target.id === 'origin') return;
  target.scrollIntoView({behavior: initial || reduced ? 'instant' : 'smooth'});
  if (!target.contains(document.activeElement)) target.focus({preventScroll: true});
}

// A project occupies one history entry, including when browsing adjacent projects.
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#/"]');
  if (!link || event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  const detail = link.hash.startsWith('#/work/');
  if (detail && !projectDialog.open) {
    // The callout link disappears on navigation. Return focus to its numbered control.
    projectTrigger = link.closest('.point')?.querySelector('button') || link;
  }
  const replace = projectDialog.open || link.hash === location.hash;
  const state = detail ? { fromPage: projectDialog.open ? history.state?.fromPage : true } : {};
  history[replace ? 'replaceState' : 'pushState'](state, '', link.hash);
  route();
});
function closeProject() {
  if (history.state?.fromPage) history.back();
  else {
    history.replaceState({}, '', '#/work');
    route({initial: true});
  }
}
projectDialog.querySelector('button').onclick = closeProject;
projectDialog.addEventListener('cancel', event => {
  event.preventDefault();
  closeProject();
});
window.addEventListener('popstate', () => route({restore: true}));
buildPoints();
buildFeatures();
showArchive();
applyMotion();
route({initial: true});
