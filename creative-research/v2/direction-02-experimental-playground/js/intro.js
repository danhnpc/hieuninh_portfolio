/* Reduced-motion state + opening video intro (V1 behaviour, with the decided changes). */
(function () {
  'use strict';
  var root = document.documentElement;
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var KEY = 'd02-rm';
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  var RM = window.RM = {
    on: function () { return root.classList.contains('rm'); },
    apply: function () {
      var s = stored();
      var on = s === '1' || (s !== '0' && mq.matches);
      root.classList.toggle('rm', on);
      document.querySelectorAll('[data-rm-toggle]').forEach(function (b) { b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      window.dispatchEvent(new CustomEvent('rmchange', { detail: on }));
    },
    toggle: function () {
      try { localStorage.setItem(KEY, RM.on() ? '0' : '1'); } catch (e) {}
      RM.apply();
    }
  };
  mq.addEventListener && mq.addEventListener('change', RM.apply);
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('[data-rm-toggle]')) RM.toggle();
  });
  RM.apply();

  /* ---------------- Intro ---------------- */
  var section = document.getElementById('intro');
  var fix = document.getElementById('introFix');
  var video = document.getElementById('introVideo');
  var veil = document.getElementById('introVeil');
  var playBtn = document.getElementById('introPlay');
  var muteBtn = document.getElementById('introMute');
  var skipBtn = document.getElementById('introSkip');
  var hint = document.getElementById('introHint');
  var live = document.getElementById('live');

  var state = { active: false, soundOn: false, hintShown: false, wantPlay: false, pastEnd: false, autoDone: false, lastT: 0, lastAct: 0 };
  /* last user activity (scroll, wheel, touch, key, pointer press) for the idle check of the one-time auto-scroll */
  ['scroll', 'wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (ev) {
    window.addEventListener(ev, function () { state.lastAct = Date.now(); }, { passive: true });
  });

  function clamp(n) { return n < 0 ? 0 : n > 1 ? 1 : n; }
  function progress() {
    var p = clamp(window.scrollY / window.innerHeight);
    if (RM.on()) return p >= 0.5 ? 1 : 0; // reduced motion: simple cut, no scroll-linked fade
    return p;
  }

  function syncMuteUi() {
    var muted = video.muted || !state.soundOn;
    muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    muteBtn.textContent = muted ? 'Sound off' : 'Sound on';
    muteBtn.setAttribute('aria-label', muted ? 'Turn sound on' : 'Turn sound off');
  }

  function tryPlay() {
    var pr = video.play();
    if (pr && pr.catch) pr.catch(function () { /* autoplay blocked: poster frame + play button stay */ });
    return pr;
  }

  function onScroll() {
    if (!state.active) return;
    var p = progress();
    video.style.opacity = String(1 - p);
    veil.style.opacity = String(p);
    if (state.soundOn && !video.muted) video.volume = Math.max(0, Math.min(1, 1 - p)); // volume fades with scroll
    if (p >= 1) {
      if (!state.pastEnd) { state.pastEnd = true; state.wantPlay = state.wantPlay || !video.paused; video.pause(); fix.style.visibility = 'hidden'; }
    } else {
      if (state.pastEnd) { state.pastEnd = false; fix.style.visibility = ''; if (state.wantPlay) tryPlay(); } // resume on scroll up
    }
  }

  function showHint() {
    if (state.hintShown) return;
    state.hintShown = true;
    hint.classList.add('on');
  }
  video.addEventListener('timeupdate', function () {
    if (!video.duration || isNaN(video.duration)) return;
    if (video.duration - video.currentTime <= 3) showHint(); // ~3 s before the end, as V1
    // first playthrough ended: the loop wrapped to the start (or 'ended' below)
    if (state.lastT > video.duration - 1.5 && video.currentTime < state.lastT - 1) firstEnd();
    state.lastT = video.currentTime;
  });
  video.addEventListener('ended', function () { firstEnd(); });
  /* Owner decision (INTRO-VIDEO-SPEC.md item 5): once per page load, when the first playthrough ends,
     auto-scroll one screen down only if still inside the intro and idle for ~2 s. Not reduced motion. */
  function firstEnd() {
    if (state.autoDone || !state.active) return;
    state.autoDone = true;
    if (RM.on()) return;
    if (window.scrollY >= 0.5 * window.innerHeight) return;
    if (Date.now() - state.lastAct < 2000) return;
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    if (live) live.textContent = 'Intro finished, moving on to the identity reveal.';
  }
  video.addEventListener('play', function () { playBtn.dataset.playing = '1'; });

  function startWithSound() {
    state.soundOn = true;
    video.muted = false;
    video.volume = Math.max(0, 1 - progress());
    state.wantPlay = true;
    tryPlay();
    playBtn.hidden = true;
    syncMuteUi();
    if (live) live.textContent = 'Intro video playing with sound.';
  }
  playBtn.addEventListener('click', startWithSound);
  muteBtn.addEventListener('click', function () {
    if (video.paused && !state.soundOn) { startWithSound(); return; }
    var willMute = !video.muted;
    video.muted = willMute;
    state.soundOn = !willMute;
    if (!willMute) video.volume = Math.max(0, 1 - progress());
    syncMuteUi();
  });
  skipBtn.addEventListener('click', function () { skip(); });
  hint.addEventListener('click', function () {
    window.scrollTo({ top: window.innerHeight, behavior: RM.on() ? 'auto' : 'smooth' });
  });

  function skip() {
    var st = document.getElementById('stage');
    var y = st ? st.getBoundingClientRect().top + window.scrollY : window.innerHeight;
    window.scrollTo({ top: y, behavior: 'auto' });
    var h = document.getElementById('reveal-name');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }

  function setup() {
    video.muted = true; state.soundOn = false; syncMuteUi();
    state.hintShown = false; hint.classList.remove('on'); state.lastT = 0;
    state.pastEnd = false; fix.style.visibility = '';
    playBtn.hidden = false;
    video.style.opacity = '1'; veil.style.opacity = '0';
    if (RM.on()) {
      video.pause(); state.wantPlay = false;
      try { video.currentTime = 0.5; } catch (e) {}
      showHint(); // reduced motion: hint is always present, nothing auto-plays
    } else {
      state.wantPlay = true;
      tryPlay(); // muted autoplay; if blocked the still frame + play button remain
    }
    onScroll();
  }

  window.Intro = {
    setActive: function (on) {
      if (on === state.active) return;
      state.active = on;
      section.hidden = !on;
      fix.style.display = on ? '' : 'none';
      if (on) setup(); else { video.pause(); video.muted = true; state.soundOn = false; }
    },
    state: state,
    video: video
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('rmchange', function () { if (state.active) setup(); });
  section.hidden = true; fix.style.display = 'none';
})();
