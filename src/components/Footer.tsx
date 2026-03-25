import { Link } from 'react-router-dom';
import { Camera, Send, Play } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      className="page-margin"
      style={{
        backgroundColor: 'var(--color-primary)',
        color: 'var(--color-on-primary)',
        paddingTop: 'var(--spacing-20)',
        paddingBottom: 'var(--spacing-16)',
      }}
    >
      {/* Top row */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-16 md:gap-0">
        {/* Brand Statement */}
        <div className="md:max-w-xs">
          <h2
            className="font-display text-5xl md:text-6xl leading-none mb-6"
            style={{ fontFamily: 'var(--font-display)', letterSpacing: 'var(--tracking-display)', color: 'white' }}
          >
            URBAN<br />MUSE
          </h2>
          <p
            className="text-sm opacity-50 leading-relaxed"
            style={{ letterSpacing: 'var(--tracking-body)' }}
          >
            The Digital Atelier. Not a store — a gallery. Curating the avant-garde since the present.
          </p>
        </div>

        {/* Nav Columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-10 md:gap-20">
          <div>
            <p className="label-text opacity-40 mb-5">Navigate</p>
            <ul className="list-none space-y-3">
              {[
                { to: '/', label: 'The Runway' },
                { to: '/collections', label: 'Collections' },
                { to: '/atelier', label: 'Atelier' },
                { to: '/concierge', label: 'Concierge' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm opacity-60 hover:opacity-100 no-underline transition-opacity"
                    style={{ letterSpacing: 'var(--tracking-body)' }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-text opacity-40 mb-5">Services</p>
            <ul className="list-none space-y-3">
              {['Private Styling', 'Bespoke Orders', 'Press Enquiries', 'Wholesale'].map((item) => (
                <li key={item}>
                  <span
                    className="text-sm opacity-60"
                    style={{ letterSpacing: 'var(--tracking-body)' }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-text opacity-40 mb-5">Contact</p>
            <ul className="list-none space-y-3">
              <li
                className="text-sm opacity-60"
                style={{ letterSpacing: 'var(--tracking-body)' }}
              >
                atelier@urbanmuse.com
              </li>
              <li
                className="text-sm opacity-60"
                style={{ letterSpacing: 'var(--tracking-body)' }}
              >
                +44 20 7946 0958
              </li>
              <li
                className="text-sm opacity-60 mt-6"
                style={{ letterSpacing: 'var(--tracking-body)' }}
              >
                12 Mayfair Quarter<br />London, W1K
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Divider via tone */}
      <div
        className="my-16"
        style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.08)' }}
      />

      {/* Bottom row */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <p
          className="text-xs opacity-30"
          style={{ letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase' }}
        >
          © {new Date().getFullYear()} Urban Muse Ltd. All Rights Reserved.
        </p>
        <div className="flex items-center gap-6">
          {[
            { Icon: Camera, label: 'Instagram' },
            { Icon: Send, label: 'X / Twitter' },
            { Icon: Play, label: 'Youtube' },
          ].map(({ Icon, label }) => (
            <a
              key={label}
              href="#"
              aria-label={label}
              className="opacity-40 hover:opacity-100 transition-opacity"
              style={{ color: 'white' }}
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
        <div className="flex items-center gap-6">
          {['Privacy Policy', 'Terms of Service', 'Accessibility'].map((item) => (
            <span
              key={item}
              className="text-xs opacity-30"
              style={{ letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase' }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
