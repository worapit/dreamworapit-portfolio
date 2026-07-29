'use client';

import { useRef, useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const INTERACTIVE = 'a, button, [role="button"], label, input, textarea, select';

/**
 * Custom cursor — small filled dot, desktop / fine-pointer only.
 * Hides the native cursor via `.has-custom-cursor` on <html>.
 * Outer element (JS) only ever sets position (lerped for a smooth
 * trailing follow); the inner dot's scale/ring on hover, and the
 * "View Project" pill's fade/scale, are plain CSS on `.is-hover`/
 * `.is-project`, so none of them ever fight the position transform.
 *
 * This is the ONE global cursor layer for the whole site (mounted once
 * in layout.jsx, `position:fixed`) — project cards don't render their
 * own hover tag; they're just one more thing this component detects
 * and switches its own state for, the same way it already does for
 * generic interactive elements. `.is-project` and `.is-hover` are
 * mutually exclusive (the project-card check runs first and always
 * wins), so the dot and the pill never show at once.
 */
export default function Cursor() {
  const cursorRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    // Purely decorative — a shape continuously chasing the pointer is
    // exactly the kind of motion prefers-reduced-motion exists to opt
    // out of, and the native cursor already does this job functionally.
    if (prefersReduced) return;
    // Only activate on devices with a precise pointer (mouse/trackpad) —
    // touch/mobile keeps the native cursor (there isn't one to chase).
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    document.documentElement.classList.add('has-custom-cursor');
    cursor.style.opacity = '1';

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let x = targetX;
    let y = targetY;
    let rafId;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const render = () => {
      // ponytail: fixed 0.25 lerp factor, not frame-rate independent —
      // fine at typical 60–120Hz, revisit with a delta-time factor if
      // it ever feels off on very low refresh-rate displays.
      x += (targetX - x) * 0.25;
      y += (targetY - y) * 0.25;
      cursor.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
      rafId = requestAnimationFrame(render);
    };

    // Delegate hover detection. Project cards are checked first and
    // exclusively — hovering one never also triggers the generic
    // interactive ring, even though the card's own <a> would otherwise
    // match INTERACTIVE too.
    const onOver = (e) => {
      if (e.target.closest('.proj-card, .work-card__link:not(.work-card__link--disabled)')) {
        cursor.classList.add('is-project');
        cursor.classList.remove('is-hover');
      } else if (e.target.closest(INTERACTIVE)) {
        cursor.classList.add('is-hover');
        cursor.classList.remove('is-project');
      } else {
        cursor.classList.remove('is-hover', 'is-project');
      }
    };

    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  return (
    <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
      <span className="custom-cursor__dot" />
      <span className="custom-cursor__label">View Project</span>
    </div>
  );
}
