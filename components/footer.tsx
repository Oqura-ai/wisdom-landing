import { FOOTER_LINKS, GITHUB_ICON, LINKS } from '@/lib/content';
import { FooterBot } from './footer-bot';

const external = (href: string) => href.startsWith('http');

const SOCIAL: [label: string, href: string, path: string][] = [
  [
    'GitHub',
    LINKS.github,
    GITHUB_ICON,
  ],
  [
    'npm',
    LINKS.npm,
    'M1.76 0C.79 0 0 .79 0 1.76v20.48C0 23.21.79 24 1.76 24h20.48c.97 0 1.76-.79 1.76-1.76V1.76C24 .79 23.21 0 22.24 0ZM5.13 5.32l13.84.02-.01 13.84h-3.46l.01-10.39h-3.46l-.01 10.38H5.11Z',
  ],
  [
    'LinkedIn',
    LINKS.linkedin,
    'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.3-.02-2.95-1.8-2.95-1.8 0-2.07 1.4-2.07 2.86V21H9z',
  ],
  [
    'YouTube',
    LINKS.youtube,
    'M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6Z',
  ],
];

/** Links, then the wordmark with the bot as its "o", fading out at the bottom, then social icons. */
export function Footer() {
  return (
    <footer>
      <div className="wrap fcols">
        {FOOTER_LINKS.map(([heading, links]) => (
          <div key={heading}>
            <h4>{heading}</h4>
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                {...(external(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {label}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="mark" role="img" aria-label="wisdom">
        <span aria-hidden="true">wisd</span>
        <FooterBot />
        <span aria-hidden="true">m</span>
      </div>
      <div className="social">
        {SOCIAL.map(([label, href, d]) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            {...(external(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={d} />
            </svg>
          </a>
        ))}
      </div>
      <p className="fcopy">© 2026 Oqura</p>
    </footer>
  );
}
