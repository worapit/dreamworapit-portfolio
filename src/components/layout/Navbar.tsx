'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpRight, List, Moon, Sun, X } from '@phosphor-icons/react';
import GlassSurface from '@/components/ui/GlassSurface';
import IconButton from '@/components/ui/IconButton';
import NavLink from '@/components/layout/NavLink';
import Logo from '@/components/layout/Logo';
import Button from '@/components/ui/Button';
import { useTheme } from '@/hooks/useTheme';
import { openContactModal } from '@/components/layout/ContactModalHost';

const LINKS = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
] as const;


export default function Navbar() {
  const pathname = usePathname();
  const { isDark, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  /* The pill only wears its glass once you have left the hero. Over
     the hero it is just the controls on the water, which is what the
     water is there for. Pages with no hero get it almost at once,
     since their content starts right under the bar. */
  const [solid, setSolid] = useState(false);
  /* The logo sits bare, outside the pill, so on a page whose first
     band is navy it would be navy on navy. True while the bar is
     still over that band. */
  const [onDark, setOnDark] = useState(false);
  useEffect(() => {
    let queued = false;
    const measure = () => {
      queued = false;
      // A case study's opening band is a hero too — one full screen
      // of picture — so the pill stays bare across it and takes its
      // glass at the same moment it would on Home. Pages with
      // neither have content right under the bar, so 8px of scroll
      // is enough.
      const dark = document.querySelector('.case-band--dark:first-child');
      const hero = document.querySelector('.hero') ?? dark;
      const threshold = hero ? hero.getBoundingClientRect().height - 96 : 8;
      const past = window.scrollY > threshold;

      setSolid(past);
      // Same measurement, so the bare pill and its light text always
      // turn over together — a glass pill never carries white text.
      setOnDark(!!dark && !past);
    };
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  // Exact match only. A case study is its own page, not /work, so
  // the Work link carries no underline once you are inside one.
  const isActive = (href: string) => pathname === href;

  const close = () => setOpen(false);

  /* The sheet covers the screen now, so it locks the page behind it
     and answers Escape — the same two things the contact dialog does. */
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);



  return (
    <header className={`nav${onDark ? ' nav--on-dark' : ''}`}>
      <div className="nav__inner">
        <Link href="/" className="nav__logo" aria-label="w0rapit — home">
          <Logo />
        </Link>

        <GlassSurface
          variant="navbar"
          as="nav"
          className={`nav__pill ${solid ? '' : 'nav__pill--ghost'}`.trim()}
          aria-label="Main"
        >
          <IconButton
            label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            size="sm"
            onClick={toggle}
            pressed={isDark}
          >
            {isDark ? <Moon size={20} /> : <Sun size={20} />}
          </IconButton>

          <div className="nav__links">
            {LINKS.map(({ label, href }) => (
              <NavLink key={href} href={href} active={isActive(href)}>
                {label}
              </NavLink>
            ))}
            {/* A link like the two above it, not the outline button
                the contact card uses. It still opens in a new tab, so
                it says so where only a screen reader hears. */}
            <NavLink href="/resume-print" external>
              Resume
              {/* 1em, so it tracks the label: 14 in the pill, 24 in
                  the full-screen sheet, with no second number. */}
              <ArrowUpRight size="1em" aria-hidden />
              <span className="sr-only"> (opens in a new tab)</span>
            </NavLink>
            <Button variant="strong" size="md" onClick={openContactModal}>
              Get in Touch
            </Button>
          </div>

          <IconButton
            label={open ? 'Close menu' : 'Open menu'}
            size="sm"
            className="nav__menu-btn"
            onClick={() => setOpen((v) => !v)}
            expanded={open}
            controls="nav-menu"
          >
            {open ? <X size={20} /> : <List size={20} />}
          </IconButton>
        </GlassSurface>
      </div>

      {open && (
        <div id="nav-menu" className="nav__sheet">
          {LINKS.map(({ label, href }) => (
            <NavLink key={href} href={href} active={isActive(href)} onClick={close}>
              {label}
            </NavLink>
          ))}
          <NavLink href="/resume-print" external onClick={close}>
            Resume
            <ArrowUpRight size="1em" aria-hidden />
            <span className="sr-only"> (opens in a new tab)</span>
          </NavLink>
          <Button
            variant="strong"
            size="md"
            onClick={() => {
              close();
              openContactModal();
            }}
          >
            Get in Touch
          </Button>
        </div>
      )}
    </header>
  );
}
