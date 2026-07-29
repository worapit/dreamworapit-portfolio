'use client';

import { useEffect } from 'react';
import { BREAKPOINT_MD } from '../lib/breakpoints';

/**
 * Scroll-expanding hero engine used by CaseStudyHero (every
 * /work/[slug] page, MyStock included): a centered card grows toward
 * the viewport edges as the page scrolls past it, pinned only for the
 * short duration of that expansion (`end:'+=100%'`), then releases
 * back to plain native scroll into the content below. No
 * `preventDefault`, no custom wheel/touch listeners — ScrollTrigger's
 * own scrub reads scroll position, it never drives it.
 *
 * Desktop (`min-width:768px`): pinned scrub, card width 52vw→100%,
 * height→desktopHeight.
 * Mobile: a one-time "normal reveal" instead of a continuous scrub —
 * with the section barely more than one screen tall, a scrub tied to
 * ongoing scroll position finishes scrolling past it faster than it
 * can visually track, making the expansion nearly invisible before
 * it's gone (found this the hard way building this hero).
 */
export function useScrollExpandHero({
  sectionRef, cardRef, metaRef, prefersReduced,
  desktopHeight = '86vh', mobileHeight = '90svh',
}) {
  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const meta = metaRef.current;
    if (!section || !card || !meta) return undefined;

    if (prefersReduced) {
      card.style.width = '100%';
      card.style.height = desktopHeight;
      card.style.borderRadius = '16px';
      meta.style.transform = 'translateY(-28px)';
      meta.style.opacity = '0.2';
      return undefined;
    }

    let cancelled = false;
    let ctx = null;

    (async () => {
      const { getGSAP } = await import('../styles/motion/scroll');
      const { gsap, ScrollTrigger } = await getGSAP();
      if (cancelled) return;

      ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        mm.add(
          {
            isDesktop: `(min-width: ${BREAKPOINT_MD}px)`,
            isMobile:  `(max-width: ${BREAKPOINT_MD - 1}px)`,
          },
          (context) => {
            if (context.conditions.isDesktop) {
              const tl = gsap.timeline({
                scrollTrigger: {
                  trigger: section, start: 'top top', end: '+=100%',
                  scrub: 0.6, pin: true, anticipatePin: 1,
                },
              });
              tl.to(card, { width: '100%', height: desktopHeight, borderRadius: 16, ease: 'none' }, 0)
                .to(meta, { y: -28, opacity: 0.2, ease: 'none' }, 0);
              return () => {};
            }

            // start is a plain scrollY pixel offset, not a string
            // relative to the section's own position — the hero IS the
            // first thing on the page, so any "top X%" condition is
            // already satisfied at scrollY 0, firing immediately
            // instead of waiting for real scroll.
            const trigger = ScrollTrigger.create({
              start: 60, once: true,
              onEnter() {
                gsap.to(card, { width: '100%', height: mobileHeight, borderRadius: 16, duration: 0.9, ease: 'power2.out' });
                gsap.to(meta, { y: -24, opacity: 0.25, duration: 0.9, ease: 'power2.out' });
              },
            });
            return () => trigger.kill();
          },
        );
      }, section);

      // Layout can still settle after custom-font swap — one refresh
      // once everything's painted keeps the pin's start/end pixel math
      // accurate instead of measuring against a pre-font layout.
      requestAnimationFrame(() => ScrollTrigger.refresh());
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [sectionRef, cardRef, metaRef, prefersReduced, desktopHeight, mobileHeight]);
}
