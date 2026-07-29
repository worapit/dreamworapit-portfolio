'use client';

import { useState, useEffect, useLayoutEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useTheme } from '../../hooks/useTheme';
import { SunIcon, MoonIcon, Bars3Icon } from '@heroicons/react/24/outline';

const NAV_LINKS = [
  { label: 'Work',   href: '/work'   },
  { label: 'About',  href: '/about'  },
];

// Resume opens the PDF directly in a new tab — plain <a>, not <Link>,
// so Next never tries to route it internally. Kept out of NAV_LINKS
// since it doesn't participate in isActive()/aria-current the way a
// real route does.
const RESUME_PDF_HREF = '/worapit-resume.pdf';

// Inner row — layout (flex, space-between, full width) comes from
// .nav-inner (globals.css); this only adds what that class doesn't
// cover. Never carries a background, border, or shadow of its own —
// only the pill does (PILL_GLASS).
const ROW_BASE = 'nav-inner relative z-10 h-16';

// The action pill — theme toggle / Work / About / Get in Touch. Hugs
// its own content tightly (uniform 8px padding, not a wide asymmetric
// one) and is the ONLY element that ever gets a visible surface — on
// desktop only once scrolled, on mobile/tablet from the start (see
// showGlass below). A flat gap-6 (24px) between the pill's three direct
// children (toggle / links list / CTA+hamburger group) — no divider,
// whitespace alone marks the groups apart. Within the links list itself
// (Work/About/Resume) that's still its own steady gap-8 (32px); within
// the CTA+hamburger group, gap-3 (12px) — each nesting level keeps its
// own, tighter-toward-the-center rhythm.
const PILL_BASE =
  'flex w-fit items-center gap-6 rounded-full border p-2 ' +
  'transition-[background-color,border-color,box-shadow,opacity,transform] duration-300 ease-std';
const PILL_AT_REST = 'bg-transparent border-transparent [box-shadow:none]';
// Same surface shown once scrolled (desktop) or always (mobile/tablet,
// where there's no "top of page" transparent moment worth having —
// the pill should just read as a real nav bar from the start).
const PILL_GLASS =
  'border-[var(--glass-border)] bg-[var(--glass-bg)] ' +
  '[box-shadow:var(--glass-highlight),var(--glass-shadow)] ' +
  '[backdrop-filter:var(--glass-blur)] [-webkit-backdrop-filter:var(--glass-blur)]';

// Shared by the theme toggle and hamburger — same circular icon-button
// shape/border/text-color/transition; each adds only its own one-off
// (visibility breakpoint). Hover is a subtle glass highlight (background
// + soft inner highlight + border/icon shift) — no glow, just enough
// lift to read as a real button.
const ICON_BTN_BASE =
  'flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[var(--bd-2)] ' +
  'text-tx2 transition-[background-color,border-color,color,box-shadow] duration-[180ms] ' +
  'hover:border-[var(--glass-border)] hover:text-tx1 hover:bg-[var(--glass-bg)] ' +
  'hover:[box-shadow:var(--glass-highlight)] hover:[backdrop-filter:var(--glass-blur)] ' +
  'hover:[-webkit-backdrop-filter:var(--glass-blur)]';

