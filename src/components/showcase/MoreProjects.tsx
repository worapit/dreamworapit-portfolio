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
 * view the way the browser already does. The buttons move by one card.
 */
export default function MoreProjects({ projects, currentSlug }: MoreProjectsProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const items = projects.filter((p) => !currentSlug || !p.href?.endsWith(currentSlug));

  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 1);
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
    const gap = parseFloat(getComputedStyle(el).columnGap || '32') || 32;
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
          Explore more of my work.
        </h2>
      </div>

      <div
        className="more__track"
        ref={trackRef}
        role="group"
        aria-label="More projects, scrollable"
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        {items.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>

      <div className="more__arrows">
        <IconButton
          label="Previous project"
          bordered
          onClick={() => step(-1)}
          disabled={atStart}
        >
          <CaretLeft weight="fill" size={20} />
        </IconButton>
        <IconButton
          label="Next project"
          bordered
          onClick={() => step(1)}
          disabled={atEnd}
        >
          <CaretRight weight="fill" size={20} />
        </IconButton>
      </div>
    </section>
  );
}
