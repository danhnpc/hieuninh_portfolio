(function () {
  "use strict";
  const get = id => document.getElementById(id);
  const intro = get("intro"), video = get("introVideo"), play = get("introPlay");
  const hint = get("introHint"), pause = get("introPause"), mute = get("introMute");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let reduced = motion.matches, resume = false, endedOnce = false, lastActivity = -Infinity;
  let past = false, active = false;
  function updateControls() {
    mute.textContent = video.muted ? "Unmute" : "Mute";
    pause.textContent = video.ended ? "Replay" : video.paused ? "Resume" : "Pause";
    play.hidden = !!video.error || !video.muted && !video.paused;
    if (video.ended) play.hidden = true;
  }
  function start() {
    if (past || !active) return;
    video.play().catch(updateControls);
  }
  function enter(smooth) {
    document.querySelector(".wordmark").focus({ preventScroll: true });
    window.scrollTo({top: intro.offsetHeight, behavior: smooth && !reduced ? "smooth" : "auto"});
  }
  function sync() {
    if (!active) return;
    const progress = Math.max(0, Math.min(1, scrollY / intro.offsetHeight));
    const fade = reduced ? 0 : progress;
    video.style.opacity = String(1 - fade);
    get("introVeil").style.opacity = String(fade);
    video.volume = 1 - fade;
    if (progress === 1 && !past) {
      past = true;
      resume = !video.paused || video.ended;
      video.pause();
      intro.inert = true;
      get("introFix").hidden = true;
    } else if (progress < 1 && past) {
      past = false;
      intro.inert = false;
      get("introFix").hidden = false;
      if (resume && !reduced) start();
    }
    const stage = get("stage");
    if (!stage) return;
    const distance = Math.max(0, scrollY - intro.offsetHeight);
    const fraction = distance / (innerHeight * 0.65);
    const step = reduced || fraction >= .9 ? 5 : fraction >= .66 ? 4 : fraction >= .4 ? 3 : fraction >= .12 ? 2 : 1;
    stage.querySelector(".identity").dataset.step = step;
    stage.querySelector(".advance").textContent = step === 5 ? "Selected works ↓" : "Reveal portrait ↓";
  }
  function setup() {
    if (!active) return;
    video.muted = true;
    if (!video.src) video.src = video.dataset.src;
    video.pause();
    if (!video.error) video.currentTime = 0.5;
    hint.hidden = !reduced;
    resume = false;
    sync();
    if (!reduced) start();
    updateControls();
  }
  function setMotion(on) {
    reduced = on;
    document.documentElement.classList.toggle("rm", on);
    document.querySelectorAll("[data-rm-toggle]").forEach(btn => btn.setAttribute("aria-pressed", String(on)));
    setup();
  }
  document.querySelectorAll("[data-rm-toggle]").forEach(btn => btn.onclick = () => setMotion(!reduced));
  motion.addEventListener("change", () => setMotion(motion.matches));
  setMotion(reduced);
  window.setIntroActive = on => {
    intro.hidden = !on;
    if (active === on) { sync(); return; }
    active = on;
    if (on) setup();
    else { video.pause(); video.muted = true; }
  };
  ["scroll", "wheel", "touchstart", "keydown", "pointerdown", "click"].forEach(event => {
    window.addEventListener(event, () => { lastActivity = performance.now(); }, { passive: true });
  });
  window.addEventListener("scroll", sync, {passive: true});
  window.addEventListener("resize", sync);
  video.ontimeupdate = () => {
    if (video.duration - video.currentTime <= 3) hint.hidden = false;
  };
  video.onended = () => {
    updateControls();
    if (endedOnce || !active) return;
    endedOnce = true;
    if (!reduced && scrollY < intro.offsetHeight / 2 && performance.now() - lastActivity >= 2000) enter(true);
  };
  video.onerror = () => {
    get("filmStatus").hidden = false;
    play.hidden = mute.hidden = pause.hidden = true;
  };
  video.onplay = video.onpause = video.onvolumechange = updateControls;
  play.onclick = () => {
    video.muted = false;
    video.volume = 1;
    start();
    pause.focus({preventScroll:true});
    updateControls();
  };
  pause.onclick = () => {
    if (video.paused) { hint.hidden = !reduced && video.ended; start(); }
    else video.pause();
  };
  mute.onclick = () => {
    video.muted = !video.muted;
    if (!video.muted && video.paused) start();
    updateControls();
  };
  get("introSkip").onclick = () => enter(false);
  hint.onclick = get("scrollCue").onclick = () => enter(true);
})();
