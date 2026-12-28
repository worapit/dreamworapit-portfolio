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
  /** Announced to screen readers, e.g. "Featured projects progress". */
  label?: string;
  /**
   * Fade the whole thing out when none of the tracked sections are on
   * screen. On a case study the sections cover the page so it is
   * always up; on Home it only appears while you are in the projects.
   */
  autoHide?: boolean;
};

/**
 * Case study side navigation. Short horizontal bars stacked at the
 * right edge, 36px apart, right-aligned. The current one is 40px in the
 * accent colour, the rest 24px and faint. Hidden below 768px.
 */
export default function ProgressIndicator({
  sections,
  onDark = false,
  label = 'Sections',
  autoHide = false,
}: ProgressIndicatorProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '');
  const [shown, setShown] = useState(!autoHide);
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

    // A second, full-viewport observer decides whether the indicator
    // belongs on screen at all. Kept separate from the one above so
    // the "which section" margins stay independent of the "is any of
    // this on screen" question.
    let presence: IntersectionObserver | undefined;
    if (autoHide) {
      const onScreen = new Set<Element>();
      presence = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) =>
            e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)
          );
          setShown(onScreen.size > 0);
        },
        { threshold: 0 }
      );
      elements.forEach((el) => presence?.observe(el));
    }

    return () => {
      io.disconnect();
      presence?.disconnect();
    };
  }, [sections, autoHide]);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <nav aria-label={label}>
      <ul
        className={[
          'progress',
          onDark && 'progress--on-dark',
          !shown && 'progress--hidden',
        ]
          .filter(Boolean)
          .join(' ')}
      >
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
