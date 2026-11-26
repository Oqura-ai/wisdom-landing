import { Board } from '@/components/board';
import { Command } from '@/components/copy-button';
import { Features } from '@/components/features';
import { Footer } from '@/components/footer';
import { HeroFilm } from '@/components/hero-film';
import { Talk } from '@/components/talk';
import { ToTop } from '@/components/to-top';
import { HEAT, HEAT_ROWS, WEEKS } from '@/lib/board';
import { INSTALL, LINKS } from '@/lib/content';

export default function Home() {
  return (
    <>
      <Board />
      <header className="nav">
        <div className="wrap">
          <a className="logo" href="#top">
            <i aria-hidden="true">
              <b />
              <b />
              <b />
              <b />
              <b />
              <b />
            </i>
            wisdom
          </a>
          <nav aria-label="Main">
            <a href={LINKS.docs} target="_blank" rel="noopener noreferrer">
              docs
            </a>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
              github
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-in wrap">
            <div className="intro">
              <h1>
                Collaboration in the <em>agentic</em> era.
              </h1>
              <p className="lede">
                Wisdom records every agent session and ties each commit to the session that made it.
              </p>
              <div className="cta">
                <Command text={INSTALL} />
              </div>
            </div>
            <HeroFilm />
          </div>
        </section>
        <Features />

        {/* HEAD: the tip of the features' tree, and where you start */}
        <section className="start" id="start" aria-labelledby="start-title">
          <div className="wrap">
            <p className="headref">
              <i aria-hidden="true" /> HEAD -&gt; main
            </p>
            <h2 id="start-title">
              Keep the work. <em>Keep the why.</em>
            </h2>
            <p>Install it, connect a project, and use your agent as usual.</p>
            <div className="steps">
              <Command text={INSTALL} />
              <Command text="wisdom connect" />
              <span className="branch">
                with your <b>team</b>
              </span>
              <span className="t">
                <Command text="wisdom team init" />
              </span>
            </div>
            <p className="after">
              It writes <code>wisdom-team.yaml</code>. Commit and push it once, and each teammate
              runs <code>wisdom connect</code>.
            </p>
          </div>
        </section>

        {/* always in dev, so it can be seen; in production only once there is a booking link */}
        {(LINKS.talk || process.env.NODE_ENV !== 'production') && <Talk />}
      </main>

      {/* a strip of contributions, still, fading out above and below */}
      <div
        className="heat"
        aria-hidden="true"
        style={{
          gridTemplateColumns: `repeat(${WEEKS},minmax(0,1fr))`,
          gridTemplateRows: `repeat(${HEAT_ROWS},auto)`,
        }}
      >
        {HEAT.map((l, k) => (
          <i key={k} data-l={l} />
        ))}
      </div>
      <Footer />
      <ToTop />
    </>
  );
}
