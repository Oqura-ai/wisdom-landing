'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { CHECKS, FEATURES, TREE } from '@/lib/content';
import { CLIP_ASPECT, startClips } from '@/lib/feature-clips';
import { motionAllowed, scrollBehavior, STACKED } from '@/lib/motion';

const N = FEATURES.length;
/** A feature without a clip stays this long before the walk moves on. */
const DWELL = 5000;
/** How long the page holds still once the section lines up under the nav. */
const HOLD = 900;
/** Within this share of the viewport of lining up, a scroll toward it snaps there. */
const CATCH = 0.3;
/** Only scrolls the person makes (wheel, touch, keys) in this window are caught, not scripted ones. */
const INTENT = 300;
const CLIPPED = FEATURES.flatMap((f, i) => (f.clip ? [i] : []));
const SCROLL_KEYS = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End']);

const subscribeStacked = (cb: () => void) => {
  const m = matchMedia(STACKED);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};

/** Where the page sits when the section fills the view under the nav. */
const alignedTop = (s: HTMLElement) =>
  s.getBoundingClientRect().top +
  scrollY -
  (document.querySelector<HTMLElement>('.nav')?.offsetHeight ?? 0);

/**
 * The features: a short commit tree beside one feature at a time, a slideshow on its own clock that
 * scrolling never drives. Each feature's clip plays once, or a still one stays for DWELL, then the next
 * shows, round again after the last; a commit in the tree jumps to its feature. Scrolling into the
 * section stops it lined up under the nav for a moment, then the page scrolls on as usual.
 * Below 860px it is a plain list.
 */
