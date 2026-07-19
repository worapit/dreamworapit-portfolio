'use client';

import { useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Headless motion for /about — same query-by-class pattern as
 * WorkPageMotion (Work listing) and ProjectSnap (Home): no visual
 * output of its own, reuses the shared fadeUp() helper (scroll.js) so
 * the reveal reads as the same fade+rise language used everywhere
 * else on the site.
 *
 * Testimonial cards are deliberately excluded from the generic grid
 * query below — Testimonial.jsx already runs its own fadeUp + hover
 * lift per card; querying them again here would set up two competing
 * ScrollTriggers on the same element.
 */
export default function AboutPageMotion() {
  const prefersReduced = useReducedMotion();

  // Hero's "View Details" cue — same click-to-scroll approach as Home
  // Hero's "Featured Work" link (scrollToCenter, scroll.js), just
  // wired up here instead of inline since this page is a server
  // component. Runs regardless of reduced motion (unlike the fadeUp
  // effect below) — reduced motion only changes *how* it scrolls, an
  // instant scrollIntoView instead of the smooth tween.
  useEffect(() => {
    const cta = document.querySelector('.about-hero__cta');
    if (!cta) return undefined;

    function onClick(e) {
      const target = document.getElementById('creative-playground');
      if (!target) return;
      e.preventDefault();
      if (prefersReduced) {
        target.scrollIntoView({ behavior: 'auto', block: 'center' });
        return;
      }
      import('../../styles/motion/scroll').then(({ scrollToCenter }) => scrollToCenter(target));
    }

    cta.addEventListener('click', onClick);
    return () => cta.removeEventListener('click', onClick);
  }, [prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return;
    let cancelled = false;
    const cleanups = [];
    const run = (target, opts) => {
      if (!target || (Array.isArray(target) && !target.length)) return;
      import('../../styles/motion/scroll').then(({ fadeUp }) => {
        if (cancelled) return;
        fadeUp(target, opts).then((fn) => { cancelled ? fn() : cleanups.push(fn); });
      });
    };

    run(document.querySelector('.about-hero__text'), { y: 20, duration: 0.6 });
    run(document.querySelector('.about-hero__media'), { y: 24, duration: 0.6 });

    document.querySelectorAll('.about-section').forEach((section) => {
      run(section.querySelector('.about-section__head'), { y: 20, duration: 0.55 });

      const cards = Array.from(
        section.querySelectorAll('.outside-grid__item'),
      );
      run(cards, { y: 24, duration: 0.55, stagger: 0.06 });
    });

    return () => { cancelled = true; cleanups.forEach((fn) => fn()); };
  }, [prefersReduced]);

  return null;
}
