/* Concept 02 app: hash router, home, archive, three detail pages, players, flipbook, fan deck, lightbox, storyboard. */
(function () {
  'use strict';
  var PF = window.PORTFOLIO, A = window.A;
  var main = document.getElementById('main');
  var live = document.getElementById('live');
  var PLACEHOLDER = 'Placeholder: to be supplied by the owner';
  var cleanups = [];
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function rm() { return window.RM && RM.on(); }
  function bySlug(s) { return PF.projects.filter(function (p) { return p.slug === s; })[0]; }
  var BUILT = PF.projects.filter(function (p) { return p.built; });
  var CAT = { design: 'Design', ai: 'AI', photo: 'Photography', other: 'Other projects' };
  function img(p, cls, lazy) {
    return '<img' + (cls ? ' class="' + cls + '"' : '') + ' src="' + A(p.thumb.s) + '" alt="' + esc(p.name) + ' thumbnail" width="' + p.thumb.w + '" height="' + p.thumb.h + '"' + (lazy === false ? '' : ' loading="lazy"') + ' decoding="async">';
  }
  function say(t) { live.textContent = ''; setTimeout(function () { live.textContent = t; }, 30); }

  /* ================= Lightbox ================= */
  var LB = { el: null, items: [], i: 0, opener: null };
  function lbEnsure() {
    if (LB.el) return;
    var d = document.createElement('div');
    d.className = 'lb'; d.hidden = true; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Image viewer');
    d.innerHTML = '<button type="button" class="pill lb__x" aria-label="Close viewer">Close</button><figure class="lb__fig"><img class="lb__img" alt=""><figcaption class="lb__cap"></figcaption></figure>' +
      '<button type="button" class="lb__nav lb__nav--p" aria-label="Previous image">&larr;</button><button type="button" class="lb__nav lb__nav--n" aria-label="Next image">&rarr;</button>';
    document.body.appendChild(d); LB.el = d;
    d.addEventListener('click', function (e) {
      if (e.target.closest('.lb__x') || e.target === d) lbClose();
      else if (e.target.closest('.lb__nav--p')) lbStep(-1);
      else if (e.target.closest('.lb__nav--n')) lbStep(1);
    });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { lbClose(); e.stopPropagation(); }
      else if (e.key === 'ArrowLeft') lbStep(-1);
      else if (e.key === 'ArrowRight') lbStep(1);
      else if (e.key === 'Tab') {
        var f = $$('button', d); var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }
  function bgInert(on) { ['main', '.bar', '#intro', '.foot'].forEach(function (s) { var n = $(s); if (n) n.inert = on; }); }
  function lbShow() {
    var it = LB.items[LB.i], im = $('.lb__img', LB.el);
    im.src = it.src; im.alt = it.alt; im.width = it.w; im.height = it.h;
    $('.lb__cap', LB.el).textContent = pad(LB.i + 1) + ' / ' + pad(LB.items.length) + '  ' + it.alt;
    $('.lb__nav--p', LB.el).hidden = $('.lb__nav--n', LB.el).hidden = LB.items.length < 2;
  }
  function lbStep(d) { LB.i = (LB.i + d + LB.items.length) % LB.items.length; lbShow(); }
  function lbOpen(items, i, opener) {
    lbEnsure(); LB.items = items; LB.i = i; LB.opener = opener || document.activeElement;
    lbShow(); LB.el.hidden = false; bgInert(true); document.body.classList.add('lb-open');
    $('.lb__x', LB.el).focus();
  }
  function lbClose() {
    if (!LB.el || LB.el.hidden) return;
    LB.el.hidden = true; bgInert(false); document.body.classList.remove('lb-open');
    if (LB.opener && LB.opener.focus) LB.opener.focus();
  }

  /* ================= Video player ================= */
  function playerHtml(id, v, label) {
    return '<div class="player" data-player="' + id + '">' +
      '<video preload="none" muted playsinline poster="' + A(v.poster) + '" src="' + A(v.s) + '" aria-label="' + esc(label) + '"></video>' +
      '<button type="button" class="player__big" aria-label="Play ' + esc(label) + '"><svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="36,26 76,50 36,74"/></svg></button>' +
      '<div class="player__bar">' +
        '<button type="button" class="pb pb--play" aria-label="Play">Play</button>' +
        '<input class="player__seek" type="range" min="0" max="0" step="0.1" value="0" aria-label="Seek" disabled>' +
        '<span class="player__time" aria-live="off">00:00 / --:--</span>' +
        '<button type="button" class="pb pb--mute" aria-pressed="true">Unmute</button>' +
        '<button type="button" class="pb pb--fs">Fullscreen</button>' +
      '</div><p class="player__note">Not loaded until you press play (file size on disk: ' + (v.mb || '') + '). Muted by default. Keys: K play, M mute, F fullscreen, arrows seek.</p></div>';
  }
  function fmt(t) { if (!isFinite(t)) return '--:--'; var m = Math.floor(t / 60), s = Math.floor(t % 60); return pad(m) + ':' + pad(s); }
  function bindPlayer(root) {
    var v = $('video', root), big = $('.player__big', root), play = $('.pb--play', root), seek = $('.player__seek', root),
      time = $('.player__time', root), mute = $('.pb--mute', root), fs = $('.pb--fs', root);
    function toggle() { if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }
    function ui() {
      root.classList.toggle('is-playing', !v.paused);
      play.textContent = v.paused ? 'Play' : 'Pause'; play.setAttribute('aria-label', v.paused ? 'Play' : 'Pause');
      big.hidden = !v.paused ? true : false;
      mute.textContent = v.muted ? 'Unmute' : 'Mute'; mute.setAttribute('aria-pressed', v.muted ? 'true' : 'false');
    }
    function tm() {
      if (isFinite(v.duration)) { seek.max = v.duration; seek.disabled = false; }
      if (document.activeElement !== seek || true) seek.value = v.currentTime;
      time.textContent = fmt(v.currentTime) + ' / ' + fmt(v.duration);
      seek.setAttribute('aria-valuetext', fmt(v.currentTime) + ' of ' + fmt(v.duration));
    }
    ['play', 'pause', 'ended', 'volumechange'].forEach(function (e) { v.addEventListener(e, ui); });
    ['timeupdate', 'loadedmetadata', 'durationchange'].forEach(function (e) { v.addEventListener(e, tm); });
    big.addEventListener('click', toggle); play.addEventListener('click', toggle);
    v.addEventListener('click', toggle);
    seek.addEventListener('input', function () { v.currentTime = +seek.value; });
    mute.addEventListener('click', function () { v.muted = !v.muted; });
    fs.addEventListener('click', function () {
      if (document.fullscreenElement) document.exitFullscreen(); else if (root.requestFullscreen) root.requestFullscreen();
    });
    root.addEventListener('keydown', function (e) {
      if (e.target === seek && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) return;
      if (e.target.closest && e.target.closest('button') && e.key === ' ') return;
      var k = e.key.toLowerCase();
      if (k === 'k') { e.preventDefault(); toggle(); }
      else if (k === 'm') { v.muted = !v.muted; }
      else if (k === 'f') { fs.click(); }
      else if (e.key === 'ArrowRight') { v.currentTime = Math.min(v.duration || 0, v.currentTime + 5); }
      else if (e.key === 'ArrowLeft') { v.currentTime = Math.max(0, v.currentTime - 5); }
    });
    ui();
  }

  /* ================= Home ================= */
  var TILT_ROT = ['-1.8deg', '1.4deg', '-1deg'];
  function tileHtml(p, i) {
    return '<a class="tile tile--' + i + '" href="#/work/' + p.slug + '" style="--rot:' + TILT_ROT[i] + '" data-tilt>' +
      '<span class="tile__pin" aria-hidden="true"></span>' +
      '<span class="tile__img">' + img(p, '', i > 0) + '</span>' +
      '<span class="tile__body"><span class="tile__n">' + pad(i + 1) + ' / 03</span><span class="tile__t">' + esc(p.name) + '</span>' +
      '<span class="tile__d">' + esc(p.desc) + '</span>' +
      '<span class="tile__meta"><span class="tag">' + esc(p.type) + '</span><span class="tile__go">Open project &rarr;</span></span></span></a>';
  }
  function miniHtml(p) {
    if (p.built) return '<a class="mini mini--on" href="#/work/' + p.slug + '" aria-label="Open ' + esc(p.name) + '">' + img(p) + '<span>' + esc(p.name) + '</span></a>';
    return '<div class="mini">' + img(p) + '<span>' + esc(p.name) + '</span><em>Sample only<span class="vh">, no detail in prototype</span></em></div>';
  }
  var TOOLS = {
    design: [['ps', 'Photoshop']], video: [['pr', 'Premiere Pro'], ['ae', 'After Effects'], ['dr', 'DaVinci Resolve']],
    ai: [['rw', 'Runway']], photo: [['lr', 'Lightroom']]
  };
  function capCard(id, title, text, tone) {
    return '<li class="cap cap--' + tone + '"><h3>' + title + '</h3><p>' + text + '</p><ul class="cap__tools">' +
      TOOLS[id].map(function (t) { return '<li><img src="' + A(PF.icons[t[0]]) + '" alt="" width="40" height="40" loading="lazy"><span>' + t[1] + '</span></li>'; }).join('') + '</ul></li>';
  }
  function homeHtml() {
    return '<section id="stage" class="stage on-dark" aria-label="Identity reveal"></section>' +
    '<section id="works" class="sec works" aria-labelledby="works-h"><div class="wrap"><p class="kick">Selected works / 3 built in this prototype</p>' +
      '<h2 id="works-h" class="h-xl">Pinned to the board</h2>' +
      '<p class="lede">Three projects are fully built. Tiles tilt toward the pointer on desktop; on touch they simply stack. Everything is also reachable as a plain list in the archive.</p>' +
      '<div class="board">' + BUILT.map(tileHtml).join('') + '</div>' +
      '<p class="wrap-cta"><a class="btn btn--ink" href="#/work">Open the full archive (14)</a></p></div></section>' +
    '<section id="archive" class="sec arch-prev" aria-labelledby="ap-h"><div class="wrap"><p class="kick">Archive preview</p><h2 id="ap-h" class="h-lg">All 14 catalogue entries</h2>' +
      '<p class="lede">Real thumbnails. Only the three highlighted tiles have a detail page here; the other eleven are labelled samples and are not linked.</p>' +
      '<div class="minis">' + PF.projects.map(miniHtml).join('') + '</div></div></section>' +
    '<section id="capabilities" class="sec caps" aria-labelledby="cap-h"><div class="wrap"><p class="kick">Capabilities</p><h2 id="cap-h" class="h-lg">Four things, each tied to real work</h2>' +
      '<ul class="caps__grid">' +
        capCard('design', 'Design', 'Catalogue entries: AFK FOREVER (final AR book), SHEGAN (vegan cosmetics), PMSG (interiors).', 'yellow') +
        capCard('video', 'Video Editing', 'Catalogue entries: Heoro, Cupid, TỪ TỪ FINAL ANIMATION.', 'pink') +
        capCard('ai', 'AI', 'Catalogue entries: AI Generated Art #1, Neopets Faeries Fragments, Call of Duty, Horse Racing Solitaire.', 'violet') +
        capCard('photo', 'Photography', 'Catalogue entry: Photo Project #1, photography capturing unique, expressive moments.', 'green') +
      '</ul><p class="fine">Tools shown are the six in the V1 tools row. CapCut, Kling and Veo3 icons exist on disk but no use is stated, so they are left out.</p></div></section>' +
    '<section id="about" class="sec about" aria-labelledby="ab-h"><div class="wrap about__in"><div><p class="kick">About</p><h2 id="ab-h" class="h-lg">Ninh Phan Quang Hieu</h2>' +
      '<p class="lede">It is truly an honor to collaborate with you.</p>' +
      '<p>V1 groups the work into Design, Video Editing and AI. This prototype adds Photography because the catalogue has a photography project.</p>' +
      '<p class="ph">Biography, location, years of experience and working approach: ' + PLACEHOLDER + '.</p></div>' +
      '<figure class="about__fig"><img src="' + A(PF.avatar.s) + '" width="' + PF.avatar.w + '" height="' + PF.avatar.h + '" alt="Portrait of Ninh Phan Quang Hieu" loading="lazy" decoding="async"></figure></div></section>' +
    '<section id="contact" class="sec contact on-dark" aria-labelledby="ct-h"><div class="wrap"><p class="kick">Contact</p><h2 id="ct-h" class="h-xl">Say hello</h2>' +
      '<ul class="contact__list"><li><span>Email</span><a href="mailto:quanghieu7535@gmail.com">quanghieu7535@gmail.com</a></li>' +
      '<li><span>Phone</span><a href="tel:0931804640">0931804640</a></li>' +
      '<li><span>CV</span><a href="' + A('Ninh Phan Quang Hieu_CV.pdf') + '" target="_blank" rel="noopener">Ninh Phan Quang Hieu_CV.pdf (opens in a new tab)</a></li></ul>' +
      '<p class="fine">Social links, location and availability: ' + PLACEHOLDER + '.</p></div></section>';
  }
  function bindHome() {
    var host = $('#stage');
    var rv = Reveal(host, { heading: true });
    cleanups.push(function () { rv.destroy(); });
    window.__reveal = rv;
    bindTilt(); bindParallax();
  }
  function bindTilt() {
    $$('[data-tilt]').forEach(function (t) {
      t.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse' || rm()) return;
        var r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        t.style.setProperty('--rx', (-y * 7).toFixed(2) + 'deg'); t.style.setProperty('--ry', (x * 9).toFixed(2) + 'deg');
        t.style.setProperty('--mx', (x * 10).toFixed(1) + 'px'); t.style.setProperty('--my', (y * 8).toFixed(1) + 'px');
      });
      t.addEventListener('pointerleave', function () { ['--rx', '--ry', '--mx', '--my'].forEach(function (k) { t.style.removeProperty(k); }); });
    });
  }
  function bindParallax() {
    var tiles = $$('.tile'), tick = false;
    function run() {
      tick = false;
      var vh = window.innerHeight;
      tiles.forEach(function (t, i) {
        if (rm() || window.innerWidth < 760) { t.style.setProperty('--py', '0px'); return; }
        var r = t.getBoundingClientRect(), off = (r.top + r.height / 2 - vh / 2) / vh;
        t.style.setProperty('--py', (off * (-26 - i * 10)).toFixed(1) + 'px');
      });
    }
    function on() { if (!tick) { tick = true; requestAnimationFrame(run); } }
    window.addEventListener('scroll', on, { passive: true }); on();
    cleanups.push(function () { window.removeEventListener('scroll', on); });
  }

  /* ================= Archive ================= */
  var AF = { cat: 'all', media: 'any', view: 'board' };
  function archiveHtml() {
    var cats = [['all', 'All'], ['design', 'Design'], ['ai', 'AI'], ['photo', 'Photography'], ['other', 'Other projects']];
    var meds = [['any', 'Any media'], ['video', 'Has video'], ['stills', 'Stills only']];
    function chips(list, key) { return list.map(function (c) { return '<button type="button" class="fchip" data-f="' + key + '" data-v="' + c[0] + '" aria-pressed="' + (AF[key] === c[0]) + '">' + c[1] + '</button>'; }).join(''); }
    return '<section class="sec arch"><div class="wrap"><p class="kick">Archive / 14 catalogue entries</p><h1 class="h-xl">Work</h1>' +
      '<p class="lede">Every entry has its real thumbnail. Three have full detail pages in this prototype; the rest are labelled samples. Categories follow the catalogue types: Design and AI as listed, Photography for the one photography project, Other for the remaining "project" entries.</p>' +
      '<div class="tools"><div class="tools__g" role="group" aria-label="Category">' + chips(cats, 'cat') + '</div>' +
      '<div class="tools__g" role="group" aria-label="Media">' + chips(meds, 'media') + '</div>' +
      '<div class="tools__g tools__view" role="group" aria-label="View"><button type="button" class="fchip" data-f="view" data-v="board" aria-pressed="' + (AF.view === 'board') + '">Pinboard</button><button type="button" class="fchip" data-f="view" data-v="list" aria-pressed="' + (AF.view === 'list') + '">List</button></div></div>' +
      '<p class="count" id="count" aria-live="polite"></p><div id="results"></div></div></section>';
  }
  function matches(p) {
    if (AF.cat !== 'all' && p.cat !== AF.cat) return false;
    if (AF.media === 'video' && !p.hasVideo) return false;
    if (AF.media === 'stills' && p.hasVideo) return false;
    return true;
  }
  function cardHtml(p, i) {
    var inner = '<span class="pc__img">' + img(p) + '</span><span class="pc__b"><span class="pc__t">' + esc(p.name) + '</span><span class="pc__d">' + esc(p.desc) + '</span>' +
      '<span class="pc__m"><span class="tag">' + esc(p.type) + '</span>' + (p.hasVideo ? '<span class="tag tag--o">video</span>' : '') +
      (p.built ? '<span class="pc__go">Open project &rarr;</span>' : '<span class="pc__s">Sample only, no detail in prototype</span>') + '</span></span>';
    var st = ' style="--rot:' + (((i * 5) % 7) - 3) * 0.5 + 'deg"';
    return p.built ? '<li><a class="pc pc--on" href="#/work/' + p.slug + '"' + st + '>' + inner + '</a></li>' : '<li><div class="pc"' + st + '>' + inner + '</div></li>';
  }
  function rowHtml(p) {
    return '<li class="lr' + (p.built ? ' lr--on' : '') + '">' + (p.built ? '<a href="#/work/' + p.slug + '" class="lr__a">' : '<div class="lr__a">') +
      img(p, 'lr__i') + '<span class="lr__t">' + esc(p.name) + '</span><span class="lr__d">' + esc(p.desc) + '</span><span class="tag">' + esc(p.type) + '</span>' +
      '<span class="lr__s">' + (p.built ? 'Open project &rarr;' : 'Sample only, no detail in prototype') + '</span>' + (p.built ? '</a>' : '</div>') + '</li>';
  }
  function bindArchive() {
    var res = $('#results'), cnt = $('#count');
    function paint() {
      var list = PF.projects.filter(matches);
      cnt.textContent = 'Showing ' + list.length + ' of ' + PF.projects.length + ' projects';
      if (!list.length) {
        res.innerHTML = '<div class="empty"><h2>Nothing matches these filters</h2><p>No catalogue entry has both choices. Reset to see all 14.</p><button type="button" class="btn btn--ink" id="reset">Reset filters</button></div>';
        $('#reset').addEventListener('click', function () { AF.cat = 'all'; AF.media = 'any'; sync(); paint(); });
        return;
      }
      res.innerHTML = AF.view === 'board' ? '<ul class="pboard">' + list.map(cardHtml).join('') + '</ul>' : '<ul class="plist">' + list.map(rowHtml).join('') + '</ul>';
    }
    function sync() { $$('.fchip').forEach(function (b) { b.setAttribute('aria-pressed', AF[b.dataset.f] === b.dataset.v ? 'true' : 'false'); }); }
    $$('.fchip').forEach(function (b) { b.addEventListener('click', function () { AF[b.dataset.f] = b.dataset.v; sync(); paint(); }); });
    paint();
  }

  /* ================= Detail scaffolding ================= */
  function pn(slug) { return BUILT.map(function (p) { return p.slug; }).indexOf(slug); }
  function detailHead(p, tone) {
    var i = pn(p.slug);
    return '<header class="dh dh--' + tone + '"><div class="wrap"><a class="back" href="#/work">&larr; Back to archive</a>' +
      '<p class="kick">Project ' + pad(i + 1) + ' / 03 &middot; catalogue type: ' + esc(p.type) + '</p><h1 class="h-hero">' + esc(p.name) + '</h1>' +
      '<p class="dh__d">' + esc(p.desc) + '</p>' +
      '<dl class="meta"><div><dt>Role</dt><dd class="ph">' + PLACEHOLDER + '</dd></div><div><dt>Client</dt><dd class="ph">' + PLACEHOLDER + '</dd></div><div><dt>Year</dt><dd class="ph">' + PLACEHOLDER + '</dd></div></dl></div></header>';
  }
  function prevNext(p) {
    var i = pn(p.slug), pv = BUILT[(i + 2) % 3], nx = BUILT[(i + 1) % 3];
    return '<nav class="pnav" aria-label="Project navigation"><div class="wrap pnav__in">' +
      '<a class="pnav__a" href="#/work/' + pv.slug + '"><small>Previous (' + pad(pn(pv.slug) + 1) + ')</small><b>' + esc(pv.name) + '</b></a>' +
      '<a class="btn btn--ink" href="#/work">All work</a>' +
      '<a class="pnav__a pnav__a--r" href="#/work/' + nx.slug + '"><small>Next (' + pad(pn(nx.slug) + 1) + ')</small><b>' + esc(nx.name) + '</b></a></div></nav>';
  }

  /* ---- AFK FOREVER: video + page-flip book ---- */
  function afkHtml(p) {
    var v = Object.assign({}, p.videos[0], { mb: '19.6 MB' });
    return detailHead(p, 'blue') +
      '<section class="sec dsec"><div class="wrap"><h2 class="h-md">Film</h2>' + playerHtml('afk', v, 'AFK FOREVER video') + '</div></section>' +
      '<section class="sec dsec dsec--alt" aria-labelledby="bk-h"><div class="wrap"><p class="kick">Signature interaction</p><h2 class="h-md" id="bk-h">Flip the book</h2>' +
        '<p class="lede">The catalogue lists 49 spreads of the AR book. Turn pages with the buttons, the slider, the arrow keys, or drag across the book. Nothing requires dragging.</p>' +
        '<div class="bk" id="bk" role="group" aria-roledescription="page-flip viewer" aria-label="AFK FOREVER book spreads">' +
          '<div class="bk__bar"><button type="button" class="pill" id="bkPrev" aria-label="Previous spread">&larr; Prev</button>' +
          '<span class="bk__count" id="bkCount" aria-live="polite">01 / 49</span>' +
          '<button type="button" class="pill" id="bkNext" aria-label="Next spread">Next &rarr;</button>' +
          '<button type="button" class="pill pill--yellow" id="bkAuto" aria-pressed="false">Flip through</button>' +
          '<button type="button" class="pill" id="bkBig">Enlarge</button></div>' +
          '<div class="bk__mat" tabindex="0" id="bkMat" aria-label="Book. Use left and right arrow keys to turn pages."><div class="bk__stage" id="bkStage"></div><i class="bk__spine" aria-hidden="true"></i></div>' +
          '<label class="bk__rl"><span class="vh">Spread</span><input id="bkRange" class="bk__range" type="range" min="1" max="' + p.images.length + '" step="1" value="1" aria-label="Spread number"></label>' +
          '<button type="button" class="pill bk__all" id="bkAll" aria-expanded="false" aria-controls="bkSheet">Show all 49 spreads</button>' +
          '<div class="bk__sheet" id="bkSheet" hidden></div></div></div></section>' + prevNext(p);
  }
  function bindAfk(p) {
    bindPlayer($('[data-player]'));
    var frames = p.images, n = frames.length, cur = 0, busy = null, timer = 0;
    var stage = $('#bkStage'), range = $('#bkRange'), count = $('#bkCount'), prev = $('#bkPrev'), next = $('#bkNext'), mat = $('#bkMat'), auto = $('#bkAuto');
    function url(i) { return A(frames[i].s); }
    function alt(i) { return 'AFK FOREVER book spread ' + (i + 1) + ' of ' + n; }
    function render(i) { stage.innerHTML = '<img class="bk__img" src="' + url(i) + '" width="2000" height="1000" alt="' + alt(i) + '">'; }
    function pre(i) { if (i >= 0 && i < n) { var m = new Image(); m.src = url(i); } }
    function ui() {
      count.textContent = pad(cur + 1) + ' / ' + n; range.value = cur + 1;
      range.setAttribute('aria-valuetext', 'Spread ' + (cur + 1) + ' of ' + n);
      prev.disabled = cur === 0; next.disabled = cur === n - 1;
      pre(cur + 1); pre(cur - 1);
    }
    function finish() { if (busy) { clearTimeout(busy.t); busy = null; render(cur); } }
    function half(src, s) { return '<div class="bk-half bk-half--' + s + '"><img src="' + src + '" alt="" width="2000" height="1000"></div>'; }
    function face(src, s, k) { return '<div class="bk-face bk-face--' + s + ' ' + k + '"><img src="' + src + '" alt="" width="2000" height="1000"></div>'; }
    function animate(from, to) {
      var dir = to > from ? 1 : -1, Af = url(from), Bt = url(to), tok = { t: 0 };
      busy = tok;
      var im = new Image(); im.src = Bt;
      (im.decode ? im.decode() : Promise.resolve()).catch(function () {}).then(function () {
        if (busy !== tok) return;
        stage.innerHTML = dir === 1
          ? half(Af, 'l') + half(Bt, 'r') + '<div class="bk-leaf bk-leaf--r">' + face(Af, 'r', 'bk-front') + face(Bt, 'l', 'bk-back') + '</div>'
          : half(Bt, 'l') + half(Af, 'r') + '<div class="bk-leaf bk-leaf--l">' + face(Af, 'l', 'bk-front') + face(Bt, 'r', 'bk-back') + '</div>';
        var leaf = $('.bk-leaf', stage); void leaf.offsetWidth; leaf.classList.add('go');
        tok.t = setTimeout(function () { if (busy === tok) { busy = null; render(cur); } }, 760);
      });
    }
    function go(i, instant) {
      i = Math.max(0, Math.min(n - 1, i)); if (i === cur) return;
      finish(); var from = cur; cur = i; ui();
      if (instant || rm() || Math.abs(i - from) !== 1) render(cur); else animate(from, i);
    }
    function stopAuto() { if (timer) { clearInterval(timer); timer = 0; } auto.setAttribute('aria-pressed', 'false'); auto.textContent = 'Flip through'; }
    prev.addEventListener('click', function () { stopAuto(); go(cur - 1); });
    next.addEventListener('click', function () { stopAuto(); go(cur + 1); });
    range.addEventListener('input', function () { stopAuto(); go(+range.value - 1, true); });
    mat.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'ArrowRight') { e.preventDefault(); stopAuto(); go(cur + 1); }
      else if (k === 'ArrowLeft') { e.preventDefault(); stopAuto(); go(cur - 1); }
      else if (k === 'Home') { e.preventDefault(); go(0, true); }
      else if (k === 'End') { e.preventDefault(); go(n - 1, true); }
      else if (k === 'Enter') { big(); }
    });
    var dx = 0, down = false, sx = 0;
    mat.addEventListener('pointerdown', function (e) { if (e.button > 0) return; down = true; sx = e.clientX; dx = 0; });
    window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp);
    function onMove(e) {
      if (!down) return;
      var d = e.clientX - sx;
      if (Math.abs(d) >= 36) { stopAuto(); go(cur + (d < 0 ? 1 : -1), true); sx = e.clientX; dx = 99; }
    }
    function onUp() { down = false; }
    cleanups.push(function () { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); clearInterval(timer); });
    function big() {
      lbOpen(frames.map(function (f, i) { return { src: A(f.s), w: f.w, h: f.h, alt: alt(i) }; }), cur, $('#bkBig'));
    }
    $('#bkBig').addEventListener('click', big);
    mat.addEventListener('click', function () { if (dx !== 99) { /* plain click: nothing; use Enlarge */ } dx = 0; });
    auto.addEventListener('click', function () {
      if (timer) { stopAuto(); return; }
      if (rm()) { say('Flip through is off while reduced motion is on.'); return; }
      if (cur >= n - 1) go(0, true);
      auto.setAttribute('aria-pressed', 'true'); auto.textContent = 'Pause';
      timer = setInterval(function () { if (cur >= n - 1) { stopAuto(); return; } go(cur + 1); }, 1300);
    });
    var all = $('#bkAll'), sheet = $('#bkSheet');
    all.addEventListener('click', function () {
      var open = sheet.hidden;
      if (open && !sheet.innerHTML) {
        sheet.innerHTML = frames.map(function (f, i) { return '<button type="button" class="th" data-i="' + i + '" aria-label="Go to spread ' + (i + 1) + '"><img src="' + A(f.s) + '" alt="" width="200" height="100" loading="lazy" decoding="async"><span>' + pad(i + 1) + '</span></button>'; }).join('');
        sheet.addEventListener('click', function (e) { var b = e.target.closest('.th'); if (b) { stopAuto(); go(+b.dataset.i, true); mat.scrollIntoView({ block: 'center', behavior: rm() ? 'auto' : 'smooth' }); } });
      }
      sheet.hidden = !open; all.setAttribute('aria-expanded', String(open));
      all.textContent = open ? 'Hide all spreads' : 'Show all 49 spreads';
    });
    render(0); ui();
    window.__flip = { go: go, get cur() { return cur; } };
  }

  /* ---- Heoro: fan deck ---- */
  function heoroHtml(p) {
    var v = Object.assign({}, p.videos[0], { mb: '39.4 MB' });
    return detailHead(p, 'green') +
      '<section class="sec dsec"><div class="wrap"><h2 class="h-md">Film</h2>' + playerHtml('heoro', v, 'Heoro video') + '</div></section>' +
      '<section class="sec dsec dsec--alt" aria-labelledby="dk-h"><div class="wrap"><p class="kick">Signature interaction</p><h2 class="h-md" id="dk-h">Pick a card</h2>' +
        '<p class="lede">The 15 frames sit in a fan. Pick one with the pointer, the arrow keys or the buttons and it comes forward, uncropped. On narrow screens the fan becomes a swipeable strip.</p>' +
        '<div class="dk" id="dk"><figure class="dk__stage"><button type="button" class="dk__big" id="dkBig" aria-label="Enlarge the selected frame"><img id="dkImg" alt="" width="1920" height="1080"></button><figcaption id="dkCap" aria-live="polite"></figcaption></figure>' +
        '<div class="dk__bar"><button type="button" class="pill" id="dkPrev">&larr; Prev</button><button type="button" class="pill" id="dkNext">Next &rarr;</button></div>' +
        '<ul class="fan" id="fan" aria-label="Frames">' + p.images.map(function (f, i) { return '<li style="--i:' + i + ';--o:' + (i - 7) + '"><button type="button" class="fc" data-i="' + i + '" aria-label="Frame ' + (i + 1) + ' of 15" aria-pressed="false"><img src="' + A(f.s) + '" alt="" width="320" height="180" loading="lazy" decoding="async"></button></li>'; }).join('') + '</ul></div></div></section>' + prevNext(p);
  }
  function bindHeoro(p) {
    bindPlayer($('[data-player]'));
    var imgs = p.images, cur = 0, im = $('#dkImg'), cap = $('#dkCap');
    function sel(i, focus) {
      cur = (i + imgs.length) % imgs.length;
      im.classList.remove('pop'); void im.offsetWidth;
      im.src = A(imgs[cur].s); im.alt = 'Heoro frame ' + (cur + 1) + ' of ' + imgs.length; im.classList.add('pop');
      cap.textContent = 'Frame ' + pad(cur + 1) + ' / ' + imgs.length;
      $$('.fc').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.i === cur ? 'true' : 'false'); b.parentNode.classList.toggle('is-sel', +b.dataset.i === cur); });
      if (focus) $('.fc[data-i="' + cur + '"]').focus();
      var s = $('.fc[data-i="' + cur + '"]').parentNode, fan = $('#fan');
      if (fan.scrollWidth > fan.clientWidth) fan.scrollTo({ left: s.offsetLeft - fan.clientWidth / 2 + s.offsetWidth / 2, behavior: rm() ? 'auto' : 'smooth' });
    }
    $('#fan').addEventListener('click', function (e) { var b = e.target.closest('.fc'); if (b) sel(+b.dataset.i); });
    $('#fan').addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); sel(cur + 1, true); } else if (e.key === 'ArrowLeft') { e.preventDefault(); sel(cur - 1, true); }
    });
    $('#dkPrev').addEventListener('click', function () { sel(cur - 1); });
    $('#dkNext').addEventListener('click', function () { sel(cur + 1); });
    $('#dkBig').addEventListener('click', function () {
      lbOpen(imgs.map(function (f, i) { return { src: A(f.s), w: f.w, h: f.h, alt: 'Heoro frame ' + (i + 1) + ' of ' + imgs.length }; }), cur, $('#dkBig'));
    });
    sel(0);
  }

  /* ---- Neopets: big stills + click-to-play film ---- */
  function neoHtml(p) {
    var v = Object.assign({}, p.videos[0], { mb: '20.8 MB' });
    var st = [
      { s: p.thumb.s, w: p.thumb.w, h: p.thumb.h, alt: 'Neopets Faerie Fragments key art, landscape', acc: '#6B35D9' },
      { s: p.images[0].s, w: p.images[0].w, h: p.images[0].h, alt: 'Neopets Faerie Fragments portrait still 1', acc: '#E27DD0' },
      { s: p.images[1].s, w: p.images[1].w, h: p.images[1].h, alt: 'Neopets Faerie Fragments portrait still 2', acc: '#3C86E0' }
    ];
    window.__neoStills = st;
    return detailHead(p, 'violet') +
      '<section class="sec dsec"><div class="wrap"><h2 class="h-md">Key art</h2>' +
        '<button type="button" class="nstill nstill--wide" data-n="0" style="--acc:' + st[0].acc + '" aria-label="Enlarge: ' + st[0].alt + '"><img src="' + A(st[0].s) + '" alt="' + st[0].alt + '" width="' + st[0].w + '" height="' + st[0].h + '" decoding="async"></button>' +
        '<p class="fine">Accent colours behind the stills are picked by eye from each image (not sampled by script).</p></div></section>' +
      '<section class="sec dsec dsec--alt"><div class="wrap"><p class="kick">Signature interaction</p><h2 class="h-md">Sticker pair</h2>' +
        '<p class="lede">Two portrait stills, shown whole. Hover, focus or tap to straighten and enlarge one; press to open the viewer.</p>' +
        '<div class="npair">' + [1, 2].map(function (k) { return '<button type="button" class="nstill nstill--p nstill--p' + k + '" data-n="' + k + '" style="--acc:' + st[k].acc + '" aria-label="Enlarge: ' + st[k].alt + '"><img src="' + A(st[k].s) + '" alt="' + st[k].alt + '" width="' + st[k].w + '" height="' + st[k].h + '" loading="lazy" decoding="async"></button>'; }).join('') + '</div></div></section>' +
      '<section class="sec dsec"><div class="wrap"><h2 class="h-md">Film</h2>' + playerHtml('neo', v, 'Neopets Faeries Fragments video') + '</div></section>' + prevNext(p);
  }
  function bindNeo() {
    bindPlayer($('[data-player]'));
    $$('.nstill').forEach(function (b) {
      b.addEventListener('click', function () {
        var st = window.__neoStills;
        lbOpen(st.map(function (s) { return { src: A(s.s), w: s.w, h: s.h, alt: s.alt }; }), +b.dataset.n, b);
      });
    });
  }

  /* ================= Storyboard ================= */
  function storyHtml() {
    var cap = [
      ['1. Quiet stage', 'Solid blue surface, a few shapes at rest. Nothing else yet; the Skip link is already there.'],
      ['2. Portrait', 'The sticker portrait drops and flips in first. On desktop it tilts gently toward the pointer.'],
      ['3. Name', 'Name letters snap in as tiles, after the portrait.'],
      ['4. Identity points', 'Four markers orbit the portrait (shown mid-orbit). Design opens automatically as a panel; any marker, chip or Esc/tap-away works.'],
      ['5. Settled', 'Orbit settles, the tagline and Selected works button appear, and work tiles peek in from below. Video Editing panel shown open. Reduced motion shows this state immediately.']
    ];
    function frames(kind) {
      return cap.map(function (c, i) {
        return '<article class="sbf sbf--' + kind + '"><h3>' + c[0] + ' <small>' + kind + '</small></h3><p>' + c[1] + '</p><div class="sbw" data-w="' + (kind === 'desktop' ? 1280 : 390) + '" data-h="' + (kind === 'desktop' ? 780 : 844) + '"><div class="sbc" data-kind="' + kind + '" data-s="' + (i + 1) + '"></div></div></article>';
      }).join('');
    }
    return '<section class="sec"><div class="wrap"><p class="kick">Storyboard route</p><h1 class="h-xl">Reveal states</h1>' +
      '<p class="lede">The five stages rendered with the live component, frozen. Desktop frames are shown one per row at near-full size so panel copy is readable; mobile frames show the chip rail and bottom sheet. The live page runs the same sequence once when the stage scrolls into view, with Skip, stage dots and Replay always available.</p>' +
      '<h2 class="h-md">Desktop (1280 x 780 canvas)</h2><div class="sb sb--d">' + frames('desktop') + '</div>' +
      '<h2 class="h-md">Mobile (390 x 844 canvas)</h2><div class="sb sb--m">' + frames('mobile') + '</div></div></section>';
  }
  function bindStory() {
    var ros = [];
    $$('.sbc').forEach(function (c) {
      var s = +c.dataset.s, w = c.parentNode, W = +w.dataset.w, H = +w.dataset.h;
      c.style.width = W + 'px'; c.style.height = H + 'px';
      var r = Reveal(c, { heading: false, stage: s, open: s === 4 ? 'design' : s === 5 ? 'video' : null, rot: 70 });
      c.inert = true;
      var ro = new ResizeObserver(function () {
        var k = Math.min(1, w.clientWidth / W); c.style.transform = 'scale(' + k + ')'; w.style.height = (H * k) + 'px';
      });
      ro.observe(w); ros.push(ro); cleanups.push(function () { ro.disconnect(); r.destroy(); });
    });
  }

  /* ================= Router ================= */
  var current = '';
  function parse() {
    var h = location.hash.replace(/^#\/?/, '');
    var parts = h.split('/').filter(Boolean);
    if (!parts.length) return { r: 'home' };
    if (['works', 'archive', 'capabilities', 'about', 'contact'].indexOf(parts[0]) > -1) return { r: 'home', sec: parts[0] === 'works' ? 'works' : parts[0] };
    if (parts[0] === 'work' && parts[1]) return { r: 'detail', slug: parts[1] };
    if (parts[0] === 'work') return { r: 'work' };
    if (parts[0] === 'reveal-states') return { r: 'story' };
    return { r: 'home' };
  }
  function setNav(key) { $$('[data-nav]').forEach(function (a) { if (a.dataset.nav === key) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); }
  function scrollToSec(id) {
    var t = document.getElementById(id); if (!t) return;
    var y = t.getBoundingClientRect().top + window.scrollY - (id === 'stage' ? 0 : 64);
    window.scrollTo({ top: y, behavior: rm() ? 'auto' : 'smooth' });
    if (window.Intro && Intro.state) Intro.state.autoDone = true; // a deliberate jump cancels the pending auto-scroll
  }
  function route() {
    var r = parse();
    closeMenu(); lbClose();
    var key = r.r === 'home' ? 'home' : r.r === 'detail' ? 'work' : r.r === 'story' ? 'reveal-states' : r.r;
    if (r.r === 'home' && current === 'home') { setNav(r.sec || 'home'); if (r.sec) scrollToSec(r.sec); return; }
    cleanups.forEach(function (f) { try { f(); } catch (e) {} }); cleanups = [];
    current = r.r === 'home' ? 'home' : r.r + (r.slug || '');
    window.Intro.setActive(r.r === 'home');
    var title = 'Ninh Phan Quang Hieu | Portfolio, Experimental Playground V2';
    if (r.r === 'home') {
      main.innerHTML = homeHtml(); bindHome(); setNav(r.sec || 'home');
      window.scrollTo(0, 0);
      if (r.sec) setTimeout(function () { scrollToSec(r.sec); }, 50);
    } else if (r.r === 'work') {
      main.innerHTML = archiveHtml(); bindArchive(); setNav('work'); window.scrollTo(0, 0); title = 'Work | ' + title; focusMain('Work archive');
    } else if (r.r === 'story') {
      main.innerHTML = storyHtml(); bindStory(); setNav('reveal-states'); window.scrollTo(0, 0); title = 'Reveal states | ' + title; focusMain('Reveal states');
    } else {
      var p = bySlug(r.slug);
      if (!p) { main.innerHTML = '<section class="sec"><div class="wrap"><h1 class="h-xl">Not found</h1><p><a class="btn btn--ink" href="#/work">Back to the archive</a></p></div></section>'; focusMain('Not found'); }
      else if (!p.built) {
        main.innerHTML = '<section class="sec"><div class="wrap"><a class="back" href="#/work">&larr; Back to archive</a><p class="kick">Sample only</p><h1 class="h-xl">' + esc(p.name) + '</h1><p class="lede">' + esc(p.desc) + '</p>' +
          '<div class="notice"><p><strong>Sample only, no detail in prototype.</strong> Only AFK FOREVER, Heoro and Neopets Faeries Fragments have detail pages in this concept. This entry appears in the archive with its real thumbnail.</p></div><div class="notice-img">' + img(p, '', false) + '</div></div></section>';
        setNav('work'); window.scrollTo(0, 0); focusMain(p.name + ', sample only');
      } else {
        main.innerHTML = p.slug === 'afk-forever' ? afkHtml(p) : p.slug === 'heoro' ? heoroHtml(p) : neoHtml(p);
        if (p.slug === 'afk-forever') bindAfk(p); else if (p.slug === 'heoro') bindHeoro(p); else bindNeo();
        setNav('work'); window.scrollTo(0, 0); title = p.name + ' | ' + title; focusMain(p.name);
      }
    }
    document.title = title;
  }
  function focusMain(label) { main.focus({ preventScroll: true }); say('Opened ' + label); }

  /* ================= Menu ================= */
  var menu = document.getElementById('menu'), menuBtn = document.getElementById('menu-btn');
  function openMenu() { menu.hidden = false; menuBtn.setAttribute('aria-expanded', 'true'); bgInertMenu(true); $('#menu-close').focus(); }
  function closeMenu() { if (menu.hidden) return; menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); bgInertMenu(false); menuBtn.focus(); }
  function bgInertMenu(on) { ['main', '#intro', '.foot'].forEach(function (s) { var n = $(s); if (n) n.inert = on; }); }
  menuBtn.addEventListener('click', openMenu);
  $('#menu-close').addEventListener('click', closeMenu);
  menu.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
    else if (e.key === 'Tab') {
      var f = $$('a, button', menu), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); bgInertMenu(false); } });

  window.addEventListener('hashchange', route);
  route();
})();