export function Features() {
  const section = useRef<HTMLElement>(null);
  const figures = useRef<(HTMLElement | null)[]>([]);
  const [cur, setCur] = useState(0);
  const curRef = useRef(0);
  const inView = useRef(false);
  const stacked = useSyncExternalStore(
    subscribeStacked,
    () => matchMedia(STACKED).matches,
    () => false,
  );

  const go = useCallback((k: number) => {
    curRef.current = k;
    setCur(k);
  }, []);
  const advance = useCallback(
    (i: number) => {
      if (!motionAllowed() || matchMedia(STACKED).matches || document.hidden || !inView.current)
        return;
      if (i === curRef.current) go((i + 1) % N);
    },
    [go],
  );

  // the slideshow runs only while most of the section is on screen
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        inView.current = e.intersectionRatio >= 0.6;
      },
      { threshold: [0, 0.6, 1] },
    );
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);

  // a short stop where the section fills the view: a scroll of the person's own toward it snaps there,
  // holds for HOLD, then lets go; it catches again only after the section has been left
  useEffect(() => {
    let lastInput = -Infinity,
      holdUntil = 0,
      armed = true,
      lastY = scrollY;
    const holding = () => performance.now() < holdUntil;
    const input = () => {
      lastInput = performance.now();
    };
    const swallow = (e: Event) => {
      if (holding()) e.preventDefault();
      else input();
    };
    const key = (e: KeyboardEvent) => {
      if (!SCROLL_KEYS.has(e.key) || (e.target as Element).closest('input,textarea,select,button'))
        return;
      swallow(e);
    };
    const scroll = () => {
      const y = scrollY,
        moved = y - lastY;
      lastY = y;
      if (matchMedia(STACKED).matches || holding()) return;
      const s = section.current!;
      const top = alignedTop(s),
        off = y - top;
      if (Math.abs(off) > innerHeight * 0.6) armed = true;
      if (!armed || performance.now() - lastInput > INTENT) return;
      const toward = (off < 0 && moved > 0) || (off > 0 && moved < 0);
      if (Math.abs(off) < innerHeight * CATCH && toward) {
        armed = false;
        holdUntil = performance.now() + HOLD;
        scrollTo({ top, behavior: scrollBehavior() });
      }
    };
    addEventListener('wheel', swallow, { passive: false });
    addEventListener('touchmove', swallow, { passive: false });
    addEventListener('touchstart', input, { passive: true });
    addEventListener('keydown', key);
    addEventListener('scroll', scroll, { passive: true });
    return () => {
      removeEventListener('wheel', swallow);
      removeEventListener('touchmove', swallow);
      removeEventListener('touchstart', input);
      removeEventListener('keydown', key);
      removeEventListener('scroll', scroll);
    };
  }, []);

  // clips: each plays while its feature shows; a finished play moves the walk on
  useEffect(() => {
    const els = CLIPPED.map((i) => figures.current[i]!);
    return startClips(
      els,
      CLIPPED.map((i) => FEATURES[i].clip!),
      (k) => matchMedia(STACKED).matches || CLIPPED[k] === curRef.current,
      (k) => advance(CLIPPED[k]),
      motionAllowed(),
    );
  }, [advance]);

  // a feature without a clip stays for DWELL
  useEffect(() => {
    if (FEATURES[cur].clip) return;
    const t = setTimeout(() => advance(cur), DWELL);
    return () => clearTimeout(t);
  }, [cur, advance]);

  // HEAD in the tree leads on to "your turn"
  const toStart = () =>
    document.getElementById('start')?.scrollIntoView({ behavior: scrollBehavior() });

  let commit = -1;

  return (
    <section
      className="features"
      id="features"
      aria-label="Features"
      ref={section}
    >
      <div className="pin">
        <div className="pinin wrap">
          <div className="side">
            <ol className="tree" aria-label="Commits">
              {TREE.map((row, k) => {
                if (row.kind === 'fork')
                  return (
                    <li key={k} className="row x">
                      <span className="g">
                        <svg viewBox="0 0 44 34">
                          <path d="M12 0V34" stroke="#30363d" strokeWidth="2" fill="none" />
                          <path
                            d="M12 4C12 22 32 16 32 34"
                            stroke="#a371f7"
                            strokeWidth="2"
                            fill="none"
                          />
                        </svg>
                      </span>
                      <span />
                      <span className="msg">
                        branch <b>team-mode</b>
                      </span>
                    </li>
                  );
                if (row.kind === 'head')
                  return (
                    <li key={k} className="row h" onClick={toStart}>
                      <span className="g">
                        <i />
                      </span>
                      <span className="hash">HEAD</span>
                      <span className="msg">
                        your turn <span className="ref">(HEAD -&gt; main)</span>
                      </span>
                    </li>
                  );
                if (row.kind === 'merge')
                  return (
                    <li key={k} className="row x">
                      <span className="g">
                        <svg viewBox="0 0 44 34">
                          <path d="M12 0V34" stroke="#30363d" strokeWidth="2" fill="none" />
                          <path
                            d="M32 0C32 14 12 12 12 17"
                            stroke="#a371f7"
                            strokeWidth="2"
                            fill="none"
                          />
                          <circle
                            cx="12"
                            cy="17"
                            r="5"
                            fill="#0d1117"
                            stroke="#30363d"
                            strokeWidth="2"
                          />
                        </svg>
                      </span>
                      <span className="hash">{row.hash}</span>
                      <span className="msg">
                        Merge branch &apos;<b>team-mode</b>&apos;
                      </span>
                    </li>
                  );
                const i = ++commit;
                const state = !stacked && i === cur ? ' on' : !stacked && i < cur ? ' done' : '';
                return (
                  <li
                    key={k}
                    className={`row c${row.team ? ' t' : ''}${state}`}
                    onClick={() => go(i)}
                  >
                    <span className="g">
                      <i />
                    </span>
                    <span className="hash">{row.hash}</span>
                    <span className="msg">{row.msg}</span>
                  </li>
                );
              })}
            </ol>
            <div className="stepper">
              <button
                type="button"
                className="step"
                onClick={() => go((cur - 1 + N) % N)}
                aria-label="Previous feature"
              >
                &larr; prev
              </button>
              <span className="count" aria-live="polite">
                {cur + 1} / {N}
              </span>
              <button
                type="button"
                className="step"
                onClick={() => go((cur + 1) % N)}
                aria-label="Next feature"
              >
                next &rarr;
              </button>
            </div>
          </div>
          <div className="panel">
            {FEATURES.map((f, i) => (
              <article
                key={i}
                className={`feat${f.team ? ' t' : ''}${stacked || i === cur ? ' on' : ''}`}
              >
                <h2>
                  {f.title} <em>{f.accent}</em>
                </h2>
                {f.body && <p>{f.body}</p>}
                {f.clip && (
                  <figure
                    className="clip"
                    style={
                      {
                        aspectRatio: CLIP_ASPECT,
                        '--ar': CLIP_ASPECT.toFixed(3),
                      } as React.CSSProperties
                    }
                    ref={(el) => {
                      figures.current[i] = el;
                    }}
                  />
                )}
                {f.extra === 'checks' && (
                  <ul className="checks">
                    {CHECKS.map(([strong, rest]) => (
                      <li key={strong}>
                        <span>
                          <b>{strong}</b> {rest}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
