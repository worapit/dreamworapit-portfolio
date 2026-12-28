'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export type ProgressSection = { id: string; label: string };

export type ProgressIndicatorProps = {
  sections: ProgressSection[];
  /**
   * true while the indicator sits over a navy band, so the faint bars
   * switch to translucent white and stay visible.
   */
  onDark?: boolean;
};

/**
 * Case study side navigation. Short horizontal bars stacked at the
 * right edge, 36px apart, right-aligned. The current one is 40px in the
 * accent colour, the rest 24px and faint. Hidden below 768px.
 */
export default function ProgressIndicator({
  sections,
  onDark = false,
}: ProgressIndicatorProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '');
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!elements.length) return;

    // The section covering the middle of the screen is the current one.
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <nav aria-label="Sections">
      <ul className={`progress ${onDark ? 'progress--on-dark' : ''}`.trim()}>
        {sections.map(({ id, label }) => {
          const current = id === activeId;
          return (
            <li key={id}>
              <button
                type="button"
                className="progress__btn"
                onClick={() => go(id)}
                aria-current={current}
                aria-label={label}
              >
                <span className="progress__bar" />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
