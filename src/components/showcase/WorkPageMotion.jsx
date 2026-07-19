'use client';

import { useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Headless motion for the /work listing page — same pattern as
 * ProjectSnap.jsx (Home): queries the DOM by class, has no visual
 * output of its own. Reuses the shared fadeUp() helper (scroll.js),
 * the same fade+rise/power2.out entrance already used by ProjectCard
 * and Testimonial, so the reveal reads as one consistent motion
 * language site-wide rather than a bespoke effect for this page.
 *
 * Header fades up immediately (it's above the fold, so its
 * ScrollTrigger is already "entered" the moment it's created); each
 * section's divider and its row of cards fade up together, staggered,
 * as the section scrolls into view.
 */
export default function WorkPageMotion() {
  const prefersReduced = useReducedMotion();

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

    const header = document.querySelector('.work-pg__hd');
    run(header, { y: 20, duration: 0.6 });

    document.querySelectorAll('.work-section').forEach((section) => {
      const divider = section.querySelector('.work-divider');
      run(divider, { y: 14, duration: 0.5 });

      const cards = Array.from(section.querySelectorAll('.work-card'));
      run(cards, { y: 28, duration: 0.6, stagger: 0.08 });
    });

    return () => { cancelled = true; cleanups.forEach((fn) => fn()); };
  }, [prefersReduced]);

  return null;
}
