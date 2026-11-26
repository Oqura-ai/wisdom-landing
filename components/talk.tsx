'use client';

import { useState, useSyncExternalStore } from 'react';
import { rng } from '@/lib/board';
import { FOUNDERS, LINKS } from '@/lib/content';

/** How many weeks ahead the graph shows. */
const WEEKS = 12;
const DAY_LABELS = ['Mon', '', 'Wed', '', 'Fri', '', ''];

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const nice = (d: Date) =>
  d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

// today comes from the visitor's clock; the page itself is static, so the server knows no date
const never = () => () => {};
const todayIso = () => iso(new Date());

type Day = { date: Date; key: string; open: boolean; past: boolean };

/** WEEKS x 7 days from this week's Monday, column by column; weekdays from today on are open. */
function daysFrom(today: string): Day[] {
  const [y, m, d] = today.split('-').map(Number);
  const monday = d - ((new Date(y, m - 1, d).getDay() + 6) % 7);
  return Array.from({ length: WEEKS * 7 }, (_, k) => {
    const date = new Date(y, m - 1, monday + k);
    const key = iso(date);
    const past = key < today;
    return { date, key, past, open: !past && k % 7 < 5 };
  });
}

/** Month names over the week where each month starts, GitHub style. */
function monthLabels(days: Day[]) {
  const labels: { week: number; name: string }[] = [];
  for (let w = 0; w < WEEKS; w++) {
    const mon = days[w * 7].date;
    if (w === 0 || mon.getMonth() !== days[(w - 1) * 7].date.getMonth())
      labels.push({ week: w, name: mon.toLocaleDateString('en-US', { month: 'short' }) });
  }
  // the first column's month only gets a label if the next one is far enough away to fit
  if (labels.length > 1 && labels[1].week < 3) labels.shift();
  return labels;
}

/** A GitHub-style identicon: 5x5 cells, mirrored left to right, seeded by the login (FNV-1a). */
function Identicon({ login }: { login: string }) {
  let h = 2166136261;
  for (const ch of login.toLowerCase()) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const r = rng(h);
  const cells: { x: number; y: number; l: number }[] = [];
  for (let y = 0; y < 5; y++)
    for (let x = 0; x < 3; x++) {
      if (r() < 0.5) continue;
      const l = r() < 0.6 ? 4 : 3;
      cells.push({ x, y, l });
      if (x < 2) cells.push({ x: 4 - x, y, l });
    }
  return (
    <svg className="tavatar" viewBox="0 0 7 7" aria-hidden="true">
      <rect width="7" height="7" rx="1.4" fill="var(--g0)" />
      {cells.map(({ x, y, l }) => (
        <rect
          key={`${x}${y}`}
          x={x + 1.06}
          y={y + 1.06}
          width=".88"
          height=".88"
          rx=".18"
          fill={`var(--g${l})`}
        />
      ))}
    </svg>
  );
}

/**
 * "Talk to us": the next twelve weeks as a contribution graph. Hover a weekday to read it; click it and
 * the booking page opens on that day (Cal.com and Calendly both read ?date and ?month).
 */
export function Talk() {
  const today = useSyncExternalStore(never, todayIso, () => null);
  const [hover, setHover] = useState<string | null>(null);

  const days = today ? daysFrom(today) : [];
  const shown = days.find((d) => d.key === hover);
  const on = (key: string) =>
    LINKS.talk ? `${LINKS.talk}?date=${key}&month=${key.slice(0, 7)}` : '#talk';
  const external = LINKS.talk ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <section className="talk" id="talk" aria-labelledby="talk-title">
      <div className="wrap">
        <div className="tside">
          <h2 id="talk-title">
            Questions? <em>Let&apos;s talk.</em>
          </h2>
          <p>
            Book a 30-minute call with us. We&apos;ll show you around Wisdom, help you set up team
            mode, or answer any questions.
          </p>
          <ul className="tfounders" aria-label="You'll talk to">
            {FOUNDERS.map(([name, github, role]) => (
              <li key={github}>
                <a href={`https://github.com/${github}`} target="_blank" rel="noopener noreferrer">
                  <Identicon login={github} />
                  <span>
                    <b>{name}</b>
                    <small>
                      {role} · @{github}
                    </small>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="tday" aria-live="polite">
            {shown ? (
              <>
                <b>{nice(shown.date)}</b> · 30 min call
              </>
            ) : (
              'Click a green day to see its times.'
            )}
          </p>
          <a className="btn" href={LINKS.talk || '#talk'} {...external}>
            book a call <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* the link above is the accessible way in; the graph is a shortcut for the pointer */}
        <div className="tpanel" aria-hidden="true">
          <div className="thead">
            <span>
              <b>30 min call</b> · Cal Video
            </span>
            <span>next 12 weeks</span>
          </div>
          <div className="tgraph" onMouseLeave={() => setHover(null)}>
            {days.length > 0 &&
              monthLabels(days).map(({ week, name }) => (
                <span key={week} className="tmonth" style={{ gridColumn: `${week + 2} / span 3` }}>
                  {name}
                </span>
              ))}
            {DAY_LABELS.map((label, r) => (
              <span key={r} className="tdow" style={{ gridRow: r + 2 }}>
                {label}
              </span>
            ))}
            {Array.from({ length: WEEKS * 7 }, (_, k) => {
              const d = days[k];
              const place = { gridColumn: Math.floor(k / 7) + 2, gridRow: (k % 7) + 2 };
              const today_ = d?.key === today ? '' : undefined;
              // an open day is a real link to the booking page on that day
              return d?.open ? (
                <a
                  key={k}
                  className="c"
                  style={place}
                  href={on(d.key)}
                  tabIndex={-1}
                  data-open=""
                  data-today={today_}
                  onMouseEnter={() => setHover(d.key)}
                  {...external}
                />
              ) : (
                <i key={k} className="c" style={place} data-past={d?.past ? '' : undefined} />
              );
            })}
            <span className="tkey">
              <i className="c" /> weekend <i className="c" data-open="" /> open
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
