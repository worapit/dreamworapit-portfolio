'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowUpRight, List, Moon, Sun, X } from '@phosphor-icons/react';
import GlassSurface from '@/components/ui/GlassSurface';
import { useTheme } from '@/hooks/useTheme';

const LINKS = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
] as const;

/** Supplied as a static file, so it is a plain <a>, not a Link. */
const RESUME_HREF = '/resume.pdf';

export default function Navbar() {
  const pathname = usePathname();
  const { isDark, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="nav">
      <div className="nav__inner">
        <Link href="/" className="nav__logo" aria-label="w0rapit — home">
          w0
        </Link>

        <GlassSurface variant="navbar" as="nav" className="nav__pill" aria-label="Main">
          <button
            type="button"
            className="icon-btn"
            onClick={toggle}
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {isDark ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <div className="nav__links">
            {LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="nav__link t-label-nav"
                aria-current={isActive(href) ? 'page' : undefined}
              >
                {label}
              </Link>
            ))}

            <a
              href={RESUME_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="nav__link nav__link--external t-label-nav"
            >
              Resume
              <ArrowUpRight size={16} aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>

            <Link href="/#contact" className="btn btn--strong btn--md">
              Get in Touch
            </Link>
          </div>

          <button
            type="button"
            className="icon-btn nav__menu-btn"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={20} /> : <List size={20} />}
          </button>
        </GlassSurface>
      </div>

      {open && (
        <div id="nav-menu" className="nav__sheet">
          {LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="nav__link t-label-nav"
              aria-current={isActive(href) ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <a
            href={RESUME_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="nav__link nav__link--external t-label-nav"
            onClick={() => setOpen(false)}
          >
            Resume
            <ArrowUpRight size={16} aria-hidden />
          </a>
          <Link
            href="/#contact"
            className="btn btn--strong btn--md"
            onClick={() => setOpen(false)}
          >
            Get in Touch
          </Link>
        </div>
      )}
    </header>
  );
}
