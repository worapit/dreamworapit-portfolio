'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

export type HScrollProps = {
  children: ReactNode;
  /** Class on the outer wrapper. */
  className?: string;
  /** Class on the element that actually scrolls. */
  trackClassName?: string;
  /** Names the scroll region for screen readers and keyboard users. */
  label?: string;
};

/**
 * A horizontal track that moves one column per swipe on phones, and
 * lays its children out however the track class says everywhere else.
 *
 * The snapping is pure CSS. The only thing measured here is whether
 * the track scrolls at all, which decides whether it is a
 * keyboard-reachable scroll region — on desktop it is a plain grid,
 * and an extra tab stop there would be noise.
 */
export default function HScroll({
  children,
  className = '',
  trackClassName = '',
  label,
}: HScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const measure = () => setScrollable(el.scrollWidth - el.clientWidth > 1);
    measure();
    // The track's width changes with the viewport, and so does whether
    // it scrolls at all — the layout is horizontal only on phones.
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className={`hscroll ${className}`.trim()}>
      <div
        ref={ref}
        className={`hscroll__track ${trackClassName}`.trim()}
        /* A scroll region has to be reachable by keyboard, but only
           while it actually scrolls — an unnecessary tab stop is its
           own problem. */
        {...(scrollable ? { tabIndex: 0, role: 'group', 'aria-label': label } : {})}
      >
        {children}
      </div>
    </div>
  );
}
