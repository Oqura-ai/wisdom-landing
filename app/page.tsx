import { Board } from '@/components/board';
import { Faq } from '@/components/faq';
import { Features } from '@/components/features';
import { Footer } from '@/components/footer';
import { HeroFilm } from '@/components/hero-film';
import { SetupPrompt } from '@/components/setup-prompt';
import { Talk } from '@/components/talk';
import { ToTop } from '@/components/to-top';
import { HEAT, HEAT_COLS, HEAT_ROWS } from '@/lib/board';
import { GITHUB_ICON, LINKS, SETUP_PROMPT } from '@/lib/content';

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
            <a
              className="gh"
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={GITHUB_ICON} />
              </svg>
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
                <a className="btn go" href="#start">
                  Get started <span aria-hidden="true">&rarr;</span>
                </a>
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
              Start setting up with your <em>favourite coding agent.</em>
            </h2>
            <SetupPrompt text={SETUP_PROMPT} />
            <p className="after">
              Want to set it up yourself?{' '}
              <a
                href={`${LINKS.docs}/getting-started/quick-start/`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read the docs
              </a>
            </p>
          </div>
        </section>

        <Faq />

        {/* always in dev, so it can be seen; in production only once there is a booking link */}
        {(LINKS.talk || process.env.NODE_ENV !== 'production') && <Talk />}
      </main>

      {/* a strip of contributions, still, fading out above and below */}
      <div
        className="heat"
        aria-hidden="true"
        style={{
          gridTemplateColumns: `repeat(${HEAT_COLS},minmax(0,1fr))`,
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
