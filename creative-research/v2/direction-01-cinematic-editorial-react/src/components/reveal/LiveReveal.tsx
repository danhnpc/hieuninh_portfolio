import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Reveal, RevealComposition, type StageNo } from './Reveal';
import { useReducedMotion } from '../../hooks/useMotionPrefs';

/* Scroll-aware, never scroll-hijacking: a tall track with a sticky stage. Progress is read in a passive,
   rAF-throttled scroll handler; React state changes only when the stage number changes (5 times at most). */
const THRESHOLDS = [0, 0.05, 0.2, 0.36, 0.56] as const; // progress at which stage 1..5 begins

const WIDE_QUERY = '(min-width: 1000px)';
const subscribeWide = (cb: () => void) => { const m = window.matchMedia(WIDE_QUERY); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb); };
const wideNow = () => window.matchMedia(WIDE_QUERY).matches;

function stageFor(p: number): StageNo {
  let s = 1;
  for (let i = 0; i < THRESHOLDS.length; i++) if (p >= THRESHOLDS[i]) s = i + 1;
  return s as StageNo;
}

export function LiveReveal() {
  const reduced = useReducedMotion();
  const wide = useSyncExternalStore(subscribeWide, wideNow, () => true);
  const track = useRef<HTMLElement | null>(null);
  const [stage, setStage] = useState<StageNo>(1);

  useEffect(() => {
    if (reduced) { setStage(5); return; }
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = track.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / total));
      setStage(stageFor(p)); // bails out when unchanged
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    read();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [reduced]);

  return (
    <section ref={track} id="reveal" className={`reveal-track s-dark${reduced ? ' is-static' : ''}`} aria-label="Identity reveal">
      <div className="reveal-sticky">
        <Reveal.Provider stage={stage} layout={wide ? 'wide' : 'narrow'}>
          <RevealComposition heading="h1" />
        </Reveal.Provider>
      </div>
    </section>
  );
}
