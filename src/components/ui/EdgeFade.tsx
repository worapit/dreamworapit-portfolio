'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

export type EdgeFadeProps = {
  children: ReactNode;
  /** Class on the outer wrapper. */
  className?: string;
  /** Class on the element that actually scrolls. */
  trackClassName?: string;
  /** Names the scroll region for screen readers and keyboard users. */
  label?: string;
};

/**
 * A horizontal scroller whose edges fade out, except at whichever end
 * you have already reached.
 *
 * The fade is a mask on the track rather than a coloured overlay: the
 * water sits behind this on every page, so painting a solid gradient
 * over it would show as a grey band in light and a dark one in dark.
 * Masking the content instead lets the water through untouched.
 */
export default function EdgeFade({
  children,
  className = '',
  trackClassName = '',
  label,
}: EdgeFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Assume both ends until measured, so a track that does not scroll —
  // the desktop layout — never paints a fade.
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let queued = false;
    const measure = () => {
      queued = false;
      const max = el.scrollWidth - el.clientWidth;
      setScrollable(max > 1);
      setAtStart(el.scrollLeft <= 1);
      setAtEnd(el.scrollLeft >= max - 1);
    };
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(measure);
    };

    measure();
    el.addEventListener('scroll', onScroll, { passive: true });
    // The track's width changes with the viewport, and so does whether
    // it scrolls at all — the layout is horizontal only on phones.
    const ro = new ResizeObserver(onScroll);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', onScroll);
      ro.disconnect();
    };
  }, []);

  const cls = [
    'hscroll',
    className,
    atStart ? 'hscroll--at-start' : '',
    atEnd ? 'hscroll--at-end' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cls}>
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
