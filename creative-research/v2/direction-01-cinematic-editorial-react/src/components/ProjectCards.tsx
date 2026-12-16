import { ViewTransition } from 'react';
import { cardImage, CATEGORY_LABEL, SAMPLE_LABEL, type Project } from '../data/projects';
import { Link } from '../router/Router';
import { SharedMedia, SharedTitle } from '../transitions/PageTransition';
import './ProjectCards.css';

/* Shared-element names are unique per mounted view: only ONE of ReelCard / ArchiveCard for a slug is mounted at a time
   (home vs archive), so `work-media-<slug>` never collides with the detail hero. */
export const mediaName = (slug: string) => `work-media-${slug}`;
export const titleName = (slug: string) => `work-title-${slug}`;

const KIND: Record<string, string> = { afk: 'Motion-led', heoro: 'Illustration-led', ai: 'Image-led' };
const kindOf = (p: Project) => (p.slug === 'afk-forever' ? KIND.afk : p.slug === 'heoro' ? KIND.heoro : KIND.ai);

/** Selected Works: a large "reel" row. One link wraps media + text (single tab stop). */
export function ReelCard({ p, n, flip }: { p: Project; n: number; flip: boolean }) {
  const img = cardImage(p);
  return (
    <article className="reel" data-flip={flip}>
      <Link to={`/work/${p.slug}`} className="reel__link" aria-label={`${p.name}, open case`}>
        <SharedMedia name={mediaName(p.slug)}>
          <figure className="reel__media" style={{ aspectRatio: `${p.thumbW} / ${p.thumbH}` }}>
            <img src={img.src} width={img.w} height={img.h} alt="" loading={n === 1 ? 'eager' : 'lazy'} decoding="async" />
            <span className="reel__no mono">Reel {String(n).padStart(2, '0')}</span>
          </figure>
        </SharedMedia>
        <div className="reel__txt">
          <p className="eyebrow"><b>{kindOf(p)}</b> / {CATEGORY_LABEL[p.category]}</p>
          <SharedTitle name={titleName(p.slug)}><h3 className="disp reel__title">{p.name}</h3></SharedTitle>
          <p className="reel__desc">{p.desc}</p>
          <span className="reel__cta mono" aria-hidden="true">Open case <i>&rarr;</i></span>
        </div>
      </Link>
    </article>
  );
}

/** Archive grid card. Built = link with a shared-element morph; sample = static, clearly labelled. */
export function ArchiveCard({ p, n }: { p: Project; n: number }) {
  const img = cardImage(p);
  const body = (
    <>
      <span className="acard__no mono">{String(n).padStart(2, '0')}</span>
      {p.built ? (
        <SharedMedia name={mediaName(p.slug)}>
          <div className="acard__media"><img src={img.src} width={img.w} height={img.h} alt="" loading="lazy" decoding="async" /></div>
        </SharedMedia>
      ) : (
        <div className="acard__media"><img src={img.src} width={img.w} height={img.h} alt="" loading="lazy" decoding="async" /></div>
      )}
      <div className="acard__txt">
        {p.built
          ? <SharedTitle name={titleName(p.slug)}><h3 className="acard__title">{p.name}</h3></SharedTitle>
          : <h3 className="acard__title">{p.name}</h3>}
        <p className="acard__desc">{p.desc}</p>
        <p className="acard__meta mono">
          <span>{CATEGORY_LABEL[p.category]}</span>
          {p.built ? <b className="acard__tag acard__tag--full">Full case</b> : <b className="acard__tag">{SAMPLE_LABEL}</b>}
        </p>
        {p.note && <p className="acard__note mono">{p.note}</p>}
      </div>
    </>
  );
  // Outer boundary = list identity (filter changes; must sit BEFORE any DOM node so enter/exit fire);
  // inner named boundaries = shared element (navigation)
  return (
    <ViewTransition enter="card-in" exit="card-out" update="card" default="none">
      <li className="acard-li">
        {p.built
          ? <Link to={`/work/${p.slug}`} className="acard acard--built" aria-label={`${p.name}, open case`}>{body}</Link>
          : <article className="acard acard--sample" aria-label={`${p.name}. ${SAMPLE_LABEL}`}>{body}</article>}
      </li>
    </ViewTransition>
  );
}
