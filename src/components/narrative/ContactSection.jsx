'use client';

import { useRef, useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import WaterBackground from '../identity/WaterBackground';

/**
 * @param {{ variant?: 'home' | 'compact' }} props
 * - 'home': used on the home page — no water canvas of its own, the
 *   shared page-level WaterBackground (mounted once in page.jsx,
 *   position:fixed) already shows through its transparent background,
 *   continuous with Hero and Projects above it.
 * - 'compact': content-height CTA used on every other page, which has
 *   no page-level water canvas — keeps its own local WaterBackground.
 */
export default function ContactSection({ variant = 'home' }) {
  const isCompact      = variant === 'compact';
  const sectionRef     = useRef(null);
  const headlineRef    = useRef(null);
  const availRef       = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;

    let trigEnter = null;
    let cancelled = false;

    (async () => {
      const { getGSAP } = await import('../../styles/motion/scroll');
      const { gsap, ScrollTrigger } = await getGSAP();
      if (cancelled) return;

      const headline = headlineRef.current;
      const avail    = availRef.current;
      const ease     = 'cubic-bezier(0.22, 1, 0.36, 1)';

      gsap.set(avail,    { opacity: 0, y: 16 });
      gsap.set(headline, { opacity: 0, y: 44, filter: 'blur(8px)' });

      trigEnter = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
        onEnter() {
          gsap.to(avail,    { opacity: 1, y: 0, duration: 0.5, ease });
          gsap.to(headline, {
            opacity: 1, y: 0, filter: 'blur(0px)',
            duration: 0.85, delay: 0.15, ease, clearProps: 'filter',
          });
        },
      });
    })();

    return () => {
      cancelled = true;
      trigEnter?.kill();
    };
  }, [prefersReduced]);

  function openModal() {
    window.dispatchEvent(new CustomEvent('open-contact-modal'));
  }

  return (
    <section
      ref={sectionRef}
      className={`contact-section ${isCompact ? 'contact-section--compact' : 'contact-section--home'}`}
      id="contact"
      aria-labelledby="contact-title"
    >
      {isCompact && (
        <div className="contact-water-wrap" aria-hidden="true">
          <WaterBackground strength={0.72} />
        </div>
      )}
      <div className="wrap">
        <div className="contact-card">
          <div className="g12">
            <div className="contact-grid">

              <div className="contact-content">
                <p ref={availRef} className="contact-avail">
                  <span className="contact-avail__dot" aria-hidden="true" />
                  Available for Freelance • Collaborations
                </p>

                <h2 ref={headlineRef} className="contact-headline" id="contact-title">
                  Ready to build
                  <br className="contact-br--hide-mobile" />
                  {' '}something meaningful?
                </h2>
              </div>

              <button
                type="button"
                className="btn btn--out btn--lg contact-cta"
                aria-haspopup="dialog"
                onClick={openModal}
              >
                Contact Me
              </button>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
