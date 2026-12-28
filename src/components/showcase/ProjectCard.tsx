import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import GlassSurface from '@/components/ui/GlassSurface';

export type ProjectCardProps = {
  title: string;
  /** The small uppercase line under the title — client or discipline. */
  client: string;
  /** Omit to render a card that is not a link and shows no arrow. */
  href?: string;
  /** Frosted cover, "Coming soon" badge, no arrow, no link. */
  comingSoon?: boolean;
  /** The picture. Falls back to the plain surface-2 thumbnail. */
  media?: ReactNode;
  className?: string;
};

/**
 * The 352×440 grid card used on Work and in the More Projects carousel.
 *
 * Three states, all driven by the props rather than by a variant name:
 *   link        — href given: arrow shown, whole card clickable
 *   plain       — no href: no arrow, not clickable (SDQueue)
 *   coming soon — frosted cover and a badge, never a link
 */
export default function ProjectCard({
  title,
  client,
  href,
  comingSoon = false,
  media,
  className = '',
}: ProjectCardProps) {
  const isLink = Boolean(href) && !comingSoon;

  const inner = (
    <>
      <span className="pcard__media">{media}</span>
      {comingSoon ? (
        <>
          <GlassSurface variant="cover" as="span" className="pcard__veil" />
          <span className="pcard__badge t-label-overline">Coming soon</span>
        </>
      ) : (
        <span className="pcard__shade" aria-hidden />
      )}

      <span className="pcard__content">
        <span className="pcard__text">
          <span className="pcard__title t-title-card">{title}</span>
          <span className="pcard__meta t-label-overline">{client}</span>
        </span>

        {isLink && (
          <GlassSurface variant="arrow" as="span" className="pcard__arrow" aria-hidden>
            <ArrowUpRight weight="fill" size={20} />
          </GlassSurface>
        )}
      </span>
    </>
  );

  const cls = `pcard pcard--grid ${className}`.trim();

  if (isLink) {
    return (
      <Link className={cls} href={href as string}>
        {inner}
      </Link>
    );
  }

  return (
    <div className={cls} aria-label={comingSoon ? `${title} — coming soon` : undefined}>
      {inner}
    </div>
  );
}
