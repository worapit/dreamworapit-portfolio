'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* Far enough back that the tilt reads as depth rather than as a
   shear. Under about a thousand the hero starts to look like it is
   falling into a funnel. */
const PERSPECTIVE = 1500;

/* The transform trails the scrollbar by this much and catches up.
   It is what turns a wheel's notches into a glide; at 0 the hero
   steps down the page in the same jerks the wheel arrives in. */
const SCRUB = 0.6;

type Props = {
  /** The hero that tips away. */
  hero: string;
  /** The first project card, which stands up in its place. */
  card: string;
};

/**
 * The hero lies down as you leave it and the first project stands up
 * as you arrive — one continuous move, driven entirely by where the
 * scrollbar is, so it runs backwards just as well as forwards.
 *
 * Perspective is set per element through the transform rather than as
 * `perspective` on a shared parent. A parent with perspective is a
 * containing block for everything fixed inside it, and the progress
 * rail and the All Projects button are both position: fixed children
 * of the page — they would start scrolling with it.
 */
export default function HeroCinema({ hero, card }: Props) {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        /* Reduced motion gets neither branch, so nothing is built and
           nothing needs tearing down. */
        wide: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        narrow: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
      },
      (ctx) => {
        const wide = Boolean(ctx.conditions?.wide);
        const heroEl = document.querySelector<HTMLElement>(hero);
        const cardEl = document.querySelector<HTMLElement>(card);

        /* The hero tips back around its own top edge as it leaves, and
           shrinks away from the page edges — which is what makes the
           page background appear around it and turns it into a card
           rather than a screen. Only on a wide screen: a phone has no
           room either side for the reveal to be visible, and the tilt
           at that width is mostly distortion. */
        if (wide && heroEl) {
          gsap.to(heroEl, {
            scale: 0.91,
            rotateX: 8,
            y: -40,
            opacity: 0.55,
            transformPerspective: PERSPECTIVE,
            transformOrigin: '50% 0%',
            ease: 'none',
            scrollTrigger: {
              trigger: heroEl,
              start: 'top top',
              end: 'bottom top',
              scrub: SCRUB,
            },
          });
        }

        /* And the card comes up to meet you: lying back, a little
           small, a little low, arriving flat and full size by the time
           it is comfortably on screen. On a phone it keeps the rise
           and the scale and drops the rotation. */
        if (cardEl) {
          gsap.from(cardEl, {
            y: wide ? 90 : 48,
            scale: wide ? 0.94 : 0.97,
            rotateX: wide ? -8 : 0,
            transformPerspective: PERSPECTIVE,
            transformOrigin: '50% 100%',
            ease: 'none',
            scrollTrigger: {
              trigger: cardEl,
              start: 'top bottom',
              end: 'top 55%',
              scrub: SCRUB,
            },
          });
        }
      },
    );

    // Takes the tweens and their ScrollTriggers with it.
    return () => {
      mm.revert();
    };
  }, [hero, card]);

  return null;
}
