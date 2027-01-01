'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { CaretLeft, CaretRight } from '@phosphor-icons/react';
import IconButton from '@/components/ui/IconButton';
import ProjectCard, { type ProjectCardProps } from '@/components/showcase/ProjectCard';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export type MoreProjectsProps = {
  projects: ProjectCardProps[];
  /** Slug of the page this is rendered on, so it leaves itself out. */
  currentSlug?: string;
};

/**
 * "Explore more of my work." carousel at the foot of a case study.
 *
 * Scrolling is a plain overflow track, so swipe comes free and so does
 * keyboard: the cards are links, and tabbing to one scrolls it into
 * view the way the browser already does.
 *
 * Three cards fill the row and there is nothing to scroll, so no
 * arrows appear. Add a fourth real project and the track starts
 * showing a sliver of it and the arrows turn up on their own — the
 * condition is "does this actually overflow", not a hard-coded count.
 */
export default function MoreProjects({ projects, currentSlug }: MoreProjectsProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [scrolls, setScrolls] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // Coming-soon cards go nowhere, so the foot of a case study offers
  // only the projects someone can actually open.
  const items = projects.filter(
    (p) => !p.comingSoon && (!currentSlug || !p.href?.endsWith(currentSlug))
  );

  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setScrolls(el.scrollWidth > el.clientWidth + 1);
    // The track has 4px of inline padding so a card's focus ring is
    // not clipped, and snap rests on the first card at exactly that
    // offset — so "at the start" is scrollLeft === padding, not 0.
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    setAtStart(el.scrollLeft <= pad + 1);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    sync();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      el.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, [sync]);

  const step = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap || '24') || 24;
    const by = (card?.offsetWidth ?? 352) + gap;
    el.scrollBy({ left: by * dir, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    }
  };

  if (!items.length) return null;

  return (
    <section className="more" aria-labelledby="more-title">
      <div className="more__head">
        <span className="more__eyebrow t-label-eyebrow">More Projects</span>
        <h2 id="more-title" className="more__title t-display-subsection">
          Explore more of my <em>work</em>.
        </h2>
      </div>

      <div
        className="more__track"
        ref={trackRef}
        role="group"
        aria-label="More projects, scrollable"
        tabIndex={scrolls ? 0 : -1}
        onKeyDown={onKeyDown}
      >
        {items.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>

      {scrolls && (
        <div className="more__arrows">
          <IconButton
            label="Previous project"
            bordered
            onClick={() => step(-1)}
            disabled={atStart}
          >
            <CaretLeft size={20} />
          </IconButton>
          <IconButton label="Next project" bordered onClick={() => step(1)} disabled={atEnd}>
            <CaretRight size={20} />
          </IconButton>
        </div>
      )}
    </section>
  );
}
