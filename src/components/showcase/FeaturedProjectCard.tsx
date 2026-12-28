import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import GlassSurface from '@/components/ui/GlassSurface';

export type FeaturedProjectCardProps = {
  /** The small line above the title, e.g. "Livinginsider | Create/Edit Post". */
  meta: string;
  title: string;
  href: string;
  media?: ReactNode;
  className?: string;
};

/** The 960×720 card stacked down the Home page. */
export default function FeaturedProjectCard({
  meta,
  title,
  href,
  media,
  className = '',
}: FeaturedProjectCardProps) {
  return (
    <Link className={`pcard pcard--featured ${className}`.trim()} href={href}>
      <span className="pcard__media">{media}</span>
      <span className="pcard__shade" aria-hidden />

      <span className="pcard__content">
        <span className="pcard__text">
          <span className="pcard__meta t-label-meta">{meta}</span>
          <span className="pcard__title t-title-project">{title}</span>
        </span>

        <GlassSurface variant="arrow" as="span" className="pcard__arrow" aria-hidden>
          <ArrowUpRight weight="fill" size={20} />
        </GlassSurface>
      </span>
    </Link>
  );
}
