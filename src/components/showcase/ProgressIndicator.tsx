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
  /**
   * false keeps the name pill down on hover — Home wants bare bars
   * over the hero. Keyboard focus still opens it, so tabbing the
   * rail still tells you where each bar goes.
   */
  hoverLabel?: boolean;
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
  hoverLabel = true,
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

    // Whether the indicator belongs on screen at all is a different
    // question: is the viewport anywhere inside the run of sections,
    // from the top of the first to the bottom of the last? Not "is
    // any one section visible" — that blinks the rail out over every
    // untracked block in between. So it is down over the hero, up
    // through the body, and down again over More projects and the
    // contact card.
    //
    // A scroll listener, not an observer: IntersectionObserver only
    // fires when an element's intersecting flag flips, so dragging
    // the scrollbar from the hero straight into the body left the
    // rail stuck hidden — both ends read "not intersecting" before
    // and after, so nothing fired.
    const first = elements[0];
    const last = elements[elements.length - 1];
    const check = () =>
      setShown(
        first.getBoundingClientRect().top < window.innerHeight &&
          last.getBoundingClientRect().bottom > 0
      );

    if (autoHide) {
      check();
      window.addEventListener('scroll', check, { passive: true });
      window.addEventListener('resize', check);
    }

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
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
          !hoverLabel && 'progress--no-hover-label',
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
              >
                {/* The name of the section this bar stands for. Held
                    at opacity 0 until you point at it or tab to it —
                    still in the accessibility tree, so it is also what
                    names the button. No second copy needed. */}
                <span className="progress__label t-label-overline">{label}</span>
                <span className="progress__bar" />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
