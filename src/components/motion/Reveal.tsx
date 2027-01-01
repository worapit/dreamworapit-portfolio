'use client';

import { useEffect, useLayoutEffect, useRef, type HTMLAttributes } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* useLayoutEffect, not useEffect, and that is the whole trick.

   A `from` tween renders its start state the moment it is built. In
   useEffect that happens after the browser has already painted, so the
   card flashes in at full opacity and is then yanked back to invisible
   to fade in — worse than no animation. useLayoutEffect runs before
   that paint, so the first frame the visitor sees is already the start
   of the animation.

   React warns about useLayoutEffect on the server, where there is
   nothing to measure, so the server render takes useEffect instead.
   The branch is on `window`, which never changes within a render pass,
   so the hook order is stable. */
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/* Starts while the piece is still arriving, so by the time it is
   comfortably on screen the motion is over and reading is not
   interrupted. */
const START = 'top 88%';

type Props = HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'section' | 'ul';
  /** Seconds between children. 0 reveals the whole block as one piece. */
  stagger?: number;
  /** What to stagger, when the pieces are not this element's own
      children — a track rendered by a wrapper component, say. */
  select?: string;
};

/**
 * Fades and lifts its contents the first time they scroll into view.
 *
 * Once only — a card that re-animates every time it crosses the fold
 * stops being a welcome and starts being a tic.
 */
export default function Reveal({
  as: Tag = 'div',
  stagger = 0,
  select,
  children,
  ...rest
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Asked for less motion: the content is simply there, untouched.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      /* No stagger: the block is one piece, on one trigger. */
      if (!stagger) {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: START, once: true },
          clearProps: 'transform,opacity',
        });
        return;
      }

      const pieces = Array.from(select ? el.querySelectorAll(select) : el.children);
      if (!pieces.length) return;

      /* batch, not one staggered tween on a single trigger.

         A single trigger watches THIS element, and this element is the
         whole section. Its top crosses the line once, near the top of
         the first card, and the stagger then ran for every card at
         once — including the ones two and three thousand pixels below
         the fold, which finished long before anyone scrolled to them.
         Only the first card ever looked animated.

         batch gives each piece its own trigger and groups the ones
         that arrive together. So four columns side by side still deal
         themselves out as one run, and four cards stacked down a page
         each wait their turn. Same call site, both behaviours. */
      gsap.set(pieces, { y: 24, opacity: 0 });
      ScrollTrigger.batch(pieces, {
        start: START,
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
            stagger,
            /* Leave nothing behind. A lingering transform, even an
               identity one, makes the element a containing block,
               which silently breaks any position: fixed inside it. */
            clearProps: 'transform,opacity',
          }),
      });
    }, el);

    return () => ctx.revert();
  }, [stagger, select]);

  return (
    <Tag ref={ref as React.Ref<never>} {...rest}>
      {children}
    </Tag>
  );
}
