'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { getOtherProjects } from '../../lib/projects';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { BREAKPOINT_MD } from '../../lib/breakpoints';
import WorkCard from './WorkCard';

// How much of the next card stays visible as a browsing cue when a
// Prev/Next click pages the track — not a fixed card count, since
// card width itself is Work-page's own (see globals.css), so however
// many cards fit at a given size is however many page.
function getVisiblePeek(width) {
  if (width >= 1024) return 110; // desktop: 80-140px range
  if (width >= BREAKPOINT_MD) return 64; // tablet: 48-80px range
  return 32; // mobile: 24-40px range
}

/**
 * "Explore more of my work" — an Apple-style card rail dropped into
 * every project-detail page right before the Contact CTA. Single prop
 * (currentProjectSlug) — pulls straight from the shared PROJECTS
 * dataset (getOtherProjects), no per-page card list to keep in sync.
 *
 * Cards are plain <WorkCard>, completely unmodified — same JSX, same
 * CSS, same aspect-ratio/radius/typography/hover behavior as the Work
 * page grid. This file only builds the horizontal rail around it;
 * `.more-projects__card`'s width formula (globals.css) deliberately
 * mirrors `.work-grid`'s own column math so cards render at the exact
 * same pixel size here as they do on /work, at any viewport width.
 *
 * `.more-projects__track` IS the native scroll container at every
 * breakpoint (overflow-x:auto, real scrollLeft) — trackpad, touch, and
 * shift+wheel all just work, nothing here disables or intercepts
 * native scrolling. Prev/Next animate that same real scrollLeft via
 * GSAP's ScrollToPlugin (not a fake transform-only carousel, and not
 * raw `gsap.to(el, { scrollLeft })`, which doesn't reliably drive a
 * live scroll position) — a running tween is always killed before a
 * new one starts. Post-gesture settling is left entirely to CSS
 * scroll-snap (proximity, card-granularity), not a JS timer — see the
 * comment above handleTrackScroll for why.
 */
