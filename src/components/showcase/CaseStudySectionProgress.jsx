'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Right-side section-progress dots for a single case-study page's own
 * sections — same fixed-right, vertically-centered pill styling as
 * Home's ProjectProgress (.proj-progress), just scoped to this page's
 * own <h2 id> anchors instead of Home's per-project sections. Visible
 * while `wrapperSelector` is on screen and #contact isn't, mirroring
 * ProjectProgress's own visibility gate exactly.
 *
 * Each dot carries a `.proj-progress__tooltip` with the section's
 * label, shown on hover/focus (CSS-only) — a small label pill floating
 * to the left of the dot, the same "hover an icon, see what it does"
 * pattern chat UIs use for their own icon-only rails.
 */
export default function CaseStudySectionProgress({ sections, wrapperSelector = '.case-study__content' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [wrapperVisible, setWrapperVisible] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return undefined;

    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!els.length) return undefined;

    const wrapper = document.querySelector(wrapperSelector);
    const contact = document.getElementById('contact');

    // A negative *top* rootMargin, not threshold:0 — wrapper exits the
    // viewport through its TOP edge as the page scrolls down past it,
    // and the page's own vertical scroll-snap
    // (.more-projects{scroll-snap-align:start}) can rest with the
    // wrapper's bottom sitting exactly at (or a fraction of a px past)
    // that top edge, which threshold:0 still counts as "intersecting".
    // Shrinking the root inward from the top by 10% means the wrapper
    // has to have scrolled meaningfully past, not just technically
    // touch it, before the dots count it as gone — confirmed via
    // testing this was why the dots could linger into MoreProjects
    // right at that boundary.
    const wrapperObserver = new IntersectionObserver(([entry]) => {
      setWrapperVisible(entry.isIntersecting);
    }, { threshold: 0, rootMargin: '-10% 0px 0px 0px' });
    if (wrapper) wrapperObserver.observe(wrapper);

    const contactObserver = new IntersectionObserver(([entry]) => {
      setContactVisible(entry.isIntersecting);
    }, { threshold: 0 });
    if (contact) contactObserver.observe(contact);

    // Active dot follows whichever section currently has the highest
    // intersection ratio within the viewport's middle 40% — same
    // "most visible" logic ProjectProgress uses.
    const ratios = new Map();
    const activeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        ratios.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0);
      });
      let bestIndex = -1;
      let bestRatio = 0;
      els.forEach((el, i) => {
        const ratio = ratios.get(el) || 0;
        if (ratio > bestRatio) { bestRatio = ratio; bestIndex = i; }
      });
      if (bestIndex !== -1) setActiveIndex(bestIndex);
    }, { threshold: 0.35, rootMargin: '-30% 0px -30% 0px' });
    els.forEach((el) => activeObserver.observe(el));

    return () => {
      wrapperObserver.disconnect();
      contactObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [sections, wrapperSelector]);

  const visible = wrapperVisible && !contactVisible;

  const handleClick = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (prefersReduced) {
      el.scrollIntoView({ behavior: 'auto', block: 'center' });
      return;
    }
    import('../../styles/motion/scroll').then(({ scrollToCenter }) => scrollToCenter(el));
  };

  return (
    <nav className={`proj-progress ${visible ? 'is-visible' : ''}`} aria-label="Page sections progress">
      {sections.map(({ id, label }, i) => (
        <button
          key={id}
          type="button"
          className={`proj-progress__dot ${i === activeIndex ? 'is-active' : ''}`}
          aria-label={`Go to ${label} section`}
          aria-current={i === activeIndex ? 'true' : undefined}
          onClick={() => handleClick(id)}
        >
          <span className="proj-progress__tooltip" aria-hidden="true">{label}</span>
        </button>
      ))}
    </nav>
  );
}
