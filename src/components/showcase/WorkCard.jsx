'use client';

import Link from 'next/link';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';
import ProjectPlaceholder from './ProjectPlaceholder';

/**
 * WorkCard — full-image card with text overlay for the /work listing page.
 * No GSAP; uses CSS transitions for hover effects.
 *
 * The image fills the entire card; title and meta sit inside a bottom
 * gradient overlay and stay visible at all times, while a corner arrow
 * fades in on hover. The whole card is a single link, so it's the full
 * hover/click target.
 *
 * status:'coming-soon' swaps the <Link> for a plain non-interactive div
 * (aria-disabled, no href, no click target) — not just a disabled-looking
 * link, since an <a>/<button> would still trigger the site's custom-cursor
 * hover bubble (Cursor.jsx's INTERACTIVE selector) and native pointer
 * cursor. The arrow ("View Project" affordance) is omitted entirely.
 *
 * Props: title, company, slug, workSection, status
 */
export default function WorkCard({ title, company, slug, workSection, status }) {
  const isCaseStudy = workSection === 'case-study';
  const comingSoon = status === 'coming-soon';

  const inner = (
    <>
      <div className="work-card__art">
        <ProjectPlaceholder size={28} />
      </div>

      {comingSoon && <span className="work-card__badge">Coming Soon</span>}

      {/* Bottom gradient overlay — holds title/meta (always visible) and corner arrow (hover only) */}
      <div className="work-card__overlay">
        <div className="work-card__overlay-text">
          <h3 className="work-card__title">{title}</h3>

          {company && (
            <p className="work-card__meta">{company}</p>
          )}
        </div>

        {!comingSoon && (
          <span className="work-card__arrow" aria-hidden="true">
            <ArrowUpRightIcon width={18} height={18} />
          </span>
        )}
      </div>
    </>
  );

  return (
    <article className="work-card">
      {comingSoon ? (
        <div
          className="work-card__link work-card__link--disabled"
          aria-disabled="true"
          aria-label={`${title} — coming soon`}
        >
          {inner}
        </div>
      ) : (
        <Link
          href={`/work/${slug}`}
          className="work-card__link"
          aria-label={`View ${title} ${isCaseStudy ? 'case study' : 'project'}`}
        >
          {inner}
        </Link>
      )}
    </article>
  );
}
