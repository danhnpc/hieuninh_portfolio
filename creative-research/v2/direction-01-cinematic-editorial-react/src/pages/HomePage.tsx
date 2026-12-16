import { AVATAR, CONTACT, PROJECTS, POINTS, SAMPLE_LABEL, TAGLINE, TOOLS, cardImage, bySlug, BUILT_SLUGS } from '../data/projects';
import { Intro } from '../components/intro/Intro';
import { LiveReveal } from '../components/reveal/LiveReveal';
import { ReelCard } from '../components/ProjectCards';
import { PageTransition } from '../transitions/PageTransition';
import { Link } from '../router/Router';
import './HomePage.css';

function SelectedWorks() {
  const built = BUILT_SLUGS.map((s) => bySlug(s)!);
  return (
    <section id="selected" className="sec s-dark-2" aria-labelledby="sel-h">
      <div className="sprockets sprockets--ink" aria-hidden="true" />
      <div className="wrap">
        <header className="slate">
          <p className="eyebrow"><b>Programme / Reels 01 to 03</b></p>
          <h2 id="sel-h" className="disp slate__h">Selected <span className="ser">works</span></h2>
          <p className="slate__p muted">Three fully built cases from the catalogue: motion, illustration and image-led work. The other eleven live in the archive as samples.</p>
        </header>
        <div className="reels">
          {built.map((p, i) => <ReelCard key={p.slug} p={p} n={i + 1} flip={i % 2 === 1} />)}
        </div>
      </div>
    </section>
  );
}

function ArchivePreview() {
  return (
    <section id="archive-preview" className="sec s-light" aria-labelledby="prev-h">
      <div className="wrap">
        <header className="slate slate--row">
          <div>
            <p className="eyebrow"><b>Archive / 14 projects</b></p>
            <h2 id="prev-h" className="disp slate__h">The <span className="ser">film</span> archive</h2>
          </div>
          <Link to="/work" className="btn btn--line">Open the archive <span aria-hidden="true">&rarr;</span></Link>
        </header>
      </div>
      <div className="strip" role="region" aria-label="Archive preview, scrollable" tabIndex={0}>
        <ul className="strip__list">
          {PROJECTS.map((p, i) => {
            const img = cardImage(p);
            const inner = (
              <>
                <span className="strip__no mono">{String(i + 1).padStart(2, '0')}</span>
                <img src={img.src} width={img.w} height={img.h} alt="" loading="lazy" decoding="async" />
                <span className="strip__name">{p.name}</span>
                <span className="strip__tag mono">{p.built ? 'Full case' : 'Sample'}</span>
              </>
            );
            return (
              <li key={p.slug}>
                {p.built
                  ? <Link to={`/work/${p.slug}`} className="strip__item strip__item--built" aria-label={`${p.name}, open case`}>{inner}</Link>
                  : <div className="strip__item" role="group" aria-label={`${p.name}. ${SAMPLE_LABEL}`}>{inner}</div>}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="wrap"><p className="mono muted strip__note">Eleven of these are samples: {SAMPLE_LABEL.toLowerCase()}.</p></div>
    </section>
  );
}

function Capabilities() {
  return (
    <section id="capabilities" className="sec s-dark" aria-labelledby="cap-h">
      <div className="wrap">
        <p className="eyebrow"><b>Capabilities / 4 disciplines</b></p>
        <h2 id="cap-h" className="disp slate__h cap__h">What the <span className="ser">work</span> covers</h2>
        <ol className="cap">
          {POINTS.map((p) => (
            <li key={p.id} className="cap__item">
              <p className="mono cap__n">{p.n}</p>
              <h3 className="disp cap__t">{p.label}</h3>
              <p className="cap__p">{p.text}</p>
              <Link to={p.to} className="cap__go mono">{p.cta} <span aria-hidden="true">&rarr;</span></Link>
            </li>
          ))}
        </ol>
        <div className="tools">
          <p className="eyebrow">Tools (V1 tools row)</p>
          <ul className="tools__list">
            {TOOLS.map((t) => (
              <li key={t.id}><img src={t.src} alt="" width={40} height={40} loading="lazy" decoding="async" /><span className="mono">{t.name}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="sec s-paper" aria-labelledby="about-h">
      <div className="wrap about">
        <figure className="about__fig">
          <img src={AVATAR.src} width={AVATAR.w} height={AVATAR.h} alt={AVATAR.alt} loading="lazy" decoding="async" />
        </figure>
        <div className="about__txt">
          <p className="eyebrow"><b>About</b></p>
          <h2 id="about-h" className="disp slate__h">Ninh Phan <span className="ser">Quang Hiếu</span></h2>
          <p className="about__lede ser">{TAGLINE}</p>
          <dl className="about__facts">
            <div><dt className="mono">Disciplines</dt><dd>Design, Video Editing, AI, Photography</dd></div>
            <div><dt className="mono">Biography</dt><dd><span className="ph">Placeholder: owner to confirm</span></dd></div>
            <div><dt className="mono">Location</dt><dd><span className="ph">Placeholder: owner to confirm</span></dd></div>
            <div><dt className="mono">Experience</dt><dd><span className="ph">Placeholder: owner to confirm</span></dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="sec s-signal" aria-labelledby="contact-h">
      <div className="wrap contact">
        <p className="eyebrow">Contact / End credits</p>
        <h2 id="contact-h" className="disp contact__h">Let's make the <span className="ser">next</span> reel</h2>
        <ul className="contact__list">
          <li><a href={`mailto:${CONTACT.email}`} className="contact__big">{CONTACT.email}</a></li>
          <li><a href={`tel:${CONTACT.phone}`} className="contact__big">{CONTACT.phoneLabel}</a></li>
        </ul>
        <a href={CONTACT.cv} target="_blank" rel="noopener" className="btn">Download CV (PDF)<span className="visually-hidden"> opens in a new tab</span></a>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <PageTransition>
      <div className="page home">
        <Intro.Provider>
          <Intro.Backdrop />
          <Intro.Stage>
            <Intro.PlayButton />
            <Intro.Hint />
            <Intro.Controls />
          </Intro.Stage>
        </Intro.Provider>
        <LiveReveal />
        <SelectedWorks />
        <ArchivePreview />
        <Capabilities />
        <About />
        <Contact />
      </div>
    </PageTransition>
  );
}
