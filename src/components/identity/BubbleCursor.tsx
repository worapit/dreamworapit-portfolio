'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/** What the bubble says over each kind of target.
 *
 * pcard--interactive as well as a.pcard, because a card can carry the
 * arrow without yet having an href — SDQueue does — and the pointer
 * should say the same thing over every card that looks clickable. */
const LABELS: Array<[selector: string, label: string]> = [
  ['a.pcard, .pcard--interactive', 'View project'],
];

/** Everything else that does something on a click. Over these the
 *  glass arrow becomes a glass hand — same cursor, second shape. The
 *  system's own pointer never appears; the page hides it. */
const ACTION =
  'a, button, [role="button"], label, summary, select, [tabindex]:not([tabindex="-1"])';

/**
 * The pointer, cast in glass, and a pill reading "View project" that
 * swells up in its place over a project card.
 *
 * It trails by a fifth of a second on purpose. Pinned exactly it is
 * just a cursor with a texture on it; a little behind, it reads as
 * something with weight being pulled along — and it is still close
 * enough to point with.
 */
export default function BubbleCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const labelEl = labelRef.current;
    if (!el || !labelEl) return;

    // A touch screen has no pointer to follow, and reduced motion has
    // no appetite for one. Both keep the system cursor.
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const root = document.documentElement;
    root.classList.add('bubble-live');

    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const xTo = gsap.quickTo(el, 'x', { duration: 0.22, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.22, ease: 'power3' });

    let placed = false;
    const move = (e: PointerEvent) => {
      if (!placed) {
        // Land it under the pointer rather than flying in from 0,0.
        placed = true;
        gsap.set(el, { x: e.clientX, y: e.clientY });
        gsap.to(el, { autoAlpha: 1, duration: 0.25 });
      }
      xTo(e.clientX);
      yTo(e.clientY);
    };

    /* pointerover, not pointermove: it fires when the target changes,
       which is the only time the answer can change. A closest() walk
       on every mouse move would be the same result at sixty times the
       cost. */
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const hit = t?.closest ? LABELS.find(([sel]) => t.closest(sel)) : undefined;
      labelEl.textContent = hit ? hit[1] : '';
      el.classList.toggle('bubble--open', Boolean(hit));
      el.classList.toggle('bubble--action', !hit && Boolean(t?.closest?.(ACTION)));
    };

    // Off the window entirely, so it does not sit frozen at the edge.
    const leave = () => gsap.to(el, { autoAlpha: 0, duration: 0.2 });
    const enter = () => {
      if (placed) gsap.to(el, { autoAlpha: 1, duration: 0.2 });
    };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', over, { passive: true });
    document.addEventListener('pointerleave', leave);
    document.addEventListener('pointerenter', enter);

    return () => {
      root.classList.remove('bubble-live');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('pointerenter', enter);
      gsap.killTweensOf(el);
    };
  }, []);

  return (
    <div className="bubble" ref={ref} aria-hidden="true">
      <span className="bubble__arrow" />
      <span className="bubble__hand" />
      <span className="bubble__pill">
        <span className="bubble__label" ref={labelRef} />
      </span>
    </div>
  );
}
