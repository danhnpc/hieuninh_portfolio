/* Identity Reveal factory. Used by the live home hero (scroll-driven) and by the
   storyboard frames (frozen states). Layout decision (desktop "d" / mobile "m")
   is made from the stage's own width, so it works inside scaled frames too. */
(function () {
  'use strict';
  var PF = window.PORTFOLIO;
  function A(rel) { return window.ASSET_ROOT + rel.split('/').map(encodeURIComponent).join('/'); }
  window.A = A;

  // Verified, factual identity points (see IMPLEMENTATION-PLAN.md). Nothing invented.
  var POINTS = [
    { id: 'design', n: '01', label: 'Design', chip: 'Design', dir: 'l', v: 't',
      text: 'Visual identities, editorial design and creative campaigns.',
      href: '#/work/afk-forever', cta: 'Open AFK FOREVER' },
    { id: 'video', n: '02', label: 'Video Editing', chip: 'Video', dir: 'r', v: 't',
      text: 'Editing and motion for stories, games and animation.',
      href: '#/work/heoro', cta: 'Open Heoro' },
    { id: 'ai', n: '03', label: 'AI', chip: 'AI', dir: 'l', v: 'b',
      text: 'Exploring new visual ideas with generative tools.',
      href: '#/work/ai-generated-art-1', cta: 'Open AI Generated Art #1' },
    { id: 'photo', n: '04', label: 'Photography', chip: 'Photo', dir: 'r', v: 'b',
      text: 'Expressive moments and visual storytelling.',
      href: '#/work', cta: 'Browse the archive' }
  ];
  var uid = 0;

  function html(heading) {
    var id = ++uid;
    var name = '<span class="name__row"><span class="w"><span>Ninh</span></span><span class="w w--i"><span>Phan</span></span></span>' +
               '<span class="name__row"><span class="w"><span>Quang</span></span><span class="w w--a"><span>Hieu</span></span></span>';
    var h = heading ? '<h1 class="name" id="reveal-name">' + name + '</h1>' : '<div class="name" role="img" aria-label="Ninh Phan Quang Hieu">' + name + '</div>';
    var marks = POINTS.map(function (p) {
      var bid = 'mk' + id + '-' + p.id;
      return '<div class="mk" data-id="' + p.id + '" data-dir="' + p.dir + '" data-v="' + p.v + '">' +
        '<button type="button" class="mk__dot" aria-expanded="false" aria-controls="' + bid + '" aria-label="' + p.label + ': show details"></button>' +
        '<i class="mk__line"></i>' +
        '<div class="mk__card"><i class="mk__card-bg"></i>' +
        '<button type="button" class="mk__label" aria-expanded="false" aria-controls="' + bid + '"><b>' + p.n + '</b>' + p.label + '</button>' +
        '<div class="mk__body" id="' + bid + '" role="region" aria-label="' + p.label + '"><div><p>' + p.text + '</p><a href="' + p.href + '">' + p.cta + '</a></div></div>' +
        '</div></div>';
    }).join('');
    var chips = POINTS.map(function (p) {
      return '<button type="button" class="chip" data-id="' + p.id + '" aria-expanded="false">' + p.chip + '</button>';
    }).join('');
    return '<div class="stage__leak"></div><div class="stage__bloom"></div>' +
            '<a class="stage__skip" href="#/works">Skip to selected works</a>' +
      '<div class="plate"><div class="plate__clip"><img src="portrait-cutout.png" width="1049" height="1499" alt="Portrait of Ninh Phan Quang Hieu in a denim jacket and round glasses"></div></div>' +
      h +
      '<div class="marks" role="group" aria-label="Identity points">' + marks + '</div>' +
      '<div class="chips" role="group" aria-label="Identity points">' + chips + '</div>' +
      '<div class="msheet" aria-live="polite"><h3></h3><p></p><a href="#/"></a></div>' +
      '<p class="tagline">It is truly an honor to collaborate with you</p>' +
      '<div class="stage__corner stage__corner--bl"><span>Concept 01 / Cinematic Editorial</span><br><span class="stage__scroll">Scroll</span></div>' +
      '<div class="stage__corner stage__corner--br"><span class="slabel">01 / 05 Quiet stage</span><div class="ticks"><i></i><i></i><i></i><i></i><i></i></div></div>' +
      '<a class="stage__next" href="#/works">Selected works</a>' +
      '<div class="stage__grain"></div>';
  }

  var LABELS = ['Quiet stage', 'Portrait', 'Name', 'Identity points', 'Settled'];

  function Reveal(stage, opts) {
    opts = opts || {};
    stage.classList.add('stage');
    stage.innerHTML = html(opts.heading !== false);
    var self = { stage: stage, stageNo: 0, openId: null };
    var marks = stage.querySelector('.marks');
    var chipsEl = stage.querySelector('.chips');
    var sheet = stage.querySelector('.msheet');
    var layout = '';

    // The marks layer shares the plate's geometry (CSS) so markers sit on the portrait.
    function syncLayout() {
      var l = stage.clientWidth < 760 ? 'm' : 'd';
      if (l === layout) return;
      layout = l;
      stage.dataset.layout = l;
      stage.querySelectorAll('.mk__dot').forEach(function (d) {
        d.tabIndex = l === 'd' ? 0 : -1;
        if (l === 'd') d.removeAttribute('aria-hidden'); else d.setAttribute('aria-hidden', 'true');
      });
      syncInert();
      renderSheet();
    }
    function syncInert() {
      var on = self.stageNo >= 4;
      marks.inert = !(on && layout === 'd');
      chipsEl.inert = !(on && layout === 'm');
      sheet.querySelector('a').tabIndex = on ? 0 : -1;
    }
    function renderSheet() {
      var p = POINTS.filter(function (x) { return x.id === self.openId; })[0];
      var h = sheet.querySelector('h3'), t = sheet.querySelector('p'), a = sheet.querySelector('a');
      if (p) { h.textContent = p.label; t.textContent = p.text; a.textContent = p.cta; a.href = p.href; a.hidden = false; }
      else { h.textContent = 'Identity points'; t.textContent = 'Tap a point above to read what it covers. Each links to real work in the catalogue.'; a.hidden = true; }
    }
    self.open = function (id) {
      self.openId = id;
      stage.querySelectorAll('.mk').forEach(function (m) {
        var o = m.dataset.id === id;
        m.classList.toggle('open', o);
        m.querySelector('.mk__body').inert = !o;
        m.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-expanded', o ? 'true' : 'false'); });
      });
      chipsEl.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-expanded', c.dataset.id === id ? 'true' : 'false'); });
      renderSheet();
    };
    self.setStage = function (n) {
      if (n === self.stageNo) return;
      self.stageNo = n;
      stage.dataset.stage = n;
      for (var i = 1; i <= 5; i++) stage.classList.toggle('is-s' + i, n >= i);
      stage.classList.add('is-s1');
      stage.querySelector('.slabel').textContent = '0' + n + ' / 05 ' + LABELS[n - 1];
      stage.querySelectorAll('.ticks i').forEach(function (t, i) { t.classList.toggle('on', i < n); t.classList.toggle('cur', i === n - 1); });
      if (n < 4) self.open(null);
      syncInert();
    };
    self.setProgress = function (p) {
      stage.style.setProperty('--p', p.toFixed(3));
      var n = p >= 0.70 ? 5 : p >= 0.44 ? 4 : p >= 0.26 ? 3 : p >= 0.08 ? 2 : 1;
      self.setStage(n);
    };

    // interactions
    stage.addEventListener('click', function (e) {
      var b = e.target.closest('.mk__dot, .mk__label, .chip');
      if (!b) return;
      var id = b.closest('.mk') ? b.closest('.mk').dataset.id : b.dataset.id;
      self.open(self.openId === id && layout === 'd' ? null : id);
    });
    stage.querySelectorAll('.mk').forEach(function (mark) {
      mark.addEventListener('pointerenter', function (e) {
        if (layout === 'd' && self.stageNo >= 4 && e.pointerType === 'mouse') self.open(mark.dataset.id);
      });
      mark.addEventListener('pointerleave', function (e) {
        if (e.pointerType === 'mouse' && !mark.contains(document.activeElement)) self.open(null);
      });
    });
    function away(e) {
      if (!self.openId || layout !== 'd') return;
      if (e.target.closest && e.target.closest('.mk')) return;
      if (!stage.isConnected) return;
      self.open(null);
    }
    document.addEventListener('click', away);
    stage.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && self.openId) {
        var id = self.openId; self.open(null);
        var f = layout === 'd' ? stage.querySelector('.mk[data-id="' + id + '"] .mk__label') : stage.querySelector('.chip[data-id="' + id + '"]');
        if (f) f.focus();
        e.stopPropagation();
      }
    });
    var ro = new ResizeObserver(syncLayout);
    ro.observe(stage);
    syncLayout();
    self.destroy = function () { ro.disconnect(); document.removeEventListener('click', away); };
    if (opts.stage) { stage.classList.add('stage--frozen'); self.setStage(opts.stage); if (opts.open) self.open(opts.open); else if (opts.open === null) self.open(null); }
    else { self.setStage(1); }
    if (!self.openId) self.open(null);
    syncInert();
    return self;
  }

  window.Reveal = Reveal;
  window.REVEAL_POINTS = POINTS;
})();
