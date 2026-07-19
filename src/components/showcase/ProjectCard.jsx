'use client';

import { useRef, useEffect } from 'react';
import Link from 'next/link';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getProjectSectionId } from '../../lib/projects';
import ProjectPlaceholder from './ProjectPlaceholder';

export default function ProjectCard({
  title, editorialMeta, headline, slug, featured = false,
}) {
  const cardRef   = useRef(null);
  const prefersReduced = useReducedMotion();

  // Flat one-time fade-up entrance — no scroll-scrubbed tilt/scale/rotate.
  useEffect(() => {
    if (prefersReduced || !cardRef.current) return;
    let cancelled = false;
    let cleanup = null;

    import('../../styles/motion/scroll').then(({ fadeUp }) => {
      if (cancelled) return;
      fadeUp(cardRef.current, { y: 24, duration: 0.5 }).then(
        (fn) => { cancelled ? fn() : (cleanup = fn); },
      );
    });

    return () => { cancelled = true; cleanup?.(); };
  }, [prefersReduced]);

  const cardClass = ['proj-card', featured && 'proj-card--featured']
    .filter(Boolean).join(' ');

  return (
    <section id={getProjectSectionId(slug)} className="proj-section" aria-label={`${title} project`}>
      <article ref={cardRef} className={cardClass}>
        <Link
          href={`/work/${slug}`}
          className="proj-card__link"
          aria-label={`View ${title} case study`}
        >
          <div className="proj-card__art">
            <div className="proj-card__art-inner">
              <ProjectPlaceholder size={36} />
            </div>
          </div>

          {/* Permanent bottom shade — readability for the overlay text,
              not a hover-only effect (unlike the old below-image layout). */}
          <div className="proj-card__shade" aria-hidden="true" />

          {/* Overlay content — title/meta + description bottom-left,
              arrow bottom-right. Fully static — the only hover feedback
              anywhere on this card is the global cursor (Cursor.jsx)
              becoming the "View Project" pill; nothing in the card
              itself moves, scales, or changes on hover/focus. */}
          <div className="proj-card__content">
            <div className="proj-card__text">
              <p className="proj-card__meta">{editorialMeta || title}</p>
              {headline && <p className="proj-card__desc">{headline}.</p>}
            </div>
            <span className="proj-card__arrow" aria-hidden="true">
              <ArrowUpRightIcon width={18} height={18} />
            </span>
          </div>
        </Link>
      </article>
    </section>
  );
}
