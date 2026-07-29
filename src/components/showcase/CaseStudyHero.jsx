'use client';

import { useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useScrollExpandHero } from '../../hooks/useScrollExpandHero';
import MediaPlaceholder from '../ui/MediaPlaceholder';

/**
 * Scroll-expanding hero for every /work/[slug] project page, MyStock
 * included — same gray MediaPlaceholder mockup card for all of them,
 * no more per-project gradient/icon treatment.
 *
 * `data-nav-gate` — Nav.jsx watches for this attribute to hide its
 * action pill (Work/About/Resume/Get in Touch) for as long as any part
 * of the hero is still on screen, revealing it again once scrolled
 * fully past.
 */
export default function CaseStudyHero({ title, category, headline }) {
  const sectionRef = useRef(null);
  const cardRef    = useRef(null);
  const metaRef    = useRef(null);
  const prefersReduced = useReducedMotion();

  useScrollExpandHero({ sectionRef, cardRef, metaRef, prefersReduced });

  return (
    <section ref={sectionRef} className="case-study-hero" aria-label={`${title} project preview`} data-nav-gate>
      <div ref={metaRef} className="case-study-hero__meta">
        <p className="case-study-hero__eyebrow">{title} — {category}</p>
        <h1 className="case-study-hero__title">{headline}</h1>
      </div>

      <div ref={cardRef} className="case-study-hero__card">
        <MediaPlaceholder label={`${title.toUpperCase()} PROJECT OVERVIEW`} ratio="16 / 10" size={40} />
      </div>
    </section>
  );
}
