/* Direction 01 V2 app: hash router, pages, archive filters, media player,
   gallery viewers, lightbox, motion preference. No build step, file:// safe. */
(function () {
  'use strict';
  var PF = window.PORTFOLIO, P = PF.projects, A = window.A;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function bySlug(s) { return P.filter(function (p) { return p.slug === s; })[0]; }
  /* Prototype scope: only these three projects have detail pages. The other eleven are thumbnail-only samples. */
  var BUILT = ['afk-forever', 'heoro', 'ai-generated-art-1'];
  var B = BUILT.map(function (s) { return bySlug(s); });
  function isBuilt(p) { return BUILT.indexOf(p.slug) >= 0; }
  function idx(p) { return P.indexOf(p); }
  var SAMPLE = 'Sample only, no detail in prototype';
  function cat(p) { return p.type === 'design' ? 'design' : p.type === 'AI' ? 'ai' : p.slug === 'photo-project-1' ? 'photo' : 'other'; }
  var CAT_LABEL = { design: 'Design', ai: 'AI', photo: 'Photography', other: 'Other projects' };
  function typeLabel(p) { return p.type === 'project' ? (p.slug === 'photo-project-1' ? 'Photography' : 'Project') : p.type === 'design' ? 'Design' : 'AI'; }
  function hasVideo(p) { return p.videos.length > 0; }
  function img(it, o) {
    o = o || {};
    return '<img src="' + A(it.s) + '" width="' + it.w + '" height="' + it.h + '" alt="' + esc(o.alt || '') + '"' + (o.eager ? '' : ' loading="lazy"') + ' decoding="async">';
  }
  function mediaLine(p) {
    var a = [];
    if (p.videos.length) a.push(p.videos.length + (p.videos.length > 1 ? ' videos' : ' video'));
    if (p.images.length) a.push(p.images.length + (p.images.length > 1 ? ' stills' : ' still'));
    return a.join(' + ');
  }
  var ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
    vol: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9zM15.5 8.5a5 5 0 010 7l-1.4-1.4a3 3 0 000-4.2zM18 6a8.5 8.5 0 010 12l-1.4-1.4a6.5 6.5 0 000-9.2z"/></svg>',
    mute: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9zM16 9.4l1.4-1.4 2.6 2.6L22.6 8 24 9.4 21.4 12 24 14.6 22.6 16 20 13.4 17.4 16 16 14.6 18.6 12z"/></svg>',
    fs: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v2H6v4H4zM14 4h6v6h-2V6h-4zM4 14h2v4h4v2H4zM18 14h2v6h-6v-2h4z"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  /* ---------------- motion preference ---------------- */
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var userRM = null;
  try { var s = localStorage.getItem('d01-rm'); if (s !== null) userRM = s === '1'; } catch (e) {}
  function rm() { return userRM === null ? mq.matches : userRM; }
  function applyRM() {
    document.documentElement.classList.toggle('rm', rm());
    $$('[data-rm-toggle]').forEach(function (b) { b.setAttribute('aria-pressed', rm() ? 'true' : 'false'); b.textContent = rm() ? 'Motion: reduced' : 'Reduce motion'; });
    if (liveReveal) { onScroll(true); }
  }
  mq.addEventListener && mq.addEventListener('change', function () { if (userRM === null) applyRM(); });
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-rm-toggle]');
    if (!t) return;
    userRM = !rm();
    try { localStorage.setItem('d01-rm', userRM ? '1' : '0'); } catch (er) {}
    applyRM();
  });

  /* ---------------- Lightbox (focus trap, arrows, Esc, focus return) ---------------- */
  var LB = (function () {
    var el = document.createElement('div');
    el.className = 'lb'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Image viewer');
    el.innerHTML = '<div class="lb__top"><span class="lb__count" aria-live="polite"></span><button type="button" class="lb__close">Close (Esc)</button></div>' +
      '<div class="lb__img"><button type="button" class="lb__nav p" aria-label="Previous image">' + ICON.prev + '</button><img alt=""><button type="button" class="lb__nav n" aria-label="Next image">' + ICON.next + '</button></div>' +
      '<div class="lb__bot"><span class="lb__cap"></span><span class="mono">Arrows to browse</span></div>';
    document.body.appendChild(el);
    var items = [], i = 0, ret = null, title = '';
    function show() {
      var it = items[i], im = $('img', el);
      var clone = im.cloneNode(false); clone.src = A(it.s); clone.width = it.w; clone.height = it.h; clone.alt = title + ', image ' + (i + 1) + ' of ' + items.length;
      im.replaceWith(clone);
      $('.lb__count', el).textContent = pad(i + 1) + ' / ' + pad(items.length);
      $('.lb__cap', el).textContent = title;
    }
    function go(d) { i = (i + d + items.length) % items.length; show(); if (LB.onChange) LB.onChange(i); }
    function focusables() { return $$('button', el).filter(function (b) { return b.offsetParent !== null; }); }
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { close(); }
      else if (e.key === 'ArrowRight') { go(1); e.preventDefault(); }
      else if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); }
      else if (e.key === 'Tab') {
        var f = focusables(), a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { z.focus(); e.preventDefault(); }
        else if (!e.shiftKey && document.activeElement === z) { a.focus(); e.preventDefault(); }
      }
    });
    el.addEventListener('click', function (e) {
      if (e.target.closest('.p')) go(-1); else if (e.target.closest('.n')) go(1);
      else if (e.target.closest('.lb__close')) close();
      else if (e.target === $('.lb__img', el)) close();
    });
    function open(list, start, trigger, t) {
      items = list; i = start; ret = trigger; title = t || '';
      el.classList.add('open'); document.body.style.overflow = 'hidden';
      $$('main,header,footer').forEach(function (n) { n.inert = true; });
      show(); $('.lb__close', el).focus();
    }
    function close() {
      el.classList.remove('open'); document.body.style.overflow = '';
      $$('main,header,footer').forEach(function (n) { n.inert = false; });
      if (ret && ret.isConnected) ret.focus();
    }
    return { open: open, close: close, isOpen: function () { return el.classList.contains('open'); }, onChange: null };
  })();

  /* ---------------- Player ---------------- */
  function fmt(t) { if (!isFinite(t)) return '--:--'; var m = Math.floor(t / 60), s = Math.floor(t % 60); return pad(m) + ':' + pad(s); }
  function playerHTML(p, n) {
    var v = p.videos[n];
    return '<div class="player" data-player>' +
      '<video preload="none" muted playsinline poster="' + A(v.poster) + '" aria-label="' + esc(p.name) + ' video ' + (n + 1) + '"><source src="' + A(v.s) + '" type="video/mp4"></video>' +
      '<button type="button" class="player__big" data-act="play" aria-label="Play video">' + ICON.play.replace('<svg', '<svg width="34" height="34" fill="currentColor"') + '</button>' +
      '<div class="player__ctl" role="group" aria-label="Video controls">' +
      '<button type="button" class="pbtn" data-act="play" aria-label="Play">' + ICON.play + '</button>' +
      '<span class="ptime" data-time>00:00 / --:--</span>' +
      '<input type="range" class="pscrub" min="0" max="1000" step="1" value="0" aria-label="Seek" disabled>' +
      '<button type="button" class="pbtn" data-act="mute" aria-pressed="true" aria-label="Unmute">' + ICON.mute + '</button>' +
      '<button type="button" class="pbtn" data-act="fs" aria-label="Fullscreen">' + ICON.fs + '</button>' +
      '</div><p class="vh" data-status role="status"></p></div>';
  }
  function initPlayer(root) {
    var v = $('video', root), scrub = $('.pscrub', root), time = $('[data-time]', root), status = $('[data-status]', root);
    var playBtns = $$('[data-act="play"]', root), mute = $('[data-act="mute"]', root);
    function toggle() { if (v.paused) { status.textContent = 'Loading video'; var pr = v.play(); if (pr && pr.catch) pr.catch(function () { status.textContent = 'Playback could not start'; }); } else v.pause(); }
    function paintPlay() {
      var pl = !v.paused;
      root.classList.toggle('playing', pl);
      $('.pbtn[data-act="play"]', root).innerHTML = pl ? ICON.pause : ICON.play;
      playBtns.forEach(function (b) { b.setAttribute('aria-label', pl ? 'Pause' : 'Play'); });
    }
    function paintTime() {
      var d = v.duration, c = v.currentTime;
      time.textContent = fmt(c) + ' / ' + fmt(d);
      if (isFinite(d) && d > 0) { var r = c / d * 1000; scrub.value = r; scrub.style.setProperty('--v', (r / 10) + '%'); scrub.setAttribute('aria-valuetext', fmt(c) + ' of ' + fmt(d)); }
    }
    playBtns.forEach(function (b) { b.addEventListener('click', toggle); });
    v.addEventListener('click', toggle);
    v.addEventListener('play', paintPlay); v.addEventListener('pause', paintPlay); v.addEventListener('ended', paintPlay);
    v.addEventListener('playing', function () { status.textContent = 'Playing'; });
    v.addEventListener('loadedmetadata', function () { scrub.disabled = false; paintTime(); });
    v.addEventListener('timeupdate', paintTime);
    v.addEventListener('waiting', function () { time.textContent = 'Buffering'; });
    v.addEventListener('error', function () { status.textContent = 'This video file could not be loaded.'; time.textContent = 'Unavailable'; });
    scrub.addEventListener('input', function () { if (isFinite(v.duration)) { v.currentTime = scrub.value / 1000 * v.duration; paintTime(); } });
    mute.addEventListener('click', function () {
      v.muted = !v.muted;
      mute.setAttribute('aria-pressed', v.muted ? 'true' : 'false');
      mute.setAttribute('aria-label', v.muted ? 'Unmute' : 'Mute');
      mute.innerHTML = v.muted ? ICON.mute : ICON.vol;
    });
    $('[data-act="fs"]', root).addEventListener('click', function () {
      if (document.fullscreenElement) document.exitFullscreen(); else if (root.requestFullscreen) root.requestFullscreen();
    });
    root.addEventListener('keydown', function (e) {
      if (e.target.matches('input')) return;
      if (e.key === 'k' || e.key === 'K') { toggle(); e.preventDefault(); }
      else if (e.key === 'm' || e.key === 'M') mute.click();
      else if (e.key === 'f' || e.key === 'F') $('[data-act="fs"]', root).click();
    });
  }
  function mountPlayers(p, holder) {
    var cur = 0;
    function draw(n) {
      cur = n;
      var old = $('[data-player] video', holder); if (old) { old.pause(); }
      var box = $('.pbox', holder); box.innerHTML = playerHTML(p, n); initPlayer($('[data-player]', box));
      $$('.vtab', holder).forEach(function (t, i) { t.setAttribute('aria-pressed', i === n ? 'true' : 'false'); });
    }
    holder.innerHTML = '<div class="pbox"></div>' + (p.videos.length > 1 ? '<div class="vtabs" role="group" aria-label="Choose video">' + p.videos.map(function (_, i) { return '<button type="button" class="vtab" aria-pressed="false">Video ' + pad(i + 1) + '</button>'; }).join('') + '</div>' : '');
    $$('.vtab', holder).forEach(function (t, i) { t.addEventListener('click', function () { draw(i); }); });
    draw(0);
  }

  /* ---------------- Gallery viewer (large image + strip), used by AFK frames and AI ---------------- */
  function viewerHTML(p, o) {
    var strip = '<div class="strip' + (o.tall ? ' strip--tall' : '') + '" role="group" aria-label="' + esc(o.stripLabel) + '">' +
      p.images.map(function (it, i) { return '<button type="button" data-i="' + i + '" aria-label="' + esc(o.noun) + ' ' + (i + 1) + '" aria-current="false">' + img(it) + '<span class="no">' + pad(i + 1) + '</span></button>'; }).join('') + '</div>';
    return '<div class="viewer" data-viewer tabindex="-1">' +
      '<div class="viewer__stage"><button type="button" class="viewer__btn" aria-label="Open ' + esc(o.noun) + ' full screen">' + img(p.images[0], { alt: esc(p.name) + ', ' + o.noun + ' 1 of ' + p.images.length, eager: true }) + '</button></div>' +
      '<div class="viewer__bar"><span class="v-count" aria-live="polite">' + o.noun + ' 01 / ' + pad(p.images.length) + '</span>' +
      '<span class="grp"><button type="button" class="vb" data-d="-1" aria-label="Previous ' + o.noun + '">' + ICON.prev + '</button><button type="button" class="vb" data-d="1" aria-label="Next ' + o.noun + '">' + ICON.next + '</button></span></div></div>' + (o.stripInside ? '' : strip);
  }
  function initViewer(root, p, o) {
    var cur = 0, v = $('[data-viewer]', root);
    function set(i, scroll) {
      cur = (i + p.images.length) % p.images.length;
      var b = $('.viewer__btn', v), im = $('img', b), it = p.images[cur];
      var n = im.cloneNode(false); n.src = A(it.s); n.width = it.w; n.height = it.h; n.alt = p.name + ', ' + o.noun + ' ' + (cur + 1) + ' of ' + p.images.length; n.removeAttribute('loading');
      im.replaceWith(n);
      $('.v-count', v).textContent = o.noun + ' ' + pad(cur + 1) + ' / ' + pad(p.images.length);
      $$(o.thumbSel, root).forEach(function (t, i) { t.setAttribute('aria-current', i === cur ? 'true' : 'false'); });
      var t = $$(o.thumbSel, root)[cur];
      if (t && scroll && t.parentNode.scrollWidth > t.parentNode.clientWidth) t.parentNode.scrollTo({ left: t.offsetLeft - t.parentNode.clientWidth / 2 + t.clientWidth / 2, behavior: rm() ? 'auto' : 'smooth' });
    }
    root.addEventListener('click', function (e) {
      var d = e.target.closest('.vb'); if (d && v.contains(d)) { set(cur + Number(d.dataset.d), true); return; }
      var t = e.target.closest(o.thumbSel); if (t) { set(Number(t.dataset.i), true); return; }
      var big = e.target.closest('.viewer__btn');
      if (big) { LB.open(p.images, cur, big, p.name); LB.onChange = function (i) { set(i, true); }; }
    });
    root.addEventListener('keydown', function (e) {
      if (LB.isOpen()) return;
      if (e.key === 'ArrowRight') { set(cur + 1, true); e.preventDefault(); } else if (e.key === 'ArrowLeft') { set(cur - 1, true); e.preventDefault(); }
    });
    set(0, false);
  }

  /* ---------------- Page chunks ---------------- */
  function prevNext(p) {
    var i = B.indexOf(p), a = B[(i + B.length - 1) % B.length], b = B[(i + 1) % B.length];
    return '<nav class="pn" aria-label="More projects"><a href="#/work/' + a.slug + '"><small>Previous project / ' + pad(B.indexOf(a) + 1) + '</small><b>' + esc(a.name) + '</b></a><a href="#/work/' + b.slug + '"><small>Next project / ' + pad(B.indexOf(b) + 1) + '</small><b>' + esc(b.name) + '</b></a></nav>';
  }
  function crumbs(p) {
    return '<div class="crumbs"><a href="#/work" class="d-back">&larr; Archive</a><span aria-hidden="true">/</span><span>' + pad(B.indexOf(p) + 1) + ' of ' + pad(B.length) + ' built</span></div>';
  }
  function heroHead(p, extra) {
    return '<header class="d-hero"><div class="wrap">' + crumbs(p) +
      '<h1 id="page-h" tabindex="-1" class="' + (p.name.length > 16 ? 'long' : '') + '">' + esc(p.name) + '</h1>' +
      '<div class="d-hero__row"><p>' + esc(p.desc) + '</p><dl class="dl"><dt>Catalogue type</dt><dd>' + esc(p.type) + '</dd><dt>Media</dt><dd>' + esc(mediaLine(p)) + '</dd>' + (extra || '') + '</dl></div>' +
      (p.note ? '<p class="ph" style="margin-top:1.4rem;max-width:52ch">' + esc(p.note) + '</p>' : '') + '</div></header>';
  }
  function specHTML(p) {
    return '<section class="d-sec"><div class="wrap"><div class="eyebrow">Project facts</div><h2>What the catalogue <em>states</em></h2><div class="spec">' +
      '<div><h3>Catalogue</h3><p>' + esc(p.desc) + '</p><p class="muted" style="margin-top:.5rem">Type: ' + esc(p.type) + '. Media: ' + esc(mediaLine(p)) + '.</p></div>' +
      '<div><h3>Role, client, year</h3><p class="ph">Not stated in catalogue. Placeholder: to be supplied by owner.</p></div>' +
      '<div><h3>Credits and captions</h3><p class="ph">Placeholder: to be supplied by owner. No credits are invented.</p></div></div></div></section>';
  }

  function pageAFK(p) {
    var h = heroHead(p);
    return '<div class="page dark">' + h +
      '<section class="wrap" aria-label="Video"><div data-players></div>' +
      '<div class="pmeta"><span>Muted by default. Press play to load the file (20 MB, not preloaded).</span><span class="ph">Captions track and credits: placeholder, to be supplied by owner</span></div></section>' +
      '<section class="frames" id="frames"><div class="wrap"><div class="eyebrow">Frame sequence</div><h2>Forty-nine <em>pages</em>, one spread at a time</h2>' +
      '<p class="muted" style="max-width:56ch;margin-bottom:1.6rem">Frames AFK/1 to AFK/49 from the catalogue, shown uncropped. Use the arrows, the filmstrip, or the left and right keys; click the spread for full screen.</p>' +
      '<div data-frames>' + viewerHTML(p, { noun: 'Frame', stripLabel: 'Frame filmstrip' }) + '</div></div></section>' +
      specHTML(p) + prevNext(p) + '</div>';
  }
  function afterAFK(p, root) {
    mountPlayers(p, $('[data-players]', root));
    initViewer($('[data-frames]', root), p, { noun: 'Frame', thumbSel: '.strip button' });
  }
  function pageAI(p) {
    return '<div class="page light">' + heroHead(p) +
      '<section class="wrap il" id="gallery" aria-label="Gallery"><div data-gal>' + viewerHTML(p, { noun: 'Plate', stripInside: true }) + '</div>' +
      '<aside class="il__side"><div class="eyebrow">Plates</div><h2>Eleven images, <em>uncropped</em></h2><p>Each file is shown at its own proportion. Click an image for the full-screen viewer; arrow keys move between plates.</p>' +
      '<div class="il__note">Select a plate</div><div class="thumbs" role="group" aria-label="Plate thumbnails">' +
      p.images.map(function (it, i) { return '<button type="button" data-i="' + i + '" aria-label="Plate ' + (i + 1) + '" aria-current="false">' + img(it) + '<span class="no">' + pad(i + 1) + '</span></button>'; }).join('') + '</div>' +
      '<p class="ph" style="margin-top:1.4rem">Prompts, tools and process: placeholder, to be supplied by owner.</p></aside></section>' +
      specHTML(p) + prevNext(p) + '</div>';
  }
  function afterAI(p, root) { initViewer($('[data-gal]', root).parentNode, p, { noun: 'Plate', thumbSel: '.thumbs button' }); }

  function pageHeoro(p) {
    var n = p.images.length, tiles = p.images.map(function (it, i) {
      var k = i % 6, span = k === 0 ? 'w12' : k < 3 ? 'w6' : 'w4';
      return '<button type="button" class="sh ' + span + '" data-i="' + i + '" aria-label="Open frame ' + (i + 1) + ' of ' + n + ' full screen">' + img(it, { eager: i < 3 }) + '<span class="no">' + pad(i + 1) + '</span></button>';
    }).join('');
    return '<div class="page light">' + heroHead(p) +
      '<section class="d-sec"><div class="wrap"><div class="eyebrow">Illustration sheet</div><h2>Fifteen frames, <em>drawn to be read</em></h2>' +
      '<p class="muted" style="max-width:58ch;margin-bottom:2rem">The stills lead this page; the film follows. Each frame is shown uncropped at 16:9. Click any frame for the full-screen viewer, then use the arrow keys.</p>' +
      '<div class="sheet" data-sheet role="group" aria-label="Heoro frames">' + tiles + '</div></div></section>' +
      '<section class="d-sec dark" style="background:var(--ink);color:var(--txt-d)"><div class="wrap"><div class="eyebrow">The film</div><h2>And then <em>it moves</em></h2><div data-players style="margin-top:1.6rem"></div>' +
      '<div class="pmeta"><span>Muted by default. The file loads only when you press play. Poster is frame 1.</span><span class="ph">Captions and credits: placeholder, to be supplied by owner</span></div></div></section>' +
      specHTML(p) + prevNext(p) + '</div>';
  }
  function afterHeoro(p, root) {
    mountPlayers(p, $('[data-players]', root));
    var m = $('[data-sheet]', root);
    m.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { LB.open(p.images, Number(b.dataset.i), b, p.name); LB.onChange = null; } });
  }
  function pageSample(slug) {
    var p = bySlug(slug);
    return '<div class="page light"><div class="arch-head"><div class="wrap"><div class="eyebrow">Prototype scope</div><h1 id="page-h" tabindex="-1">' + (p ? esc(p.name) : 'Project not found') + '</h1>' +
      '<p>' + (p ? 'This entry is a thumbnail-only sample in the prototype. Only AFK FOREVER, Heoro and AI Generated Art #1 have full detail pages.' : 'No such entry in the catalogue.') + '</p>' +
      '<p style="margin-top:1.4rem"><a class="panel__go" href="#/work">Back to the archive</a></p></div></div></div>';
  }

  /* ---------------- Home ---------------- */
  var liveReveal = null;
  function featuredProject(p, category, description) {
    return '<article class="feature-card"><a class="feature-card__link" href="#/work/' + p.slug + '">' +
      img(p.thumb) + '<span class="feature-card__shade"></span><span class="feature-card__arrow" aria-hidden="true">↗</span>' +
      '<span class="feature-card__content"><span class="feature-card__category">' + category + '</span>' +
      '<span class="feature-card__title">' + esc(p.name) + '</span><span class="feature-card__description">' + description + '</span></span></a></article>';
  }
  function pageHome() {
    var s = bySlug;
    var works = featuredProject(s('afk-forever'), 'Design / AR', 'A book brought to life through augmented reality.') +
      featuredProject(s('heoro'), 'Animation / Illustration', 'A story told through illustration and motion.');
    var rows = P.map(function (p, i) {
      var bt = isBuilt(p), tg = bt ? 'a' : 'div';
      return '<' + tg + ' class="index__row' + (bt ? '' : ' is-sample') + '"' + (bt ? ' href="#/work/' + p.slug + '"' : '') + ' data-thumb="' + A(p.thumb.s) + '"><span class="n">' + pad(i + 1) + '</span>' + '<img class="th" src="' + A(p.thumb.s) + '" alt="" loading="lazy" decoding="async" width="' + p.thumb.w + '" height="' + p.thumb.h + '"><span class="t">' + esc(p.name) + '</span><span class="k">' + CAT_LABEL[cat(p)] + '</span><span class="m">' + (hasVideo(p) ? 'Video' : 'Stills') + '</span>' + (bt ? '' : '<span class="vh">' + SAMPLE + '</span>') + '</' + tg + '>';
    }).join('');
    var tools = [['pr', 'Premiere Pro'], ['ae', 'After Effects'], ['dr', 'DaVinci Resolve'], ['ps', 'Photoshop'], ['lr', 'Lightroom'], ['rw', 'Runway']].map(function (t) {
      return '<figure><img src="' + A(PF.icons[t[0]]) + '" alt="" width="36" height="36" loading="lazy">' + t[1] + '</figure>';
    }).join('');
    return '<div class="page">' +
      '<section class="reveal" id="reveal" aria-label="Identity reveal"><div class="reveal__sticky"><div class="stage" id="live-stage"></div></div></section>' +
      '<section class="works dark" id="works" aria-labelledby="works-h"><div class="wrap"><div class="works__head"><div><span class="works__eyebrow">Selected work</span><h2 id="works-h">Ideas made<br><em>to move.</em></h2></div><p>A selection of stories shaped through design, illustration and motion.</p></div><div class="works__grid">' + works + '</div><div class="works__footer"><span>Two projects, two ways of seeing.</span><a href="#/work">Explore all work <span aria-hidden="true">↗</span></a></div></div></section>' +
      '<section class="index dark" id="archive-preview" aria-labelledby="idx-h"><div class="wrap"><div class="eyebrow">Archive preview</div><h2 id="idx-h" style="font:300 var(--t-1)/.95 var(--display);letter-spacing:-.03em;margin-top:.8rem">All fourteen, <em style="color:var(--amber)">at a glance</em></h2><div class="index__list">' + rows + '</div>' +
      '<div class="index__cta"><span class="mono muted">Hover or focus a row to preview its thumbnail</span><a class="panel__go" style="color:var(--txt-d);border-color:var(--txt-d)" href="#/work">Open the full archive</a></div></div><div class="index__float" aria-hidden="true"><img alt=""></div></section>' +
      '<section class="caps light" id="capabilities" aria-labelledby="cap-h"><div class="wrap"><div class="eyebrow">Capabilities</div><h2 id="cap-h" style="font:300 var(--t-1)/.95 var(--display);letter-spacing:-.03em;margin:.8rem 0 2.4rem">Three disciplines, <em style="color:var(--amber-deep)">from the V1 portfolio</em></h2><div class="caps__grid">' +
      cap('01', 'Design', 'Catalogue entries filed under design or project.', ['afk-forever', 'shegan', 'pmsg']) +
      cap('02', 'Video Editing', 'Video-led entries in the catalogue.', ['cupid', 'tu-tu-final-animation', 'heoro']) +
      cap('03', 'AI', 'Entries labelled AI in the catalogue.', ['ai-generated-art-1', 'neopets-faeries-fragments', 'call-of-duty', 'horse-racing-solitaire']) +
      '</div><div class="tools" aria-label="Tools shown on the V1 portfolio"><span class="mono muted">Tools shown on V1</span>' + tools + '</div><p class="ph" style="margin-top:1.4rem">Which tool belongs to which project is not stated in the catalogue. Placeholder: owner to confirm.</p></div></section>' +
      '<section class="about light" id="about" aria-labelledby="about-h" style="background:var(--paper)"><div class="wrap"><div class="about__img"><img src="' + A(PF.avatar.s) + '" width="' + PF.avatar.w + '" height="' + PF.avatar.h + '" alt="Ninh Phan Quang Hieu" loading="lazy"></div><div><div class="eyebrow">About</div><h2 id="about-h">Design, video editing <em>and AI.</em></h2>' +
      '<p>The V1 portfolio introduces Ninh Phan Quang Hieu through three groups of work: Design, Video Editing and AI. It greets visitors with one line: &ldquo;It is truly an honor to collaborate with you&rdquo;.</p>' +
      '<p class="ph">Biography, location, education and experience: placeholder, owner to confirm. Nothing here is invented.</p></div></div></section>' +
      '<section class="contact" id="contact" aria-labelledby="contact-h"><div class="wrap"><div class="eyebrow" style="color:var(--amber)">Contact</div><h2 id="contact-h" style="margin-top:1rem">Let&rsquo;s <em>collaborate.</em></h2>' +
      '<a class="contact__mail" href="mailto:quanghieu7535@gmail.com">quanghieu7535@gmail.com</a><div class="contact__row"><a href="tel:0931804640">0931 804 640</a><a href="' + window.ASSET_ROOT + 'Ninh%20Phan%20Quang%20Hieu_CV.pdf" target="_blank" rel="noopener">Download CV (PDF)</a><a href="#/work">Browse the archive</a></div></div></section></div>';
  }
  function panelInner(p, n, tag) {
    return '<a class="panel__media reveal-in" href="#/work/' + p.slug + '" tabindex="-1" aria-hidden="true">' + img(p.thumb) + '<span class="tag">' + tag + '</span></a><div class="panel__copy reveal-in"><span class="panel__no" aria-hidden="true">' + pad(n) + '</span><h3><a href="#/work/' + p.slug + '">' + esc(p.name) + '</a></h3><p>' + esc(p.desc) + '</p><div class="panel__meta"><span>' + typeLabel(p) + '</span><span>' + esc(mediaLine(p)) + '</span></div><a class="panel__go" href="#/work/' + p.slug + '">Open ' + (p.videos.length ? 'screening' : 'gallery') + '</a></div>';
  }
  function cap(n, t, d, slugs) {
    return '<div class="cap"><span class="cap__n">' + n + '</span><h3>' + t + '</h3><p>' + d + '</p><ul>' + slugs.map(function (s) { return isBuilt(bySlug(s)) ? '<li><a href="#/work/' + s + '">' + esc(bySlug(s).name) + '</a></li>' : '<li class="smp">' + esc(bySlug(s).name) + ' <small>sample</small></li>'; }).join('') + '</ul></div>';
  }

  var scrollRAF = 0, featureObserver = null;
  function onScroll(force) {
    if (!liveReveal) return;
    if (rm()) { liveReveal.setProgress(1); return; }
    var sec = $('#reveal'); if (!sec) return;
    var r = sec.getBoundingClientRect(), total = sec.offsetHeight - window.innerHeight;
    var p = Math.max(0, Math.min(1, -r.top / Math.max(1, total)));
    liveReveal.setProgress(p);
  }
  window.addEventListener('scroll', function () { if (!scrollRAF) scrollRAF = requestAnimationFrame(function () { scrollRAF = 0; onScroll(); }); }, { passive: true });
  window.addEventListener('resize', function () { onScroll(); });

  function afterHome(root) {
    liveReveal = window.Reveal($('#live-stage'), { heading: true });
    onScroll(true);
    featureObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var target = entry.target.classList.contains('works__grid') ? entry.target.closest('.works') : entry.target;
        target.classList.add('is-observed');
        target.classList.toggle('in-view', entry.isIntersecting);
      });
    }, { threshold: .12 });
    featureObserver.observe($('.works__grid', root));
    $$('.feature-card', root).forEach(function (card) { featureObserver.observe(card); });
    // reveal-in on scroll
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    $$('.reveal-in', root).forEach(function (n) { io.observe(n); });
    // hover preview for the index
    var fl = $('.index__float'), fi = $('img', fl), target = { x: 0, y: 0 }, pos = { x: 0, y: 0 }, raf = 0;
    function tick() { pos.x += (target.x - pos.x) * .18; pos.y += (target.y - pos.y) * .18; fl.style.transform = 'translate(' + pos.x + 'px,' + pos.y + 'px)'; raf = (Math.abs(target.x - pos.x) > .5 || Math.abs(target.y - pos.y) > .5) ? requestAnimationFrame(tick) : 0; }
    $$('.index__row', root).forEach(function (row) {
      function show(e) { fi.src = row.dataset.thumb; fl.classList.add('on'); if (e && e.clientX !== undefined) move(e); else { var b = row.getBoundingClientRect(); target.x = b.right - fl.offsetWidth - 40; target.y = b.top - fl.offsetHeight / 3; if (!raf) raf = requestAnimationFrame(tick); } }
      function move(e) { target.x = e.clientX + 28; target.y = e.clientY - fl.offsetHeight / 2; if (target.x + fl.offsetWidth > innerWidth - 10) target.x = e.clientX - fl.offsetWidth - 28; if (!raf) raf = requestAnimationFrame(tick); }
      row.addEventListener('mouseenter', show); row.addEventListener('mousemove', move);
      row.addEventListener('mouseleave', function () { fl.classList.remove('on'); }); row.addEventListener('focus', function () { show(); }); row.addEventListener('blur', function () { fl.classList.remove('on'); });
    });
  }

  /* ---------------- Archive ---------------- */
  var filt = { cat: 'all', media: 'any' };
  function filtered() {
    return P.filter(function (p) { return (filt.cat === 'all' || cat(p) === filt.cat) && (filt.media === 'any' || (filt.media === 'video' ? hasVideo(p) : !hasVideo(p))); });
  }
  function pageArchive() {
    var cc = { all: P.length }; P.forEach(function (p) { cc[cat(p)] = (cc[cat(p)] || 0) + 1; });
    function chip(g, v, l, n) { return '<button type="button" class="fchip" data-g="' + g + '" data-v="' + v + '" aria-pressed="' + (filt[g] === v) + '">' + l + (n !== undefined ? '<sup>' + n + '</sup>' : '') + '</button>'; }
    return '<div class="page light"><header class="arch-head"><div class="wrap"><div class="eyebrow">Archive</div><h1 id="page-h" tabindex="-1" style="margin-top:1rem">Fourteen projects,<br><em>all of it.</em></h1>' +
      '<p>Every catalogue entry with its real thumbnail. Three have full detail pages; the other eleven are labelled samples with no detail in this prototype. Filter by catalogue category or by the media it contains. Categories follow the catalogue types; photography is split out only for the entry whose description says it is photography.</p></div></header>' +
      '<div class="filters"><div class="wrap"><div class="fgroup" role="group" aria-label="Category"><span>Category</span>' + chip('cat', 'all', 'All', cc.all) + chip('cat', 'design', 'Design', cc.design) + chip('cat', 'ai', 'AI', cc.ai) + chip('cat', 'photo', 'Photography', cc.photo) + chip('cat', 'other', 'Other projects', cc.other) + '</div>' +
      '<div class="fgroup" role="group" aria-label="Media"><span>Media</span>' + chip('media', 'any', 'Any') + chip('media', 'video', 'Has video') + chip('media', 'stills', 'Stills only') + '</div>' +
      '<p class="fcount" id="fcount" aria-live="polite" role="status"></p></div></div>' +
      '<section class="wrap" aria-label="Projects"><div class="grid" id="grid"></div></section></div>';
  }
  var FEAT = ['feat', 'feat alt', '', '', ''];
  function drawGrid() {
    var list = filtered(), g = $('#grid');
    $('#fcount').textContent = 'Showing ' + list.length + ' of ' + P.length + ' projects';
    if (!list.length) { g.innerHTML = '<div class="empty"><h2>Nothing matches both filters.</h2><p class="muted">No catalogue entry is both in that category and that media type.</p><button type="button" id="reset">Reset filters</button></div>'; return; }
    g.innerHTML = list.map(function (p, i) {
      var bt = isBuilt(p), tg = bt ? 'a' : 'div';
      return '<' + tg + ' class="card ' + FEAT[i % 5] + (bt ? '' : ' is-sample') + '" style="--i:' + i + '"' + (bt ? ' href="#/work/' + p.slug + '"' : '') + '><div class="card__media">' + img(p.thumb, { eager: i < 4 }) +
        '<span class="card__badge"><b>' + CAT_LABEL[cat(p)] + '</b>' + (hasVideo(p) ? '<b class="v">Video</b>' : '<b>Stills</b>') + '</span>' + (bt ? '<span class="card__open" aria-hidden="true">' + ICON.arrow + '</span>' : '<span class="card__sample">' + SAMPLE + '</span>') + '</div>' +
        '<div class="card__cap"><span class="n">' + pad(idx(p) + 1) + '</span><h2>' + esc(p.name) + '</h2><p>' + esc(p.desc) + '</p></div></' + tg + '>';
    }).join('');
  }
  function afterArchive(root) {
    drawGrid();
    root.addEventListener('click', function (e) {
      var c = e.target.closest('.fchip');
      if (c) { filt[c.dataset.g] = c.dataset.v; $$('.fchip', root).forEach(function (b) { b.setAttribute('aria-pressed', filt[b.dataset.g] === b.dataset.v ? 'true' : 'false'); }); drawGrid(); return; }
      if (e.target.id === 'reset') { filt = { cat: 'all', media: 'any' }; $$('.fchip', root).forEach(function (b) { b.setAttribute('aria-pressed', filt[b.dataset.g] === b.dataset.v ? 'true' : 'false'); }); drawGrid(); }
    });
  }

  /* ---------------- Storyboard ---------------- */
  var STATES = [
    ['1', 'Quiet stage', 'Light only. No portrait yet.', undefined],
    ['2', 'Portrait', 'The plate rises first, lit by a bloom.', undefined],
    ['3', 'Name', 'Name lines slide in; portrait stays.', undefined],
    ['4', 'Identity points', 'Markers and leader lines. Design callout auto-expanded.', 'design'],
    ['5', 'Settled', 'Another callout open, tagline in, scroll on to Selected Works.', 'video']
  ];
  var frames = [];
  function pageStoryboard() {
    function row(kind, W, H, label) {
      return '<h2>' + label + '</h2><div class="sb__row sb__row--' + kind + '">' + STATES.map(function (s) {
        return '<figure class="frame"><div class="frame__box" data-w="' + W + '" data-h="' + H + '"><div class="frame__in" style="width:' + W + 'px;height:' + H + 'px"><div class="stage" data-fs="' + s[0] + '" data-open="' + (s[3] || '') + '"></div></div></div><figcaption><b>0' + s[0] + '</b> ' + s[1] + '<br><span style="text-transform:none;letter-spacing:0;font-family:var(--text)">' + s[2] + '</span></figcaption></figure>';
      }).join('') + '</div>';
    }
    return '<div class="page dark"><div class="sb"><div class="wrap"><div class="eyebrow">Storyboard</div><h1 id="page-h" tabindex="-1" style="margin-top:1rem">Five states of the <em>identity reveal</em></h1>' +
      '<p class="sb__intro">The same component as the live home hero, frozen at each stage for reviewers who do not scroll. State 5 is also what the reduced-motion version shows from the start: every stage visible at once, no scroll-linked movement. <a href="#/" style="color:var(--amber)">Open the live reveal</a>.</p>' +
      row('d', 1280, 800, 'Desktop, 1280 &times; 800') + row('m', 390, 780, 'Mobile, 390 &times; 780 (chips and bottom sheet)') + '</div></div></div>';
  }
  function scaleFrames() {
    $$('.frame__box').forEach(function (b) {
      var W = +b.dataset.w, H = +b.dataset.h, s = b.clientWidth / W;
      b.style.height = (H * s) + 'px'; $('.frame__in', b).style.transform = 'scale(' + s + ')';
    });
  }
  window.addEventListener('resize', scaleFrames);
  function afterStoryboard(root) {
    frames = $$('.stage', root).map(function (st) {
      var o = { stage: +st.dataset.fs, heading: false }; if (st.dataset.open) o.open = st.dataset.open;
      var f = window.Reveal(st, o); st.setAttribute('inert', ''); return f;
    });
    scaleFrames(); requestAnimationFrame(scaleFrames);
  }

  /* ---------------- Router ---------------- */
  var SECTIONS = { works: 'works', capabilities: 'capabilities', about: 'about', contact: 'contact', archive: 'archive-preview' };
  var navMap = { work: 'work', capabilities: 'capabilities', about: 'about', contact: 'contact', 'reveal-states': 'reveal-states' };
  function parse() {
    var h = location.hash.replace(/^#\/?/, ''), parts = h.split('/').filter(Boolean);
    return parts;
  }
  var main = $('#main'), live = $('#live'), curKey = '';
  function cleanup() {
    if (liveReveal) { liveReveal.destroy(); liveReveal = null; }
    if (featureObserver) { featureObserver.disconnect(); featureObserver = null; }
    frames.forEach(function (f) { f.destroy(); }); frames = [];
  }
  function setNav(key) {
    $$('.nav__links a, .sheet-menu a').forEach(function (a) { if (a.dataset.nav === key) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  }
  function route() {
    var parts = parse(), r = parts[0] || '', title = 'Ninh Phan Quang Hieu | Portfolio, Cinematic Editorial V2', htmlStr, after, navKey = '', section = null, key;
    closeMenu();
    if (LB.isOpen()) LB.close();
    if (SECTIONS[r]) { section = SECTIONS[r]; navKey = r; key = 'home'; r = ''; }
    if (r === '') { htmlStr = pageHome(); after = afterHome; key = 'home'; }
    else if (r === 'work' && !parts[1]) { htmlStr = pageArchive(); after = afterArchive; key = 'work'; navKey = 'work'; title = 'Archive | ' + title; }
    else if (r === 'work') {
      var p = bySlug(parts[1]);
      if (!p) { htmlStr = pageSample(parts[1]); key = 'nf'; }
      else {
        key = 'p:' + p.slug; navKey = 'work'; title = p.name + ' | ' + title;
        if (p.slug === 'afk-forever') { htmlStr = pageAFK(p); after = function (root) { afterAFK(p, root); }; }
        else if (p.slug === 'ai-generated-art-1') { htmlStr = pageAI(p); after = function (root) { afterAI(p, root); }; }
        else if (p.slug === 'heoro') { htmlStr = pageHeoro(p); after = function (root) { afterHeoro(p, root); }; }
        else { htmlStr = pageSample(p.slug); key = 'sample'; }
      }
    }
    else if (r === 'reveal-states') { htmlStr = pageStoryboard(); after = afterStoryboard; key = 'sb'; navKey = 'reveal-states'; title = 'Reveal states | ' + title; }
    else { htmlStr = pageHome(); after = afterHome; key = 'home'; }
    var sameHome = key === 'home' && curKey === 'home' && $('#live-stage');
    if (sameHome) { /* section scroll within home, no re-render */ }
    else {
      cleanup(); main.innerHTML = htmlStr; curKey = key;
      if (after) after(main);
    }
    setNav(navKey); document.title = title;
    if (section) { var t = document.getElementById(section); if (t) { t.scrollIntoView({ behavior: rm() ? 'auto' : 'smooth', block: 'start' }); t.setAttribute('tabindex', '-1'); setTimeout(function () { t.focus({ preventScroll: true }); }, 50); } }
    else if (!sameHome || r === '') { window.scrollTo(0, 0); var h1 = $('#page-h'); if (h1) h1.focus({ preventScroll: true }); else main.focus({ preventScroll: true }); }
    live.textContent = 'Page: ' + document.title.split(' | ')[0];
  }
  window.addEventListener('hashchange', route);

  /* ---------------- Mobile menu ---------------- */
  var menu = $('#menu'), menuBtn = $('#menu-btn');
  function closeMenu() { if (menu.classList.contains('open')) { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; } }
  menuBtn.addEventListener('click', function () {
    var o = menu.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o ? 'true' : 'false'); document.body.style.overflow = o ? 'hidden' : '';
    if (o) $('.sheet-menu__close', menu).focus();
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) { closeMenu(); } else if (e.target.closest('.sheet-menu__close')) { closeMenu(); menuBtn.focus(); } });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) { closeMenu(); menuBtn.focus(); }
    if (e.key === 'Tab' && menu.classList.contains('open')) {
      var f = $$('a,button', menu).filter(function (n) { return n.offsetParent !== null; });
      if (e.shiftKey && document.activeElement === f[0]) { f[f.length - 1].focus(); e.preventDefault(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { f[0].focus(); e.preventDefault(); }
    }
  });

  applyRM();
  if (!location.hash) { route(); } else { route(); }
  window.__d01 = { route: route, rm: rm };
})();
