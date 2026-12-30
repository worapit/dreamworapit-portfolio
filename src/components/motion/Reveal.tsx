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
      const pieces = select ? el.querySelectorAll(select) : el.children;
      gsap.from(stagger ? Array.from(pieces) : el, {
        y: 24,
        opacity: 0,
        duration: 0.65,
        ease: 'power2.out',
        stagger,
        /* 88% rather than the viewport edge: it starts while the card
           is still arriving, so by the time it is comfortably on screen
           the motion is over and reading is not interrupted. */
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        /* Leave nothing behind. A lingering transform, even an identity
           one, makes the element a containing block, which silently
           breaks any position: fixed inside it. */
        clearProps: 'transform,opacity',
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
