'use client';

import { useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Headless scroll reveals for MyStock's case-study content — same
 * "query the DOM, no visual output of its own" pattern as
 * AboutPageMotion/WorkPageMotion. Two reveal kinds, each firing once:
 *
 *  - Text (.mystock-desc, each .case-study__section-body): the shared
 *    fadeUp() helper (scroll.js) — opacity 0→1, y 24→0, power3.out.
 *  - Mock images (.media-placeholder inside .case-study__mock/-grid):
 *    opacity 0→1, y 32→0, plus a clip-path "uncover" wipe — no scale,
 *    per spec. Paired mocks in a grid stagger slightly.
 *
 * No CSS pre-hides any of this (unlike Hero's [data-gsap] pattern) —
 * everything here is JS-set-then-JS-revealed, so if this effect never
 * runs (prefers-reduced-motion, or JS disabled) the content is simply
 * visible already, nothing to special-case for reduced motion.
 */
export default function MyStockPageMotion() {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return undefined;
    let cancelled = false;
    const cleanups = [];

    (async () => {
      const { fadeUp, getGSAP } = await import('../../styles/motion/scroll');
      const { gsap, ScrollTrigger } = await getGSAP();
      if (cancelled) return;

      function revealText(el) {
        if (!el) return;
        fadeUp(el, { y: 24, duration: 0.7, ease: 'power3.out' }).then((fn) => {
          if (cancelled) fn();
          else cleanups.push(fn);
        });
      }

      function revealMock(el, delay = 0) {
        if (!el) return;
        gsap.set(el, { opacity: 0, y: 32, clipPath: 'inset(8% 0% 0% 0%)' });
        const trigger = ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          once: true,
          onEnter() {
            gsap.to(el, {
              opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.9, ease: 'power3.out', delay,
            });
          },
        });
        cleanups.push(() => { trigger.kill(); gsap.set(el, { clearProps: 'all' }); });
      }

      revealText(document.querySelector('.mystock-desc'));
      document.querySelectorAll('.case-study__section-body').forEach(revealText);

      document.querySelectorAll('.case-study__mock .media-placeholder').forEach((el) => revealMock(el));
      document.querySelectorAll('.case-study__mock-grid').forEach((grid) => {
        Array.from(grid.querySelectorAll('.media-placeholder')).forEach((el, i) => revealMock(el, i * 0.1));
      });
    })();

    return () => { cancelled = true; cleanups.forEach((fn) => fn()); };
  }, [prefersReduced]);

  return null;
}
