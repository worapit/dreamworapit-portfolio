'use client';

import { useEffect, useId, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  EnvelopeSimple,
  LinkedinLogo,
  MapPin,
  X,
} from '@phosphor-icons/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import Button from '@/components/ui/Button';
import StatusPill from '@/components/ui/StatusPill';

const FOCUSABLE =
  'button:not([disabled]),[href],input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])';

/* TODO(content): real handles — question 9 on your list. */
/* brand: true renders the mark solid — an outlined company logo reads
   as a drawing of a logo rather than the logo itself. Everything that
   is not a brand stays Regular weight, per DESIGN.md → ICONS. */
const SOCIALS = [
  { label: 'Email', href: 'mailto:worapit.m@gmail.com', Icon: EnvelopeSimple, brand: false },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/worapit', external: true, Icon: LinkedinLogo, brand: true },
] as const;

type Status = 'idle' | 'loading' | 'success' | 'error';

export type ContactModalProps = { open: boolean; onClose: () => void };

export default function ContactModal({ open, onClose }: ContactModalProps) {
  // Derived state so the panel mounts on the same render `open` flips
  // true — the DOM is present before the animation effect runs.
  const [rendered, setRendered] = useState(open);
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) setRendered(true);
  }

  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const prevFocusRef = useRef<Element | null>(null);
  const titleId = useId();
  const prefersReduced = useReducedMotion();

  // Enter / exit. 150–250ms, and off entirely for reduced motion.
  useEffect(() => {
    if (!rendered) return;
    const backdrop = backdropRef.current;
    const panel = panelRef.current;
    if (!backdrop || !panel) return;

    if (open) {
      backdrop.dataset.state = 'open';
      panel.dataset.state = 'open';
      return;
    }

    backdrop.dataset.state = 'closed';
    panel.dataset.state = 'closed';
    const ms = prefersReduced ? 0 : 250;
    const t = window.setTimeout(() => {
      setStatus('idle');
      setRendered(false);
    }, ms);
    return () => clearTimeout(t);
  }, [open, rendered, prefersReduced]);

  // Focus trap, Escape, scroll lock, and focus restored on close.
  useEffect(() => {
    if (!open) return;
    prevFocusRef.current = document.activeElement;
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => closeBtnRef.current?.focus(), 60);

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const items = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      (prevFocusRef.current as HTMLElement | null)?.focus?.();
    };
  }, [open, onClose]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Something went wrong.');
      setStatus('success');
      formRef.current?.reset();
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  if (!rendered) return null;

  const field = (suffix: string) => `${titleId}-${suffix}`;

  return (
    <div
      ref={backdropRef}
      className="cmodal-bg"
      data-state="closed"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className="cmodal"
        data-state="closed"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          ref={closeBtnRef}
          type="button"
          className="icon-btn cmodal__close"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {/* ── Left: editorial panel ── */}
        <div className="cmodal__left">
          <p className="t-label-eyebrow cmodal__eyebrow">Get in Touch</p>
          <h2 className="t-display-subsection" id={titleId}>
            Let&rsquo;s build something meaningful.
          </h2>
          <p className="t-body-lg cmodal__desc">
            Have an idea, a project, or just want to talk about design?
            <br />
            I&rsquo;d love to hear from you.
          </p>

          <nav className="cmodal__socials" aria-label="Contact links">
            {/* md matches the icon buttons' 40px, so the row sits on
                one baseline without a size of its own. */}
            <Button variant="outline" size="md" href="/resume-print" external>
              Resume
              <ArrowUpRight size={16} aria-hidden />
            </Button>
            {SOCIALS.map(({ label, href, Icon, brand, ...rest }) => (
              <a
                key={label}
                href={href}
                className="icon-btn icon-btn--bordered"
                aria-label={label}
                {...('external' in rest && rest.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                <Icon size={20} weight={brand ? 'fill' : 'regular'} />
              </a>
            ))}
          </nav>

          <div className="cmodal__meta t-body-sm">
            <span className="cmodal__where">
              <MapPin size={16} aria-hidden />
              Based in Thailand
            </span>
            {/* Same dot and green as the hero and the contact card. */}
            <StatusPill surface="bare">Open to new opportunities</StatusPill>
          </div>
        </div>

        {/* ── Right: form ── */}
        <div className="cmodal__right">
          <h3 className="t-heading-section">Send a Message</h3>
          <p className="t-body-default cmodal__desc">
            Fill in the details below and I&rsquo;ll get back to you as soon as
            possible.
          </p>

          {status === 'success' && (
            <p className="cmodal__toast cmodal__toast--ok t-body-sm" role="status">
              <Check size={16} aria-hidden /> Message sent — I&rsquo;ll be in
              touch soon.
            </p>
          )}
          {status === 'error' && (
            <p className="cmodal__toast cmodal__toast--err t-body-sm" role="alert">
              {errorMsg || 'Something went wrong. Please try again.'}
            </p>
          )}

          <form ref={formRef} className="cmodal__form" onSubmit={handleSubmit} noValidate>
            <div className="cmodal__row">
              <p className="cmodal__field">
                <label className="t-label-value" htmlFor={field('name')}>
                  Name *
                </label>
                <input
                  id={field('name')}
                  className="cmodal__input t-body-default"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                />
              </p>
              <p className="cmodal__field">
                <label className="t-label-value" htmlFor={field('email')}>
                  Email *
                </label>
                <input
                  id={field('email')}
                  className="cmodal__input t-body-default"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="your@email.com"
                />
              </p>
            </div>

            <div className="cmodal__row">
              <p className="cmodal__field">
                <label className="t-label-value" htmlFor={field('timeline')}>
                  Timeline
                </label>
                <input
                  id={field('timeline')}
                  className="cmodal__input t-body-default"
                  type="text"
                  name="timeline"
                  placeholder="e.g. 4–6 weeks"
                />
              </p>
              <p className="cmodal__field">
                <label className="t-label-value" htmlFor={field('budget')}>
                  Budget
                </label>
                <input
                  id={field('budget')}
                  className="cmodal__input t-body-default"
                  type="text"
                  name="budget"
                  placeholder="e.g. ฿150,000"
                />
              </p>
            </div>

            <p className="cmodal__field">
              <label className="t-label-value" htmlFor={field('scope')}>
                Scope *
              </label>
              <textarea
                id={field('scope')}
                className="cmodal__input cmodal__textarea t-body-default"
                name="scope"
                required
                rows={4}
                placeholder="Tell me about the project and what you’re looking to build…"
              />
            </p>

            <button
              type="submit"
              className="btn btn--accent btn--lg"
              disabled={status === 'loading' || status === 'success'}
            >
              {status === 'loading' ? 'Sending…' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