export default function Nav() {
  const { toggle, isDark } = useTheme();
  const pathname           = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [open, setOpen]    = useState(false);
  const [inHero, setInHero] = useState(false);

  // Active link: exact match or prefix match (e.g. /work/[slug] → Work active)
  const isActive = (href) =>
    pathname === href || pathname.startsWith(href + '/');

  // A route change should land at the very top of the new page
  // instantly, not visibly scroll up from wherever the previous page
  // had been scrolled to. `html` has scroll-behavior:smooth globally
  // (used for real same-page anchor jumps elsewhere), and Next's own
  // post-navigation scroll reset inherits that CSS property unless
  // told otherwise — an explicit `behavior:'instant'` here overrides
  // it for just this jump, same override mechanism scrollToCenter
  // (scroll.js) already relies on. useLayoutEffect, not useEffect, so
  // this runs before the browser paints the new route at all.
  // Skipped when the URL carries a hash (e.g. not-found's "View Work"
  // → /#work) — that navigation is deliberately going to a specific
  // in-page anchor, not the top.
  useLayoutEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  // Scroll state (rAF throttled)
  useEffect(() => {
    let raf = null;
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 12);
        raf = null;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hide the action pill (links + CTA) for as long as any part of a
  // page's hero is on screen — case-study heroes (CaseStudyHero, used
  // by every /work/[slug] page) mark themselves with [data-nav-gate];
  // pages without one never set inHero, so the pill behaves exactly as
  // before there.
  useEffect(() => {
    const gate = document.querySelector('[data-nav-gate]');
    if (!gate || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInHero(entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(gate);
    return () => { observer.disconnect(); setInHero(false); };
  }, [pathname]);

  // Desktop vs mobile/tablet — the pill's glass surface is always on
  // below this breakpoint (no transparent "top of page" state there),
  // and only scroll-gated at/above it. Matches the `md:` breakpoint
  // used everywhere else for the same nav-links/hamburger split.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const showGlass = scrolled || !isDesktop;

  // Body scroll lock when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && open) setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const onOutside = (e) => {
      if (!e.target.closest('.nav') && !e.target.closest('.mobile-nav'))
        setOpen(false);
    };
    document.addEventListener('click', onOutside);
    return () => document.removeEventListener('click', onOutside);
  }, [open]);

  return (
    <header role="banner">
      <nav
        // Full viewport width at every breakpoint — not .wrap, no
        // max-width cap, no centering. .nav-shell (globals.css) is the
        // navbar's own chrome-level layout system: its padding-inline
        // (--chrome-gutter*) is the only thing controlling how close the
        // logo/pill sit to the screen edges, shared with .proj-progress
        // and .all-projects-btn so all three align to one gutter. Hero/
        // Projects/Work/Contact/Footer all stay on .wrap, untouched.
        className="nav nav-shell fixed left-0 right-0 top-[var(--nav-offset)] z-[100]"
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Alignment row — logo sits at its left edge, the pill at its
            right edge; the row itself is always transparent, at rest
            and on scroll alike. */}
        <div className={ROW_BASE}>

          {/* Logo — always left, links to Home. Never wrapped in the
              scrolled pill surface — stays clean and separate at every
              scroll position. p-2 matches the pill's own p-2 (PILL_BASE)
              so the logo gets the same internal breathing room from the
              row's edge that the action group's icons get — without it,
              the logo sits flush against the row boundary while the
              pill's content sits 8px further in, reading as "clipped"
              by comparison even though both start from the same
              padded row. */}
          <Link
            href="/"
            aria-label="w0rapit — Home"
            className="relative z-10 inline-flex items-center p-2 no-underline
                       transition-transform duration-[240ms] ease-std
                       motion-safe:hover:-translate-y-px
                       motion-safe:active:translate-y-0 motion-safe:active:scale-[0.97] motion-safe:active:duration-[80ms]"
          >
            {/* Mask-based render (not <img>) so the mark picks up the
                theme's actual ink color via currentColor/background,
                instead of a blunt invert() filter — same approach the
                rest of the site uses for every other icon. */}
            <span
              aria-hidden="true"
              className="block w-10 aspect-[49/30] bg-tx1"
              style={{
                WebkitMaskImage: 'url(/w0-logo.svg)',
                maskImage: 'url(/w0-logo.svg)',
                WebkitMaskSize: 'contain',
                maskSize: 'contain',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
              }}
            />
          </Link>

          {/* The pill — hugs its own content, sits at the right edge of
              the row. Background/border/blur/shadow only appear here,
              and only once scrolled. */}
          <div
            className={`${PILL_BASE} ${showGlass ? PILL_GLASS : PILL_AT_REST} ` +
              `${inHero ? 'opacity-0 -translate-y-2 pointer-events-none' : 'opacity-100 translate-y-0'} !p-2 `}
            aria-hidden={inHero}
            inert={inHero}
          >
            {/* Theme toggle — first item in the pill, to the left of
                "Work". Not inside the <ul> (it's not a nav link) and
                deliberately not `hidden md:flex` like the links are,
                so it stays visible at every breakpoint same as before. */}
            <button
              onClick={toggle}
              type="button"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={isDark}
              className={ICON_BTN_BASE}
            >
              <SunIcon  className="block dark:hidden h-[14px] w-[14px]" aria-hidden="true" />
              <MoonIcon className="hidden dark:block h-[14px] w-[14px]" aria-hidden="true" />
            </button>

            {/* Nav links group — its own 8px padding for hover/focus
                breathing room; separation from the toggle and the
                CTA+hamburger group either side comes from the pill's
                own gap-6. Work↔About↔Resume itself stays a steady 32px
                via this gap-8. */}
            <ul className="hidden md:flex items-center gap-8 list-none !p-2 " role="list">
              {NAV_LINKS.map(({ label, href }) => {
                const active = isActive(href);
                return (
                  <li key={label} className="flex">
                    <Link
                      href={href}
                      aria-current={active ? 'page' : undefined}
                      className={`relative text-sm font-medium no-underline transition-colors duration-150
                        after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-accent after:content-['']
                        after:transition-[width] after:duration-[220ms] after:ease-expo
                        ${active
                          ? 'text-accent-text after:w-full'
                          : 'text-tx2 hover:text-tx1 after:w-0 hover:after:w-full'}`}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
              <li className="flex">
                <a
                  href={RESUME_PDF_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex items-center gap-[3px] text-sm font-medium no-underline
                    text-tx2 transition-colors duration-150 hover:text-tx1
                    after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-accent after:content-['']
                    after:transition-[width] after:duration-[220ms] after:ease-expo after:w-0 hover:after:w-full"
                >
                  Resume
                  <span aria-hidden="true" className="text-[1.05em] leading-none opacity-55">↗</span>
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-3">
              {/* Desktop CTA — primary action. Hash link to the Home
                  page's contact section: same-page smooth-scroll on
                  Home (global `scroll-behavior:smooth`), or navigate
                  to "/" and land on #contact from any other page.
                  Hidden below `sm` (640px): at that width the pill is
                  already carrying the toggle + links + CTA + hamburger
                  in one row with no wrap, and this exact CTA is one
                  tap away in the mobile panel below — showing it
                  twice in <640px of width was the crowding risk, not
                  a need users actually have. */}
              {/* !hidden / md:!inline-flex: .btn sets its own `display`
                  (globals.css, loaded after Tailwind's utility layer), so
                  at equal specificity it silently wins the cascade over
                  plain `hidden`/`md:inline-flex` — same fix already used
                  elsewhere in this pill for the same class of collision
                  (see !p-2 / !mr-3 above). Without the `!`, this CTA
                  rendered on mobile despite `hidden`. */}
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-contact-modal'))}
                className="!hidden md:!inline-flex btn btn--pr btn--sm h-10 px-[18px]"
              >
                Get in Touch
              </button>

              {/* Hamburger */}
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={open}
                aria-controls="mobile-nav"
                className={`${ICON_BTN_BASE} md:hidden`}
              >
                <Bars3Icon width={16} height={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile nav panel */}
      <div
        id="mobile-nav"
        role="dialog"
        aria-label="Mobile navigation"
        aria-modal="true"
        aria-hidden={!open}
        className={`mobile-nav block md:hidden fixed left-0 right-0 top-[var(--nav-total-h)] z-[99]
                    border-b border-[var(--bd-1)] bg-[var(--glass)] p-3 backdrop-blur-[22px]
                    transition-transform duration-300 ease-expo
                    ${open ? 'translate-y-0' : '-translate-y-[calc(100%+var(--nav-total-h)+8px)]'}`}
      >
        <ul className="flex flex-col gap-[2px] list-none" role="list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <Link
                href={href}
                aria-current={isActive(href) ? 'page' : undefined}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-[0.9375rem] font-medium text-tx2 no-underline
                           transition-colors duration-[140ms] hover:text-tx1 hover:bg-surface-2"
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={RESUME_PDF_HREF}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center gap-1 rounded-2xl px-4 py-3 text-[0.9375rem] font-medium text-tx2 no-underline
                         transition-colors duration-[140ms] hover:text-tx1 hover:bg-surface-2"
            >
              Resume
              <span aria-hidden="true" className="text-[1.1em] leading-none opacity-55">↗</span>
            </a>
          </li>
        </ul>
        <div className="mt-3 border-t border-[var(--bd-1)] pt-3">
          <button
            type="button"
            className="btn btn--pr btn--w"
            onClick={() => {
              setOpen(false);
              window.dispatchEvent(new CustomEvent('open-contact-modal'));
            }}
          >
            Get in Touch
          </button>
        </div>
      </div>
    </header>
  );
}
