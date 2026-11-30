import { FAQS, LINKS } from '@/lib/content';

/** The questions a company asks before rolling Wisdom out; native <details>, so no script. */
export function Faq() {
  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <div className="wrap">
        <h2 id="faq-title">
          Asked by <em>teams.</em>
        </h2>
        <div className="faq-list">
          {FAQS.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>
                {q}
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 6l4 4 4-4" />
                </svg>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
        <p className="faq-more">
          More in the{' '}
          <a href={`${LINKS.docs}/concepts/privacy/`} target="_blank" rel="noopener noreferrer">
            privacy
          </a>{' '}
          and{' '}
          <a href={`${LINKS.docs}/guides/share-with-your-team/`} target="_blank" rel="noopener noreferrer">
            team mode
          </a>{' '}
          docs.
        </p>
      </div>
    </section>
  );
}
