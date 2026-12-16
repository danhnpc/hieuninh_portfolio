import type { ReactNode } from 'react';
import { AFK_FRAMES, AI_PLATES, BUILT_SLUGS, CATEGORY_LABEL, HEORO_FRAMES, SAMPLE_LABEL, VIDEOS, bySlug, cardImage, heroImage, type Project, type Still } from '../data/projects';
import { Player } from '../components/player/Player';
import { Gallery } from '../components/gallery/Gallery';
import { mediaName, titleName } from '../components/ProjectCards';
import { PageTransition, SharedMedia, SharedTitle } from '../transitions/PageTransition';
import { Link, NextLink, PrevLink } from '../router/Router';
import { NotFoundPage } from './NotFoundPage';
import './ProjectPage.css';

/* Detail pages: three explicit variants (AfkDetail, HeoroDetail, AiDetail) assembled from shared parts
   (patterns-explicit-variants). No `type` or `mode` prop switches behaviour inside a part. */

const PLACEHOLDER = <span className="ph">Placeholder: owner to confirm</span>;

function Facts({ p, media }: { p: Project; media: string }) {
  return (
    <dl className="facts">
      <div><dt className="mono">Catalogue type</dt><dd>{CATEGORY_LABEL[p.category]} <span className="muted">({p.catalogueType})</span></dd></div>
      <div><dt className="mono">Media in this case</dt><dd>{media}</dd></div>
      <div><dt className="mono">Role</dt><dd>{PLACEHOLDER}</dd></div>
      <div><dt className="mono">Client</dt><dd>{PLACEHOLDER}</dd></div>
      <div><dt className="mono">Year</dt><dd>{PLACEHOLDER}</dd></div>
      <div><dt className="mono">Credits</dt><dd>{PLACEHOLDER}</dd></div>
    </dl>
  );
}

function CaseHead({ p, kind, children }: { p: Project; kind: string; children?: ReactNode }) {
  const n = BUILT_SLUGS.indexOf(p.slug) + 1;
  return (
    <header className="chead">
      <p className="chead__crumb"><Link to="/work" className="chead__back mono"><span aria-hidden="true">&larr;</span> Back to archive</Link></p>
      <p className="eyebrow"><b>Case {String(n).padStart(2, '0')} / 03</b> / {kind}</p>
      <SharedTitle name={titleName(p.slug)}><h1 className="disp chead__h">{p.name}</h1></SharedTitle>
      <p className="chead__d">{p.desc}</p>
      {children}
    </header>
  );
}

function PnTile({ p, dir }: { p: Project; dir: 'prev' | 'next' }) {
  const img = cardImage(p);
  const inner = (
    <>
      <img src={img.src} width={img.w} height={img.h} alt="" loading="lazy" decoding="async" />
      <span className="pn__txt"><span className="mono pn__dir">{dir === 'prev' ? 'Previous case' : 'Next case'}</span><span className="disp pn__name">{p.name}</span></span>
    </>
  );
  return dir === 'prev'
    ? <PrevLink to={`/work/${p.slug}`} className="pn__tile" aria-label={`Previous case: ${p.name}`}>{inner}</PrevLink>
    : <NextLink to={`/work/${p.slug}`} className="pn__tile pn__tile--next" aria-label={`Next case: ${p.name}`}>{inner}</NextLink>;
}

function PrevNext({ slug }: { slug: string }) {
  const i = BUILT_SLUGS.indexOf(slug);
  const prev = bySlug(BUILT_SLUGS[(i - 1 + BUILT_SLUGS.length) % BUILT_SLUGS.length])!;
  const next = bySlug(BUILT_SLUGS[(i + 1) % BUILT_SLUGS.length])!;
  return (
    <nav className="pn" aria-label="Other cases">
      <PnTile p={prev} dir="prev" />
      <PnTile p={next} dir="next" />
    </nav>
  );
}

function VideoHero({ p, src, aspect }: { p: Project; src: string; aspect: string }) {
  const hero = heroImage(p);
  return (
    <Player.Provider title={p.name}>
      <Player.Frame>
        <SharedMedia name={mediaName(p.slug)}>
          <Player.Screen aspect={aspect}>
            <Player.Video src={src} poster={hero.src} width={hero.w} height={hero.h} />
            <Player.BigPlay />
          </Player.Screen>
        </SharedMedia>
        <Player.Controls />
      </Player.Frame>
    </Player.Provider>
  );
}

