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
  /**
   * Show the arrow independently of the link. Defaults to "whenever
   * there is an href". SDQueue sets it true while its URL is still
   * missing, so the card matches the Figma frame.
   */
  showArrow?: boolean;
  /** Sits above the title, at the foot of the card. Omit and nothing
      shows — a card with an invented date is worse than one with no
      date, so these are filled in only where the year is known. */
  year?: string;
  /** The picture. Falls back to the plain surface-2 thumbnail. */
  media?: ReactNode;
  className?: string;
};

/**
 * The 352×440 grid card used on Work and in the More Projects carousel.
 *
 * States are driven by the props rather than by a variant name:
 *   link        — href given: arrow shown, whole card clickable
 *   plain       — no href: not clickable; arrow only if showArrow
 *   coming soon — frosted cover and a badge, never a link or arrow
 */
export default function ProjectCard({
  title,
  client,
  href,
  comingSoon = false,
  showArrow,
  year,
  media,
  className = '',
}: ProjectCardProps) {
  const isLink = Boolean(href) && !comingSoon;
  const hasArrow = (showArrow ?? Boolean(href)) && !comingSoon;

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
        {/* Year, title, client — all down the same side at the foot
            of the card. The corner is left to the coming-soon
            badge. */}
        <span className="pcard__text">
          {year && <span className="pcard__year t-label-overline">{year}</span>}
          <span className="pcard__title t-title-card">{title}</span>
          <span className="pcard__meta t-label-overline">{client}</span>
        </span>

        {hasArrow && (
          <GlassSurface variant="arrow" as="span" className="pcard__arrow" aria-hidden>
            <ArrowUpRight size={20} />
          </GlassSurface>
        )}
      </span>
    </>
  );

  /* Any card showing an arrow gets the hover lift, so SDQueue behaves
     like its neighbours while it waits for a URL. */
  const cls = `pcard pcard--grid ${hasArrow ? 'pcard--interactive' : ''} ${
    comingSoon ? 'pcard--soon' : ''
  } ${className}`
    .replace(/\s+/g, ' ')
    .trim();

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
