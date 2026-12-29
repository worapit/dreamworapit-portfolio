import { Image as ImageIcon } from '@phosphor-icons/react/dist/ssr';
import GlassSurface from '@/components/ui/GlassSurface';

export type ImageTileProps = {
  /** Shown inside the tile, and the alt text once the real file lands. */
  label: string;
  /** CSS aspect-ratio, e.g. "16 / 9". Keeps the page from jumping later. */
  ratio?: string;
  /** Adds the dark glass caption at the bottom left (About, days off). */
  caption?: string;
  className?: string;
};

/**
 * Stand-in for a picture that does not exist yet. Every grey box in the
 * Figma frames becomes one of these, at the right size and with the
 * right alt text, so dropping the file into /public/images later does
 * not move the layout.
 */
export default function ImageTile({
  label,
  ratio = '4 / 3',
  caption,
  className = '',
}: ImageTileProps) {
  const tile = (
    <div
      className={`image-tile ${caption ? '' : className}`.trim()}
      style={{ aspectRatio: ratio }}
      role="img"
      aria-label={`Placeholder: ${label}`}
    >
      <ImageIcon size={20} aria-hidden />
      <span className="image-tile__label t-label-overline">{label}</span>
      {/* The shape the real file has to be. Figma gives some of these
          as a pixel pair rather than a reduced ratio — shown as it
          is written, since that is the size to export at. */}
      <span className="image-tile__ratio t-label-overline">
        {ratio.replace(/\s*\/\s*/, ' × ')}
      </span>
    </div>
  );

  if (!caption) return tile;

  return (
    <div className={`image-tile-wrap ${className}`.trim()}>
      {tile}
      <GlassSurface variant="label" as="span" className="t-label-value">
        {caption}
      </GlassSurface>
    </div>
  );
}
