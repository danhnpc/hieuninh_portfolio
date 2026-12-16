import { createContext, use, useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from 'react';
import './Player.css';

/* Accessible video player as a compound component. Provider owns the <video> and exposes { state, actions, meta }.
   High-frequency values (progress, time label) are written to DOM refs in event handlers, never to React state
   (rerender-use-ref-transient-values). Video is never autoplayed with sound; default muted; preload="none". */

interface PlayerContextValue {
  state: { playing: boolean; muted: boolean; started: boolean; fullscreen: boolean };
  actions: { toggle: () => void; toggleMute: () => void; seekBy: (s: number) => void; seekTo: (frac: number) => void; toggleFullscreen: () => void };
  meta: { title: string; videoRef: RefObject<HTMLVideoElement | null>; frameRef: RefObject<HTMLDivElement | null>; rangeRef: RefObject<HTMLInputElement | null>; timeRef: RefObject<HTMLSpanElement | null> };
}
const PlayerContext = createContext<PlayerContextValue | null>(null);
function usePlayer() {
  const v = use(PlayerContext);
  if (!v) throw new Error('Player parts must be used inside <Player.Provider>');
  return v;
}

const fmt = (s: number) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '-:--');

function Provider({ title, children }: { title: string; children: ReactNode }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const rangeRef = useRef<HTMLInputElement | null>(null);
  const timeRef = useRef<HTMLSpanElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [started, setStarted] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    const v = videoRef.current; if (!v) return;
    const paint = () => {
      const d = v.duration, t = v.currentTime;
      if (rangeRef.current) {
        rangeRef.current.value = String(d > 0 ? Math.round((t / d) * 1000) : 0);
        rangeRef.current.setAttribute('aria-valuetext', `${fmt(t)} of ${fmt(d)}`);
      }
      if (timeRef.current) timeRef.current.textContent = `${fmt(t)} / ${fmt(d)}`;
    };
    const onPlay = () => { setPlaying(true); setStarted(true); };
    const onPause = () => setPlaying(false);
    const onVol = () => setMuted(v.muted);
    v.addEventListener('play', onPlay); v.addEventListener('pause', onPause); v.addEventListener('ended', onPause);
    v.addEventListener('volumechange', onVol);
    v.addEventListener('timeupdate', paint); v.addEventListener('durationchange', paint); v.addEventListener('loadedmetadata', paint);
    const onFs = () => setFullscreen(document.fullscreenElement === frameRef.current);
    document.addEventListener('fullscreenchange', onFs);
    paint();
    return () => {
      v.removeEventListener('play', onPlay); v.removeEventListener('pause', onPause); v.removeEventListener('ended', onPause);
      v.removeEventListener('volumechange', onVol);
      v.removeEventListener('timeupdate', paint); v.removeEventListener('durationchange', paint); v.removeEventListener('loadedmetadata', paint);
      document.removeEventListener('fullscreenchange', onFs);
    };
  }, []);

  const actions = useMemo<PlayerContextValue['actions']>(() => ({
    toggle: () => { const v = videoRef.current; if (!v) return; if (v.paused) void v.play().catch(() => {}); else v.pause(); },
    toggleMute: () => { const v = videoRef.current; if (v) v.muted = !v.muted; },
    seekBy: (s) => { const v = videoRef.current; if (v && Number.isFinite(v.duration)) v.currentTime = Math.min(v.duration, Math.max(0, v.currentTime + s)); },
    seekTo: (f) => { const v = videoRef.current; if (v && Number.isFinite(v.duration)) v.currentTime = f * v.duration; },
    toggleFullscreen: () => {
      const f = frameRef.current; if (!f) return;
      // Fullscreen can be refused (iframe policy, no gesture); the button simply stays unpressed
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
      else void f.requestFullscreen?.()?.catch(() => {});
    },
  }), []);

  const value = useMemo<PlayerContextValue>(() => ({
    state: { playing, muted, started, fullscreen }, actions, meta: { title, videoRef, frameRef, rangeRef, timeRef },
  }), [playing, muted, started, fullscreen, actions, title]);
  return <PlayerContext value={value}>{children}</PlayerContext>;
}

/** The focusable frame: holds the video + controls and owns the keyboard shortcuts. */
function Frame({ children }: { children: ReactNode }) {
  const { actions, meta, state } = usePlayer();
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const t = e.target as HTMLElement;
    if (t.closest('input, button')) return; // native controls keep their own keys
    switch (e.key) {
      case ' ': case 'k': e.preventDefault(); actions.toggle(); break;
      case 'm': actions.toggleMute(); break;
      case 'f': actions.toggleFullscreen(); break;
      case 'ArrowLeft': e.preventDefault(); actions.seekBy(-5); break;
      case 'ArrowRight': e.preventDefault(); actions.seekBy(5); break;
    }
  };
  return (
    <div ref={meta.frameRef} className="player" data-started={state.started} data-fs={state.fullscreen}
      role="group" aria-label={`${meta.title} video player`} aria-describedby="player-keys" tabIndex={0} onKeyDown={onKeyDown}>
      {children}
      <p id="player-keys" className="visually-hidden">Keyboard: space or K play and pause, M mute, F fullscreen, left and right arrows seek five seconds.</p>
    </div>
  );
}

/** The picture area (poster, video, big play). Wrap this in the shared-element boundary. */
function Screen({ aspect, children }: { aspect: string; children: ReactNode }) {
  return <div className="player__screen" style={{ aspectRatio: aspect }}>{children}</div>;
}

function Video({ src, poster, width, height }: { src: string; poster: string; width: number; height: number }) {
  const { meta, actions } = usePlayer();
  return (
    <video ref={meta.videoRef} className="player__video" src={src} poster={poster} width={width} height={height} muted playsInline preload="none"
      onClick={actions.toggle} aria-label={`${meta.title} video`}>
      <p>Your browser cannot play this video. <a href={src}>Open the video file</a>.</p>
    </video>
  );
}

function BigPlay() {
  const { state, actions } = usePlayer();
  if (state.started) return null;
  return (
    <button type="button" className="player__big" onClick={actions.toggle} aria-label="Play video, muted">
      <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><polygon points="36,26 74,50 36,74" fill="currentColor" /></svg>
    </button>
  );
}

function Controls() {
  const { state, actions, meta } = usePlayer();
  return (
    <div className="player__bar">
      <button type="button" className="pbtn" onClick={actions.toggle}>{state.playing ? 'Pause' : 'Play'}</button>
      <input ref={meta.rangeRef} className="player__range" type="range" min={0} max={1000} step={1} defaultValue={0} aria-label="Seek"
        onInput={(e) => actions.seekTo(Number((e.target as HTMLInputElement).value) / 1000)} />
      <span ref={meta.timeRef} className="mono player__time" aria-hidden="true">0:00 / -:--</span>
      <button type="button" className="pbtn" onClick={actions.toggleMute} aria-pressed={state.muted}>{state.muted ? 'Unmute' : 'Mute'}</button>
      <button type="button" className="pbtn" onClick={actions.toggleFullscreen} aria-pressed={state.fullscreen}>{state.fullscreen ? 'Exit full' : 'Fullscreen'}</button>
    </div>
  );
}

export const Player = { Provider, Frame, Screen, Video, BigPlay, Controls };
