'use client';

import type { ReactNode } from 'react';
import GlassSurface from '@/components/ui/GlassSurface';
import StatusPill from '@/components/ui/StatusPill';
import { openContactModal } from '@/components/layout/ContactModalHost';

export type ContactCardProps = {
  /** Text in the status pill, e.g. "Available for Freelance • Collaborations". */
  status: string;
  heading: ReactNode;
  /** Label on the single button. */
  action?: string;
};

/**
 * DESIGN.md: this card is never see-through and never has water behind
 * it. Opaque gradient surface with three large blurred lights clipped
 * inside it, which stay still. Only the status pill and the button are
 * glass, and neither carries a second blur — the card beneath them is
 * already solid.
 */
export default function ContactCard({
  status,
  heading,
  action = 'Contact Me',
}: ContactCardProps) {
  return (
    <section className="contact-card" id="contact" aria-labelledby="contact-heading">
      <span className="contact-card__glow contact-card__glow--tl" aria-hidden />
      <span className="contact-card__glow contact-card__glow--br" aria-hidden />
      <span className="contact-card__glow contact-card__glow--bc" aria-hidden />

      <StatusPill surface="control">{status}</StatusPill>

      <h2 id="contact-heading" className="contact-card__heading t-display-section">
        {heading}
      </h2>

      <GlassSurface
        variant="control"
        as="button"
        type="button"
        className="btn btn--lg"
        onClick={openContactModal}
      >
        {action}
      </GlassSurface>
    </section>
  );
}
