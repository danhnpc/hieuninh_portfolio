(function () {
  'use strict';

  var ROOT = '../../../Editable%20Portfolio%20Website_files/';
  var PH = 'placeholder – to be supplied by owner';

  function range(n, f) { var a = []; for (var i = 1; i <= n; i++) { a.push(f(i)); } return a; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function src(p) { return ROOT + p; }

  // Catalogue data: names, types and descriptions are verbatim from 00-shared-content-audit.md.
  // Media paths are the on-disk names (see content-fit-analysis.md, D-3, D-4, D-6).
  var PROJECTS = [
    { slug: 'afk-forever', name: 'AFK FOREVER', type: 'design', copy: 'AFK FOREVER - FINAL AR BOOK',
      thumb: 'Themenail/afk_forever.png', videos: ['Video/ARK.mp4'], poster: 'Themenail/afk_forever.png',
      stills: range(12, function (n) { return 'AFK/' + n + '.png'; }) },
    { slug: 'cupid', name: 'Cupid', type: 'design', copy: 'Cupid MV Lyrics',
      thumb: 'Themenail/Cupid.jpg', videos: ['Video/cupid.mp4'], poster: 'Themenail/Cupid.jpg',
      stills: range(17, function (n) { return 'Cupid/' + n + '.jpg'; }) },
    { slug: 'tu-tu-final-animation', name: 'TỪ TỪ FINAL ANIMATION', vi: true, type: 'design',
      copy: 'Video animation storytelling through art.',
      thumb: 'Themenail/tutu.png', videos: ['Video/tutu.mp4'], poster: 'Themenail/tutu.png', stills: [] },
    { slug: 'heoro', name: 'Heoro', type: 'design', copy: 'Video animation storytelling through art.',
      thumb: 'Heoro/1.jpg', videos: ['Video/heoro.mp4'], poster: 'Heoro/1.jpg',
      stills: range(15, function (n) { return 'Heoro/' + n + '.jpg'; }) },
    { slug: 'ai-generated-art-1', name: 'AI Generated Art #1', type: 'AI',
      copy: 'Stunning, creative AI-generated artwork pushing visual boundaries.',
      thumb: 'Themenail/ai-project-1.png', videos: [], poster: null,
      stills: range(11, function (n) { return 'AI/1/' + n + '.png'; }), uncropped: true },
    { slug: 'neopets-faeries-fragments', name: 'Neopets Faeries Fragments', type: 'AI',
      copy: "AI-crafted visuals reimagining Neopets: Faerie Fragments' magical world.",
      thumb: 'Themenail/neopets.jpg', videos: ['Neopets/1.mp4', 'Neopets/2.mp4', 'Neopets/3.mp4'], poster: 'Themenail/neopets.jpg',
      stills: ['Neopets/4.jpg', 'Neopets/5.jpg'] },
    { slug: 'call-of-duty', name: 'Call of Duty', type: 'AI',
      copy: "AI-enhanced visuals reimagining Call of Duty: Mobile's intense battles.",
      thumb: 'Themenail/cod.jpg', videos: ['COD/2.mp4'], poster: 'Themenail/cod.jpg', stills: ['COD/1.jpg'] },
    { slug: 'horse-racing-solitaire', name: 'Horse Racing Solitaire', type: 'AI',
      copy: 'AI-designed visuals for an immersive Horse Racing Solitaire game.',
      thumb: 'Themenail/horse.jpg', videos: ['Horse/1.mp4'], poster: 'Themenail/horse.jpg', stills: ['Horse/2.jpg'] },
    { slug: 'pmsg', name: 'PMSG', type: 'project',
      copy: 'PMSG - Premier design, supervision, and construction for bespoke interiors.',
      thumb: 'Themenail/pmsg.png', videos: ['Video/pmsg.mp4'], poster: 'Themenail/pmsg.png', stills: [] },
    { slug: 'wedding-days', name: 'Wedding Days', type: 'project', copy: "Capturing love's moments with elegant design.",
      thumb: 'Wedding/1.jpg', videos: ['Video/wedding.mp4'], poster: 'Wedding/1.jpg',
      stills: range(4, function (n) { return 'Wedding/' + n + '.jpg'; }) },
    { slug: 'bay-preschool', name: 'Bay Preschool', type: 'project', flag: true,
      copy: 'Presenting my work, skills and personal info.',
      thumb: 'Themenail/baypreschool.jpg', videos: ['Video/BayPreschool.mp4'], poster: 'Themenail/baypreschool.jpg',
      stills: ['BayPreschool/1.jpg', 'BayPreschool/2.jpg', 'BayPreschool/3.jpg', 'BayPreschool/5.jpg', 'BayPreschool/6.jpg'] },
    { slug: 'shegan', name: 'SHEGAN', type: 'project', copy: 'Vegan cosmetics designed for healing and natural beauty.',
      thumb: 'Themenail/shegan.png', videos: ['Video/shegan1.mp4', 'Video/shegan2.mp4', 'Video/shegan3.mp4'], poster: 'Themenail/shegan.png', stills: [] },
    { slug: 'photo-project-1', name: 'Photo Project #1', type: 'project',
      copy: 'Photography capturing unique, expressive moments.',
      thumb: 'Themenail/photo-1.jpg', videos: [], poster: null,
      stills: [
        'Photos/1/1.jpg', 'Photos/1/2.jpg', 'Photos/1/3.jpg', 'Photos/1/4.png', 'Photos/1/5.jpg',
        'Photos/1/6.jpg', 'Photos/1/7.jpg', 'Photos/1/8.jpg', 'Photos/1/9.jpg',
        'Photos/2/1.jpg', 'Photos/2/2.jpg', 'Photos/2/3.jpg', 'Photos/2/4.jpg', 'Photos/2/5.jpg'
      ], uncropped: true },
    { slug: 'kien-tre', name: 'Kiến Trẻ', vi: true, type: 'project',
      copy: 'Capturing joyful classroom moments for young learners.',
      thumb: 'Themenail/KienTre.jpg', videos: [], poster: null,
      stills: [
        'KienTre/1-min.jpg', 'KienTre/2-min.png', 'KienTre/3-min.jpg', 'KienTre/4-min.jpg', 'KienTre/5-min.jpg',
        'KienTre/6-min.png', 'KienTre/7-min.jpg', 'KienTre/8-min.jpg', 'KienTre/9-min.jpg',
        'KienTre/10-min.JPG', 'KienTre/11-min.jpg'
      ] }
  ];

  var HOME_FEATURED = ['afk-forever', 'heoro', 'ai-generated-art-1', 'photo-project-1'];
  var app, lb, lbList = [], lbIndex = 0, lastFocus = null, filter = 'all', current = null;

  function bySlug(s) { for (var i = 0; i < PROJECTS.length; i++) { if (PROJECTS[i].slug === s) { return PROJECTS[i]; } } return null; }
  function idx(p) { return PROJECTS.indexOf(p); }
  function titleClass(p) { return p.vi ? ' vi' : ''; }
  function flagNote(p) { return p.flag ? '<p class="note">Copy flagged in audit – to be replaced by owner</p>' : ''; }

  function tileHtml(p) {
    return '<li class="tile"><a href="#/work/' + p.slug + '">' +
      '<span class="frame"><img src="' + src(p.thumb) + '" alt="" loading="lazy"></span>' +
      '<span class="name' + titleClass(p) + '">' + esc(p.name) + '</span>' +
      '<span class="meta">' + esc(p.type) + '</span></a></li>';
  }

  function featuredHtml(p, i) {
    var size = i % 2 === 0 ? 'panel--large' : 'panel--small';
    return '<figure class="panel ' + size + '"><a href="#/work/' + p.slug + '">' +
      '<img src="' + src(p.thumb) + '" alt="" loading="lazy">' +
      '<figcaption><span class="title' + titleClass(p) + '">' + esc(p.name) + '</span><br>' +
      '<span class="meta">' + esc(p.copy) + '</span></figcaption></a></figure>';
  }

  function home() {
    var featured = HOME_FEATURED.map(bySlug).map(featuredHtml).join('');
    var archive = PROJECTS.map(function (p) {
      return '<li><a href="#/work/' + p.slug + '"><span class="' + titleClass(p).trim() + '">' + esc(p.name) + '</span></a></li>';
    }).join('');
    app.innerHTML =
      '<section class="hero" aria-labelledby="h-hero">' +
        '<p class="label">Hero statement – ' + PH + '</p>' +
        '<h1 id="h-hero" class="hero-title" tabindex="-1">Hero title – placeholder, to be supplied by owner</h1>' +
        '<p class="placeholder">Intro paragraph – ' + PH + '</p>' +
      '</section>' +
      '<section class="section" aria-labelledby="h-feat"><h2 id="h-feat">Featured works</h2>' +
        '<div class="featured">' + featured + '</div></section>' +
      '<section class="section" aria-labelledby="h-arch"><h2 id="h-arch">Archive</h2>' +
        '<ul class="archive-list">' + archive + '</ul>' +
        '<p><a href="#/work">All 14 projects</a></p></section>' +
      '<section class="section" aria-labelledby="h-cap"><h2 id="h-cap">Capabilities</h2>' +
        '<p class="placeholder">' + PH + '</p></section>' +
      '<section class="section" id="about" aria-labelledby="h-about"><h2 id="h-about">About</h2>' +
        '<p class="placeholder">' + PH + '</p></section>' +
      '<section class="section" id="contact" aria-labelledby="h-contact"><h2 id="h-contact">Contact</h2>' +
        '<p class="placeholder">Contact details – ' + PH + '</p></section>';
    focusHeading('h-hero');
  }

  function listing() {
    var types = ['all', 'design', 'AI', 'project'];
    var chips = types.map(function (t) {
      return '<li><button type="button" class="chip" data-filter="' + t + '" aria-pressed="' + (t === filter) + '">' +
        (t === 'all' ? 'All (14)' : esc(t) + ' (' + PROJECTS.filter(function (p) { return p.type === t; }).length + ')') + '</button></li>';
    }).join('');
    var list = PROJECTS.filter(function (p) { return filter === 'all' || p.type === filter; });
    app.innerHTML =
      '<section aria-labelledby="h-work">' +
        '<div class="listing-head"><h1 id="h-work" tabindex="-1">Work</h1>' +
        '<ul class="chips" aria-label="Filter by catalogue type">' + chips + '</ul></div>' +
        '<ul class="grid">' + list.map(tileHtml).join('') + '</ul>' +
      '</section>';
    focusHeading('h-work');
  }

  function factsHtml(p) {
    return '<dl class="facts">' +
      '<div><dt>Catalogue type</dt><dd>' + esc(p.type) + '</dd></div>' +
      '<div><dt>Role, client, year</dt><dd>' + PH + '</dd></div>' +
      '<div><dt>Credits</dt><dd>' + PH + '</dd></div>' +
      '</dl>';
  }

  function detail(p) {
    current = p;
    var motion = p.videos.length > 0;
    var i = idx(p);
    var prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
    var next = PROJECTS[(i + 1) % PROJECTS.length];
    var videos = p.videos.map(function (v, k) {
      return '<figure class="video" data-video="' + k + '"><button type="button" class="play" data-play="' + k + '" aria-label="Play video ' + (k + 1) + ' of ' + esc(p.name) + '">' +
        '<img src="' + src(p.poster) + '" alt="" loading="lazy" width="1280" height="720"><span class="play-label">Play video' + (p.videos.length > 1 ? ' ' + (k + 1) : '') + '</span></button></figure>';
    }).join('');
    var stills = p.stills.map(function (s, k) {
      return '<li><button type="button" data-still="' + k + '" aria-label="Open still ' + (k + 1) + ' of ' + esc(p.name) + '">' +
        '<img src="' + src(s) + '" alt="Still ' + (k + 1) + ' of ' + esc(p.name) + '" loading="lazy"></button></li>';
    }).join('');
    var body = '';
    if (motion) {
      body = '<div class="screen">' + '<div class="crumb"><a href="#/work">← Work</a></div>' +
        '<div class="detail-head"><p class="label">Motion-led</p><h1 class="' + titleClass(p).trim() + '" tabindex="-1">' + esc(p.name) + '</h1>' +
        '<p>' + esc(p.copy) + '</p>' + flagNote(p) + factsHtml(p) + '</div>' +
        videos + (p.stills.length ? '<h2>Stills</h2><ul class="still-large">' + stills + '</ul>' : '') +
        pager(prev, next) + '</div>';
    } else {
      body = '<div class="crumb"><a href="#/work">← Work</a></div>' +
        '<div class="detail-head"><p class="label">' + (p.uncropped ? 'Image-led' : 'Still-led') + '</p><h1 class="' + titleClass(p).trim() + '" tabindex="-1">' + esc(p.name) + '</h1>' +
        '<p>' + esc(p.copy) + '</p>' + flagNote(p) + factsHtml(p) + '</div>' +
        '<ul class="still-large">' + stills + '</ul>' + pager(prev, next);
    }
    app.innerHTML = body;
    focusHeading(null);
  }

  function pager(prev, next) {
    return '<nav class="pager" aria-label="Project navigation">' +
      '<a href="#/work/' + prev.slug + '" rel="prev">← ' + esc(prev.name) + '</a>' +
      '<a href="#/work/' + next.slug + '" rel="next">' + esc(next.name) + ' →</a></nav>';
  }

  function notFound() {
    app.innerHTML = '<h1 tabindex="-1">Not found</h1><p><a href="#/">Home</a></p>';
    focusHeading(null);
  }

  function focusHeading(id) {
    var el = id ? document.getElementById(id) : app.querySelector('h1');
    if (el) { el.focus({ preventScroll: false }); }
    window.scrollTo(0, 0);
  }

  function route() {
    var raw = location.hash.replace(/^#/, '') || '/';
    var anchor = '';
    var k = raw.indexOf('#');
    if (k > -1) { anchor = raw.slice(k + 1); raw = raw.slice(0, k) || '/'; }
    // Plain on-page anchors such as #app (skip link) only scroll; they do not re-render.
    if (raw.charAt(0) !== '/') {
      var plain = document.getElementById(raw);
      if (plain) { plain.scrollIntoView(); }
      return;
    }
    var m = raw.match(/^\/work\/([a-z0-9-]+)$/);
    if (raw === '/') { home(); }
    else if (raw === '/work') { listing(); }
    else if (m && bySlug(m[1])) { detail(bySlug(m[1])); }
    else { notFound(); }
    // Home sections (#/#about, #/#contact) scroll after the page renders.
    if (anchor) {
      var el = document.getElementById(anchor);
      if (el) { el.scrollIntoView(); }
    }
  }

  // Lightbox: native dialog. Esc closes (native), Left/Right move between stills.
  function openLightbox(list, i) {
    lastFocus = document.activeElement;
    lbList = list; lbIndex = i;
    showLb();
    lb.showModal();
    lb.querySelector('.lb-close').focus();
  }
  function showLb() {
    var img = lb.querySelector('img');
    img.src = lbList[lbIndex];
    img.alt = 'Still ' + (lbIndex + 1) + ' of ' + (current ? current.name : '');
    lb.querySelector('.lb-count').textContent = (lbIndex + 1) + ' / ' + lbList.length;
  }
  function stepLb(d) { lbIndex = (lbIndex + d + lbList.length) % lbList.length; showLb(); }

  function buildLightbox() {
    lb = document.createElement('dialog');
    lb.className = 'lb';
    lb.setAttribute('aria-label', 'Still viewer');
    lb.innerHTML = '<div class="lb-inner"><div class="lb-bar">' +
      '<button type="button" class="lb-prev" aria-label="Previous still">← Prev</button>' +
      '<span class="lb-count"></span>' +
      '<button type="button" class="lb-next" aria-label="Next still">Next →</button>' +
      '<button type="button" class="lb-close" aria-label="Close still viewer (Esc)">Close (Esc)</button></div>' +
      '<img alt=""></div>';
    document.body.appendChild(lb);
    lb.querySelector('.lb-prev').addEventListener('click', function () { stepLb(-1); });
    lb.querySelector('.lb-next').addEventListener('click', function () { stepLb(1); });
    lb.querySelector('.lb-close').addEventListener('click', function () { lb.close(); });
    lb.addEventListener('close', function () { if (lastFocus) { lastFocus.focus(); } });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepLb(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); stepLb(1); }
    });
  }

  // Click-to-play: the video is only created on an explicit click, with preload none and controls.
  function startVideo(btn, k) {
    var p = current;
    var wrap = btn.parentNode;
    var v = document.createElement('video');
    v.controls = true;
    v.preload = 'none';
    v.playsInline = true;
    v.poster = src(p.poster);
    v.setAttribute('aria-label', 'Video ' + (k + 1) + ' of ' + p.name);
    var s = document.createElement('source');
    s.src = src(p.videos[k]);
    s.type = 'video/mp4';
    v.appendChild(s);
    v.textContent = 'Your browser cannot play this video. Catalogue file: ' + p.videos[k];
    wrap.innerHTML = '';
    wrap.appendChild(v);
    v.play().catch(function () { /* user can press the native control */ });
  }

  function init() {
    app = document.getElementById('app');
    buildLightbox();
    window.addEventListener('hashchange', route);
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-filter],[data-play],[data-still]');
      if (!t) { return; }
      if (t.hasAttribute('data-filter')) {
        filter = t.getAttribute('data-filter');
        listing();
        var again = app.querySelector('[data-filter="' + filter + '"]');
        if (again) { again.focus(); }
      } else if (t.hasAttribute('data-play')) {
        startVideo(t, Number(t.getAttribute('data-play')));
      } else if (t.hasAttribute('data-still')) {
        openLightbox(current.stills.map(src), Number(t.getAttribute('data-still')));
      }
    });
    route();
  }

  init();
})();
