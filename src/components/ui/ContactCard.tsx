import GlassSurface from '@/components/ui/GlassSurface';

export type ContactCardProps = {
  /** The text in the status pill, e.g. "Available for Freelance • Collaborations". */
  status: string;
  heading: React.ReactNode;
  /** Label on the single button. */
  action: string;
  onAction?: () => void;
};

/**
 * DESIGN.md: this card is never see-through and never has water behind
 * it. It is an opaque gradient surface with three large blurred lights
 * clipped inside it, which stay still. Only the status pill and the
 * button are glass.
 */
export default function ContactCard({
  status,
  heading,
  action,
  onAction,
}: ContactCardProps) {
  return (
    <section className="contact-card" id="contact" aria-labelledby="contact-heading">
      {/* Decorative lights — DESIGN.md LIQUID GLASS → contact card */}
      <span className="contact-card__glow contact-card__glow--tl" aria-hidden />
      <span className="contact-card__glow contact-card__glow--br" aria-hidden />
      <span className="contact-card__glow contact-card__glow--bc" aria-hidden />

      <GlassSurface variant="control" className="status-pill t-label-pill">
        <span className="status-pill__dot" aria-hidden />
        {status}
      </GlassSurface>

      <h2 id="contact-heading" className="contact-card__heading t-display-section">
        {heading}
      </h2>

      <GlassSurface
        variant="control"
        as="button"
        type="button"
        className="btn btn--lg"
        onClick={onAction}
      >
        {action}
      </GlassSurface>
    </section>
  );
}
