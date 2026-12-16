/* Identity Reveal, Concept 02 choreography: sticker portrait drops and flips in, name letters snap in as tiles,
   four tool-badge markers orbit the portrait then settle, one panel at a time. Time-sequenced when the stage
   scrolls into view (no scroll hijack, page scrolls normally), with a visible Skip link, stage dots and Replay.
   Same factory renders the frozen storyboard frames. Layout (desktop / mobile) comes from a container query. */
(function () {
  'use strict';
  var PF = window.PORTFOLIO;
  function A(rel) { return window.ASSET_ROOT + rel.split('/').map(encodeURIComponent).join('/'); }
  window.A = A;

  // Verified identity points (same facts as Concept 1). Wording is this concept's own; nothing invented.
  var POINTS = [
    { id: 'design', n: '01', label: 'Design', icon: 'ps', ang: -125, tone: 'yellow',
      text: 'Design is one of the three V1 disciplines. Catalogue entries include AFK FOREVER (final AR book), SHEGAN (vegan cosmetics) and PMSG (interiors). Photoshop is in the V1 tools row.',
      href: '#/work/afk-forever', cta: 'Open AFK FOREVER' },
    { id: 'video', n: '02', label: 'Video Editing', icon: 'pr', ang: -35, tone: 'pink',
      text: 'Premiere Pro, After Effects and DaVinci Resolve are in the V1 tools row. Video work in the catalogue includes Heoro, Cupid and TỪ TỪ.',
      href: '#/work/heoro', cta: 'Open Heoro' },
    { id: 'ai', n: '03', label: 'AI', icon: 'rw', ang: 40, tone: 'violet',
      text: 'Runway is in the V1 tools row. AI work in the catalogue: AI Generated Art #1, Call of Duty visuals and Neopets Faeries Fragments.',
      href: '#/work/neopets-faeries-fragments', cta: 'Open Neopets Faeries Fragments' },
    { id: 'photo', n: '04', label: 'Photography', icon: 'lr', ang: 140, tone: 'green',
      text: 'Photo Project #1: photography capturing unique, expressive moments. Lightroom is in the V1 tools row.',
      href: '#/work', cta: 'Browse the archive' }
  ];
  var LABELS = ['Quiet stage', 'Portrait', 'Name', 'Identity points', 'Settled'];
  var TIMES = [0, 600, 1700, 3000, 5600]; // ms at which stages 1..5 begin (live mode)
  var ORBIT_MS = 2600;                    // orbit-in tween length, stage 4 start to settle
  var uid = 0;

  function tiles(word, start) {
    var colors = ['white', 'yellow', 'pink', 'white', 'mint'];
    return word.split('').map(function (c, i) {
      var k = start + i;
      return '<span class="lt lt--' + colors[k % colors.length] + '" style="--i:' + k + ';--tr:' + (((k * 7) % 9) - 4) + 'deg"><b>' + c + '</b></span>';
    }).join('');
  }

  function html(heading) {
    var id = ++uid;
    var rows = '<span class="nm__row" aria-hidden="true">' + tiles('NINH', 0) + '<i class="nm__gap"></i>' + tiles('PHAN', 4) + '</span>' +
               '<span class="nm__row" aria-hidden="true">' + tiles('QUANG', 8) + '<i class="nm__gap"></i>' + tiles('HIEU', 13) + '</span>';
    var name = heading
      ? '<h1 class="nm" id="reveal-name" aria-label="Ninh Phan Quang Hieu">' + rows + '</h1>'
      : '<div class="nm" role="img" aria-label="Ninh Phan Quang Hieu">' + rows + '</div>';
    var marks = POINTS.map(function (p, i) {
      return '<button type="button" class="mk mk--' + p.tone + '" data-id="' + p.id + '" aria-expanded="false" aria-controls="pn' + id + '" style="--i:' + i + '">' +
        '<span class="mk__badge"><img src="' + A(PF.icons[p.icon]) + '" alt="" width="40" height="40"></span>' +
        '<span class="mk__label"><b>' + p.n + '</b> ' + p.label + '</span></button>';
    }).join('');
    var chips = POINTS.map(function (p) {
      return '<button type="button" class="chip chip--' + p.tone + '" data-id="' + p.id + '" aria-expanded="false" aria-controls="pn' + id + '">' +
        '<img src="' + A(PF.icons[p.icon]) + '" alt="" width="20" height="20"><span>' + (p.id === 'video' ? 'Video' : p.id === 'photo' ? 'Photo' : p.label) + '</span></button>';
    }).join('');
    var dots = LABELS.map(function (l, i) {
      return '<button type="button" class="sd" data-s="' + (i + 1) + '" aria-label="Show stage ' + (i + 1) + ': ' + l + '"><span>' + (i + 1) + '</span></button>';
    }).join('');
    var peeks = PF.projects.filter(function (p) { return p.built; }).map(function (p, i) {
      return '<img class="peek peek--' + i + '" src="' + A(p.thumb.s) + '" alt="" width="320" height="180" loading="lazy" decoding="async">';
    }).join('');
    return '<div class="rv__shapes" aria-hidden="true"><i class="sh sh--a"></i><i class="sh sh--b"></i><i class="sh sh--c"></i><i class="sh sh--d"></i><i class="sh sh--e"></i></div>' +
      '<a class="rv__skip" href="#/works">Skip to selected works</a>' +
      '<div class="rv__ctl" role="group" aria-label="Reveal stage"><span class="rv__slabel" aria-live="off">01 / 05 Quiet stage</span><span class="rv__dots">' + dots + '</span><button type="button" class="rv__replay">Replay</button></div>' +
      '<div class="rv__grid">' +
        '<div class="rv__text">' +
          '<p class="rv__eyebrow">Portfolio V2 / Concept 02</p>' + name +
          '<p class="rv__tag">It is truly an honor to collaborate with you</p>' +
          '<div class="pn" id="pn' + id + '" role="region" aria-label="Identity point details"><div class="pn__head"><span class="pn__n"></span><h2 class="pn__t"></h2><button type="button" class="pn__x" aria-label="Close details">&times;</button></div><p class="pn__p"></p><a class="btn btn--sm pn__a" href="#/"></a></div>' +
          '<a class="btn rv__cta" href="#/works">See selected works</a>' +
        '</div>' +
        '<div class="rv__art"><div class="rv__ring" aria-hidden="true"></div>' +
          '<figure class="pt"><img src="' + A(PF.avatar.s) + '" width="' + PF.avatar.w + '" height="' + PF.avatar.h + '" alt="Portrait of Ninh Phan Quang Hieu in a denim jacket, silver-blond hair and round glasses, in an autumn garden"></figure>' +
          '<div class="mks" role="group" aria-label="Identity points">' + marks + '</div>' +
        '</div>' +
        '<div class="chips" role="group" aria-label="Identity points">' + chips + '</div>' +
      '</div>' +
      '<div class="rv__peeks" aria-hidden="true">' + peeks + '</div>';
  }

  function Reveal(stage, opts) {
    opts = opts || {};
    stage.classList.add('rv');
    stage.innerHTML = html(opts.heading !== false);
    var self = { stage: stage, stageNo: 0, openId: null, auto: true, rot: 0 };
    var art = stage.querySelector('.rv__art');
    var marks = Array.prototype.slice.call(stage.querySelectorAll('.mk'));
    var panel = stage.querySelector('.pn');
    var timers = [], raf = 0, tweenStart = 0;

    function place(rot) {
      self.rot = rot;
      marks.forEach(function (m, i) {
        var a = (POINTS[i].ang + rot) * Math.PI / 180;
        m.style.setProperty('--x', (50 + 50 * Math.cos(a)).toFixed(2) + '%');
        m.style.setProperty('--y', (50 + 50 * Math.sin(a)).toFixed(2) + '%');
      });
    }
    function stopTween() { if (raf) cancelAnimationFrame(raf); raf = 0; }
    function tween() {
      stopTween();
      tweenStart = performance.now();
      (function step(t) {
        var k = Math.min(1, (t - tweenStart) / ORBIT_MS), e = 1 - Math.pow(1 - k, 3);
        place(300 * (1 - e));
        if (k < 1) raf = requestAnimationFrame(step); else raf = 0;
      })(tweenStart);
    }
    function snap() { stopTween(); place(0); }

    function renderPanel() {
      var p = POINTS.filter(function (x) { return x.id === self.openId; })[0];
      panel.classList.toggle('is-open', !!p);
      panel.dataset.tone = p ? p.tone : '';
      if (!p) return;
      panel.querySelector('.pn__n').textContent = p.n + ' / 04';
      panel.querySelector('.pn__t').textContent = p.label;
      panel.querySelector('.pn__p').textContent = p.text;
      var a = panel.querySelector('.pn__a'); a.textContent = p.cta; a.setAttribute('href', p.href);
    }
    function syncInert() {
      var on = self.stageNo >= 4;
      art.querySelector('.mks').inert = !on;
      stage.querySelector('.chips').inert = !on;
      panel.inert = !self.openId;
    }
    self.open = function (id, user) {
      if (user) { self.auto = false; if (raf) snap(); } // a real choice snaps the orbit into its settled spots
      self.openId = id;
      stage.querySelectorAll('.mk, .chip').forEach(function (b) {
        var o = b.dataset.id === id;
        b.classList.toggle('is-open', o);
        b.setAttribute('aria-expanded', o ? 'true' : 'false');
      });
      renderPanel(); syncInert();
    };
    self.setStage = function (n) {
      self.stageNo = n;
      stage.dataset.stage = n;
      for (var i = 1; i <= 5; i++) stage.classList.toggle('is-s' + i, n >= i);
      stage.querySelector('.rv__slabel').textContent = '0' + n + ' / 05 ' + LABELS[n - 1];
      stage.querySelectorAll('.sd').forEach(function (d) { d.setAttribute('aria-current', +d.dataset.s === n ? 'step' : 'false'); d.classList.toggle('on', +d.dataset.s <= n); });
      if (n >= 4 && self.auto && !self.openId) self.open('design'); // one panel auto-opens at stage 4
      if (n < 4) { self.open(null); self.auto = true; }
      syncInert();
    };
    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    self.jump = function (n) { // immediate, used by dots, reduced motion, storyboard
      clearTimers(); stopTween();
      place(n === 4 ? (opts.rot != null ? opts.rot : 70) : 0);
      self.setStage(n);
    };
    self.play = function () { // time-sequenced run, once the stage is in view
      clearTimers(); stopTween();
      if (window.RM && RM.on()) { self.jump(5); return; }
      self.auto = true; self.open(null); place(300); self.setStage(1);
      TIMES.forEach(function (t, i) {
        if (i === 0) return;
        timers.push(setTimeout(function () {
          self.setStage(i + 1);
          if (i + 1 === 4) tween();
          if (i + 1 === 5) { stopTween(); place(0); }
        }, t));
      });
    };
    self.destroy = function () { clearTimers(); stopTween(); ro && ro.disconnect(); document.removeEventListener('click', away); window.removeEventListener('rmchange', onRm); };

    stage.addEventListener('click', function (e) {
      var d = e.target.closest('.sd');
      if (d) { self.jump(+d.dataset.s); return; }
      if (e.target.closest('.rv__replay')) { self.play(); return; }
      if (e.target.closest('.pn__x')) { closeFocus(); return; }
      var b = e.target.closest('.mk, .chip');
      if (b) self.open(self.openId === b.dataset.id ? null : b.dataset.id, true);
    });
    function closeFocus() {
      var id = self.openId; self.open(null, true);
      var f = stage.querySelector((stage.querySelector('.chips').offsetParent && getComputedStyle(stage.querySelector('.chips')).display !== 'none' ? '.chip' : '.mk') + '[data-id="' + id + '"]');
      if (f) f.focus();
    }
    function away(e) {
      if (!self.openId || !stage.isConnected || stage.classList.contains('rv--frozen')) return;
      if (e.target.closest && e.target.closest('.mk, .chip, .pn')) return;
      self.open(null, true);
    }
    document.addEventListener('click', away);
    stage.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && self.openId) { closeFocus(); e.stopPropagation(); }
    });
    function onRm() { if (opts.stage) return; if (RM.on()) self.jump(5); }
    window.addEventListener('rmchange', onRm);

    // pointer-follow tilt on the portrait (fine pointers only, not with reduced motion)
    if (!opts.stage) {
      var pt = stage.querySelector('.pt'), ticking = false;
      stage.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse' || (window.RM && RM.on()) || ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          ticking = false;
          var r = stage.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
          pt.style.setProperty('--tx', (x * 14).toFixed(2) + 'deg');
          pt.style.setProperty('--ty', (-y * 12).toFixed(2) + 'deg');
        });
      });
      // scroll-aware drift of the floating shapes
      var sTick = false;
      window.addEventListener('scroll', function () {
        if (sTick || !stage.isConnected || (window.RM && RM.on())) return;
        sTick = true;
        requestAnimationFrame(function () {
          sTick = false;
          var r = stage.getBoundingClientRect();
          stage.style.setProperty('--sy', (-r.top / 100).toFixed(2));
        });
      }, { passive: true });
    }

    var ro = null;
    if (opts.stage) {
      stage.classList.add('rv--frozen');
      place(0);
      self.jump(opts.stage);
      if (opts.open) self.open(opts.open);
      self.auto = false;
      syncInert();
      panel.inert = true;
    } else {
      place(300);
      self.setStage(1);
      var started = false;
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (en.isIntersecting && !started) { started = true; self.play(); }
        });
      }, { threshold: 0.45 });
      io.observe(stage);
      var d = self.destroy; self.destroy = function () { io.disconnect(); d(); };
      if (window.RM && RM.on()) self.jump(5);
    }
    return self;
  }

  window.Reveal = Reveal;
  window.REVEAL_POINTS = POINTS;
})();
