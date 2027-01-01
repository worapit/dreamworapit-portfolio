import NextImage from 'next/image';
import { Image as ImageIcon } from '@phosphor-icons/react/dist/ssr';
import GlassSurface from '@/components/ui/GlassSurface';

export type ImageTileProps = {
  /** Shown inside the tile, and the alt text once the real file lands. */
  label: string;
  /** CSS aspect-ratio, e.g. "16 / 9". Keeps the page from jumping later. */
  ratio?: string;
  /** Adds the dark glass caption at the bottom left (About, days off). */
  caption?: string;
  /**
   * A real file under /public. Given one, the tile stops being a grey
   * box and becomes the picture, cropped to `ratio`. `label` is its
   * alt text, so write that as a description of the photo, not as a
   * slot name.
   */
  src?: string;
  /**
   * The file is a cut-out on transparency — device frames with
   * nothing behind them. Drawn with no card, no border and no crop,
   * so whatever the tile sits on shows through.
   */
  bare?: boolean;
  /**
   * The `sizes` hint for the real file. The default is the About
   * journey track, which is where most of these live; a full-width
   * case-study panel has to say so or it is served a 248px file.
   */
  sizes?: string;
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
  src,
  bare = false,
  sizes = '(max-width: 767px) 300px, 248px',
  className = '',
}: ImageTileProps) {
  const tile = src ? (
    <div
      className={`image-tile image-tile--photo${bare ? ' image-tile--bare' : ''} ${
        caption ? '' : className
      }`.trim()}
      style={{ aspectRatio: ratio }}
    >
      {/* fill, because the frame's height comes from aspect-ratio, not
          from the file. The default sizes matches the journey track:
          one 300px column on phones, 248 in the four-up desktop row. */}
      <NextImage src={src} alt={label} fill sizes={sizes} />
    </div>
  ) : (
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
