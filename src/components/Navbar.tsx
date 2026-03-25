import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'The Runway' },
  { to: '/collections', label: 'Collections' },
  { to: '/atelier', label: 'Atelier' },
  { to: '/concierge', label: 'Concierge' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-nav shadow-ambient' : 'bg-transparent'
      }`}
    >
      <nav className="page-margin flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link
          to="/"
          className="font-display text-xl md:text-2xl text-[var(--color-primary)] tracking-[0.06em] select-none no-underline z-50"
          style={{ fontFamily: 'var(--font-display)', letterSpacing: 'var(--tracking-display)' }}
        >
          URBAN MUSE
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-10 list-none">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `label-text no-underline transition-colors duration-300 ${
                    isActive
                      ? 'text-[var(--color-secondary)]'
                      : 'text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)]'
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/collections" className="btn-primary text-xs">
            Shop Now
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden z-50 text-[var(--color-primary)] bg-transparent border-none cursor-pointer p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-0 glass-nav flex flex-col justify-center items-center gap-10 transition-all duration-500 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ zIndex: 40 }}
      >
        {navLinks.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `font-display text-4xl no-underline transition-colors ${
                isActive ? 'text-[var(--color-secondary)]' : 'text-[var(--color-primary)]'
              }`
            }
            style={{ fontFamily: 'var(--font-display)', letterSpacing: 'var(--tracking-display)' }}
          >
            {label}
          </NavLink>
        ))}
        <Link
          to="/collections"
          onClick={() => setOpen(false)}
          className="btn-primary mt-4"
        >
          Shop Now
        </Link>
      </div>
    </header>
  );
}
