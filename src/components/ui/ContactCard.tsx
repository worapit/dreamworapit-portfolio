'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from '@phosphor-icons/react';
import StatusPill from '@/components/ui/StatusPill';
import Button from '@/components/ui/Button';
import { openContactModal } from '@/components/layout/ContactModalHost';

/* The nav sits behind the hamburger on a phone. The foot of every
   page offers all three directly, minus whichever one you are on. */
const JUMP = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
] as const;

export type ContactCardProps = {
  /** Text in the status pill, e.g. "Open to new opportunities". */
  status: string;
  heading: ReactNode;
  /** Label on the single button. */
  action?: string;
  /**
   * Figma ships two heights: 516 with 107 padding on Home, and 430
   * with 64 padding on Work and About.
   */
  size?: 'tall' | 'compact';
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
  action = 'Get in Touch',
  size = 'tall',
}: ContactCardProps) {
  const pathname = usePathname();
  const jump = JUMP.filter((l) => l.href !== pathname);

  return (
    <>
    <section
      className={`contact-card contact-card--${size}`}
      id="contact"
      aria-labelledby="contact-heading"
    >
      <span className="contact-card__glow contact-card__glow--tl" aria-hidden />
      <span className="contact-card__glow contact-card__glow--br" aria-hidden />
      <span className="contact-card__glow contact-card__glow--bc" aria-hidden />

      {/* Same bare treatment as the hero status: dot and text only. */}
      <StatusPill surface="bare">{status}</StatusPill>

      <h2 id="contact-heading" className="contact-card__heading t-display-section">
        {heading}
      </h2>

      <div className="contact-card__actions">
        {/* Secondary, not the accent: black on white in light, the
            reverse in dark. Keeps rose to a single button per screen. */}
        <Button variant="strong" size="lg" onClick={openContactModal}>
          {action}
        </Button>
        <Button variant="outline" size="lg" href="/resume-print" external>
          Resume
          <ArrowUpRight size={16} aria-hidden />
        </Button>
      </div>

    </section>

    {/* Phones only, and outside the card — see JUMP above. */}
    <nav className="contact-card__jump" aria-label="More pages">
      {jump.map(({ href, label }) => (
        <Button key={href} variant="outline" size="md" href={href}>
          {label}
        </Button>
      ))}
    </nav>
    </>
  );
}
