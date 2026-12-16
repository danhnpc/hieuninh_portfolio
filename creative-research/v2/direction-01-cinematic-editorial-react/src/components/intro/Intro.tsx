import { createContext, use, type ReactNode } from 'react';
import { useIntroVideo, type IntroContextValue } from '../../hooks/useIntroVideo';
import { VIDEOS } from '../../data/projects';
import './Intro.css';

/* Compound component: <Intro.Provider> owns the hook; parts read state/actions/meta from context (composition patterns:
   architecture-compound-components, state-context-interface). Consumers decide which parts to render. */
const IntroContext = createContext<IntroContextValue | null>(null);
function useIntro() {
  const v = use(IntroContext);
  if (!v) throw new Error('Intro parts must be used inside <Intro.Provider>');
  return v;
}

function Provider({ children }: { children: ReactNode }) {
  const value = useIntroVideo();
  return <IntroContext value={value}>{children}</IntroContext>;
}

/** Fixed full-screen video + dark veil. Decorative: hidden from assistive tech. */
function Backdrop() {
  const { meta } = useIntro();
  return (
    <div className="intro-bg" aria-hidden="true">
      <video ref={meta.videoRef} src={`${VIDEOS.intro}#t=0.1`} muted loop playsInline preload="metadata" tabIndex={-1} />
      <div ref={meta.veilRef} className="intro-bg__veil" />
    </div>
  );
}

function Stage({ children }: { children: ReactNode }) {
  return <section id="intro" className="intro" aria-label="Opening intro">{children}</section>;
}

const PlayIcon = () => (
  <svg viewBox="0 0 100 100" className="intro__play-icon" aria-hidden="true" focusable="false"><polygon points="38,28 72,50 38,72" fill="currentColor" /></svg>
);

function PlayButton() {
  const { state, actions } = useIntro();
  if (state.soundOn) return null;
  const label = state.status === 'playing' ? 'Play with sound' : 'Play intro with sound';
  return (
    <div className="intro__center">
      <button type="button" className="intro__play" onClick={actions.playWithSound} aria-label={label}>
        <PlayIcon />
      </button>
      <p className="mono intro__cap">{state.status === 'playing' ? 'Playing muted. Press for sound' : state.reduced ? 'Motion reduced. Press to play' : 'Press to play with sound'}</p>
      <p className="mono intro__scroll" data-hidden={state.hintVisible}>Scroll down to see more</p>
    </div>
  );
}

/** Appears ~3 s before the video ends; click scrolls one screen down. */
function Hint() {
  const { state, actions } = useIntro();
  return (
    <button type="button" className="intro__hint" data-visible={state.hintVisible} onClick={actions.scrollDown} tabIndex={state.hintVisible ? 0 : -1} aria-hidden={!state.hintVisible}>
      <span className="mono">Scroll down to see more</span>
      <span className="intro__hint-ring" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 5v14M6 13l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" /></svg></span>
    </button>
  );
}

function Controls() {
  const { state, actions } = useIntro();
  return (
    <div className="intro__controls">
      <button type="button" className="intro__btn" onClick={actions.skip}>Skip intro</button>
      <button type="button" className="intro__btn" onClick={actions.toggleMute} aria-pressed={!state.muted}>
        {state.muted ? 'Sound off' : 'Sound on'}
        <span className="visually-hidden">{state.muted ? ', press to unmute' : ', press to mute'}</span>
      </button>
    </div>
  );
}

export const Intro = { Provider, Backdrop, Stage, PlayButton, Hint, Controls };