export default function MoreProjects({ currentProjectSlug }) {
  const projects = getOtherProjects(currentProjectSlug);
  const prefersReduced = useReducedMotion();

  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const tweenRef = useRef(null);
  const animatingRef = useRef(false);

  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(projects.length < 2);

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
  }, []);

  const pageStep = useCallback(() => {
    const el = trackRef.current;
    if (!el) return 0;
    return Math.max(0, el.clientWidth - getVisiblePeek(window.innerWidth));
  }, []);

  // ── The one place scrollLeft actually gets animated. Kills whatever
  // tween/settle-timer is in flight first — "exactly one system ever
  // owns scrollLeft at a time" — then either jumps instantly (reduced
  // motion) or hands off to ScrollToPlugin. ──
  const goTo = useCallback((target) => {
    const el = trackRef.current;
    if (!el) return;
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    const clamped = Math.max(0, Math.min(max, target));

    tweenRef.current?.kill();

    if (prefersReduced) {
      el.scrollLeft = clamped;
      updateEdges();
      return;
    }

    animatingRef.current = true;
    import('../../styles/motion/scroll')
      .then(async ({ getPagerGSAP }) => {
        const { gsap } = await getPagerGSAP();
        tweenRef.current = gsap.to(el, {
          scrollTo: { x: clamped, autoKill: false },
          duration: 0.7,
          ease: 'power3.inOut',
          overwrite: 'auto',
          onUpdate: updateEdges,
          onComplete() { animatingRef.current = false; updateEdges(); },
          onInterrupt() { animatingRef.current = false; },
        });
      })
      .catch(() => { animatingRef.current = false; });
  }, [prefersReduced, updateEdges]);

  // A raw "one page back" target that still lands short of the
  // *second* card's own snap point means we're heading back into the
  // first page — land exactly at 0 there instead of the raw pixel
  // value. The spacer (scroll-snap-align:start, coordinate 0 — the
  // true rest position aligned under the "Explore more of my work"
  // heading) and the first card (also scroll-snap-align:start, one
  // `gap` further along) sit unusually close together compared to the
  // normal card-to-card spacing, so CSS scroll-snap's proximity
  // correction can resolve an in-between value to the first card's
  // point instead of the spacer's, leaving the rail a few pixels short
  // of the heading above. Handing GSAP the exact coordinate (0) removes
  // the ambiguity entirely.
  const handlePrev = useCallback(() => {
    if (animatingRef.current) return;
    const el = trackRef.current;
    if (!el) return;
    const target = el.scrollLeft - pageStep();
    const cards = el.querySelectorAll('.more-projects__card');
    const secondCardOffset = cards[1]
      ? cards[1].getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft
      : Infinity;
    goTo(target < secondCardOffset ? 0 : target);
  }, [goTo, pageStep]);

  const handleNext = useCallback(() => {
    if (animatingRef.current) return;
    const el = trackRef.current;
    if (!el) return;
    goTo(el.scrollLeft + pageStep());
  }, [goTo, pageStep]);

  // Post-gesture settling is CSS's job here, not JS: .more-projects__
  // card and the lead spacer already carry scroll-snap-align:start
  // under scroll-snap-type:x proximity (globals.css) — gentle,
  // card-granularity, never fights an in-progress gesture. An earlier
  // pass tried a JS timer that rounded to the nearest *page* instead;
  // since a page is ~3-4x a card's width, any native scroll shorter
  // than half a page snapped straight back to the start — exactly the
  // "stuck at the initial position" symptom, confirmed by testing.
  // Rounding to the finer, native card-level snap doesn't have that
  // problem, so plain updateEdges() on scroll is all this needs.
  const handleTrackScroll = updateEdges;

  // Card width is pure CSS (mirrors .work-grid's own breakpoints), so
  // a resize can change scrollWidth/clientWidth without any element
  // actually resizing in a way ResizeObserver would catch on its own
  // parent — a plain resize listener keeps atStart/atEnd honest.
  useEffect(() => {
    updateEdges();
    window.addEventListener('resize', updateEdges);
    return () => window.removeEventListener('resize', updateEdges);
  }, [updateEdges]);

  useEffect(() => () => tweenRef.current?.kill(), []);

  // ── Entrance reveal — eyebrow, heading, visible cards left to
  // right, then the controls. Targets each card individually
  // (opacity/y only, never size), never the track's own scroll
  // position — entrance and navigation never touch the same
  // property. ──
  useEffect(() => {
    if (prefersReduced) return undefined;
    const section = sectionRef.current;
    if (!section) return undefined;

    let cancelled = false;
    let cleanup = () => {};

    import('../../styles/motion/scroll').then(({ fadeUp }) => {
      if (cancelled) return;
      const targets = [
        section.querySelector('.more-projects__eyebrow'),
        section.querySelector('.more-projects__title'),
        ...section.querySelectorAll('.more-projects__card'),
        section.querySelector('.more-projects__controls'),
      ].filter(Boolean);
      fadeUp(targets, { y: 24, duration: 0.8, stagger: 0.08, ease: 'power3.out' }).then((fn) => {
        if (cancelled) fn(); else cleanup = fn;
      });
    });

    return () => { cancelled = true; cleanup(); };
  }, [prefersReduced]);

  if (!projects.length) return null;

  return (
    <section className="more-projects" ref={sectionRef} aria-labelledby="more-projects-title">
      <div className="wrap">
        <header className="more-projects__head">
          <p className="eyebrow more-projects__eyebrow" aria-hidden="true">More Projects</p>
          <h2 className="more-projects__title" id="more-projects-title">Explore more of my work.</h2>
        </header>
      </div>

      {/* Full-bleed viewport — breaks out of .wrap so the track can
          reach the right edge of the screen; .more-projects__track
          itself is the real overflow-x:auto scroller. The lead/end
          spacers (not padding) hold the first card at the same inset
          the heading uses — padding-inline-start on a scroll container
          isn't reliably included at scrollLeft:0 across browsers (it
          gets silently skipped past), where a real flex child always
          is. */}
      <div className="more-projects__viewport">
        <div className="more-projects__track" ref={trackRef} onScroll={handleTrackScroll}>
          <div className="more-projects__spacer more-projects__spacer--start" aria-hidden="true" />
          {projects.map((project) => (
            <div className="more-projects__card" key={project.slug}>
              <WorkCard {...project} />
            </div>
          ))}
          <div className="more-projects__spacer more-projects__spacer--end" aria-hidden="true" />
        </div>
      </div>

      <div className="wrap">
        <div className="more-projects__controls">
          <button
            type="button"
            className="more-projects__btn"
            onClick={handlePrev}
            disabled={atStart}
            aria-label="Previous project"
          >
            <ChevronLeftIcon width={20} height={20} />
          </button>
          <button
            type="button"
            className="more-projects__btn"
            onClick={handleNext}
            disabled={atEnd}
            aria-label="Next project"
          >
            <ChevronRightIcon width={20} height={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