function StillsSection({ id, title, label, noun, frames, height, aspect, lead }: { id: string; title: string; label: string; noun: string; frames: readonly Still[]; height: 'tall' | 'wide'; aspect: string; lead: string }) {
  return (
    <section className="csec" aria-labelledby={id}>
      <header className="csec__head">
        <h2 id={id} className="disp csec__h">{title}</h2>
        <p className="muted">{lead}</p>
      </header>
      <Gallery.Provider frames={frames} label={label} noun={noun}>
        <Gallery.Viewer height={height} />
        <Gallery.Pager><Gallery.Expand /></Gallery.Pager>
        <Gallery.Filmstrip aspect={aspect} />
        <Gallery.Lightbox />
      </Gallery.Provider>
    </section>
  );
}

function AfkDetail({ p }: { p: Project }) {
  return (
    <>
      <CaseHead p={p} kind="Motion-led" />
      <div className="cbody">
        <VideoHero p={p} src={VIDEOS['afk-forever'].src} aspect={`${p.thumbW} / ${p.thumbH}`} />
        <Facts p={p} media="1 video and 49 frames" />
      </div>
      <StillsSection id="afk-frames" title="Frames" label="AFK FOREVER" noun="Frame" frames={AFK_FRAMES} height="wide" aspect="2 / 1"
        lead="Forty-nine frames from the book. Use the arrow keys on the viewer, or pick a frame below." />
    </>
  );
}

function HeoroDetail({ p }: { p: Project }) {
  return (
    <>
      <CaseHead p={p} kind="Illustration-led" />
      <div className="cbody">
        <VideoHero p={p} src={VIDEOS.heoro.src} aspect={`${p.thumbW} / ${p.thumbH}`} />
        <Facts p={p} media="1 video and 15 illustrations" />
      </div>
      <StillsSection id="heoro-seq" title="Illustration sequence" label="Heoro" noun="Illustration" frames={HEORO_FRAMES} height="wide" aspect="16 / 9"
        lead="Fifteen illustrations, in order. Use the arrow keys on the viewer, or pick one below." />
    </>
  );
}

function AiDetail({ p }: { p: Project }) {
  const hero = heroImage(p);
  return (
    <>
      <CaseHead p={p} kind="Image-led" />
      <div className="cbody cbody--ai">
        <SharedMedia name={mediaName(p.slug)}>
          <figure className="cover" style={{ aspectRatio: `${p.thumbW} / ${p.thumbH}` }}>
            <img src={hero.src} width={hero.w} height={hero.h} alt="Cover image of AI Generated Art #1" decoding="async" />
          </figure>
        </SharedMedia>
        <Facts p={p} media="11 plates, shown uncropped" />
      </div>
      <StillsSection id="ai-plates" title="Plates" label="AI Generated Art #1" noun="Plate" frames={AI_PLATES} height="tall" aspect="4 / 5"
        lead="Eleven plates, uncropped. Previews are lightweight; Full size loads the original image." />
    </>
  );
}

function SampleDetail({ p }: { p: Project }) {
  return (
    <>
      <CaseHead p={p} kind="Sample" />
      <div className="cbody">
        <div className="notice" role="note">
          <p className="disp notice__h">Sample only</p>
          <p className="muted">{SAMPLE_LABEL}. This project appears in the archive to show the full catalogue; only AFK FOREVER, AI Generated Art #1 and Heoro are built.</p>
          <p><Link to="/work" className="btn btn--line">Back to the archive</Link></p>
        </div>
      </div>
    </>
  );
}

export default function ProjectPage({ slug }: { slug: string }) {
  const p = bySlug(slug);
  if (!p) return <NotFoundPage />;
  const body = p.slug === 'afk-forever' ? <AfkDetail p={p} /> : p.slug === 'heoro' ? <HeoroDetail p={p} /> : p.slug === 'ai-generated-art-1' ? <AiDetail p={p} /> : <SampleDetail p={p} />;
  return (
    <PageTransition>
      <div className="page case s-dark">
        <div className="wrap">
          {body}
          {p.built && <PrevNext slug={p.slug} />}
        </div>
      </div>
    </PageTransition>
  );
}

