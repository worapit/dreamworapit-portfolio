'use client';

import { useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getProjectSectionId } from '../../lib/projects';

const SNAP_DURATION_S = 0.35; // 0.2–0.45s requested band
const SNAP_EPSILON_PX = 4;    // already this close to centered — skip the tween, avoid a no-op animation

/**
 * Gentle snap-to-nearest-card for the Home page Featured Projects zone.
 * Scrolling itself is always 100% native — mouse wheel, trackpad,
 * touch, keyboard — at every viewport width. Nothing in this file ever
 * listens to a wheel/touch event, calls preventDefault, or locks/pins
 * anything. The only thing it does is watch for scrolling to genuinely
 * stop, and if it stopped in the gap between two cards, nudge the
 * nearest one to center with a short, self-cancelling tween.
 *
 * "Scrolling stopped" comes from `ScrollTrigger.addEventListener(
 * 'scrollEnd', ...)` — a real GSAP-internal global event (confirmed
 * against the installed source in an earlier pass on this codebase: it
 * fires once scroll has been idle for ~200ms), not a hand-rolled
 * debounce timer. It's a passive listener reacting to native scroll
 * activity, never an interceptor of it — there is no wheel/touch
 * listener anywhere in this file for it to even race against.
 *
 * The correction tween uses `autoKill: true`, which ScrollToPlugin
 * (confirmed against its source) kills the instant it detects more
 * than a few pixels of scroll delta it didn't itself cause. So if the
 * user starts scrolling again during the short settle animation —
 * including a strong gesture that means to skip straight past several
 * cards — native scroll wins immediately and this file gets out of
 * the way. Nothing here can block or fight a continuing scroll.
 *
 * `nearestIndex()` is computed fresh from `getBoundingClientRect()`
 * every time — no assumption that cards are equally spaced, no cached
 * position array to go stale on resize; the ScrollTrigger instance
 * below also re-measures itself automatically on resize (GSAP's own
 * built-in behavior) and can be nudged manually via
 * `ScrollTrigger.refresh()` if a future caller ever needs to.
 *
 * `sectionTrigger.isActive` (not a manual per-tick check, since there
 * is no per-tick anything here) is what scopes this to the Projects
 * zone specifically — Hero, Contact, and every other page keep plain,
 * completely untouched native scrolling.
 */
export default function ProjectSnap({ projects }) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;

    const sections = projects
      .map((p) => document.getElementById(getProjectSectionId(p.slug)))
      .filter(Boolean);
    const wrapper = document.querySelector('.proj-list');
    if (sections.length < 2 || !wrapper) return;

    let cancelled = false;
    let gsap = null;
    let ScrollTrigger = null;
    let sectionTrigger = null;
    let handleScrollEnd = null;
    let activeTween = null;

    function centerY(el) {
      const r = el.getBoundingClientRect();
      return r.top + window.scrollY + r.height / 2 - window.innerHeight / 2;
    }

    function nearestIndex() {
      const mid = window.innerHeight / 2;
      let best = 0;
      let bestDist = Infinity;
      sections.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const dist = Math.abs(r.top + r.height / 2 - mid);
        if (dist < bestDist) { bestDist = dist; best = i; }
      });
      return best;
    }

    function onScrollEnd() {
      if (cancelled || !sectionTrigger?.isActive) return;
      const target = centerY(sections[nearestIndex()]);
      if (Math.abs(window.scrollY - target) < SNAP_EPSILON_PX) return; // already settled on a card — nothing to do

      activeTween?.kill();
      document.documentElement.style.scrollBehavior = 'auto'; // CSS smooth-scroll fights a JS scrollTo loop

      function finish() {
        document.documentElement.style.scrollBehavior = '';
        activeTween = null;
      }

      activeTween = gsap.to(window, {
        scrollTo: { y: target, autoKill: true },
        duration: SNAP_DURATION_S,
        ease: 'pagerEase',
        onComplete: finish,
        onInterrupt: finish,
      });
    }

    import('../../styles/motion/scroll').then(({ getPagerGSAP }) => {
      getPagerGSAP().then((mod) => {
        if (cancelled) return;
        gsap = mod.gsap;
        ScrollTrigger = mod.ScrollTrigger;

        sectionTrigger = ScrollTrigger.create({
          trigger: wrapper,
          start: 'top center',
          end: 'bottom center',
        });

        handleScrollEnd = onScrollEnd;
        ScrollTrigger.addEventListener('scrollEnd', handleScrollEnd);
      });
    });

    return () => {
      cancelled = true;
      if (ScrollTrigger && handleScrollEnd) {
        ScrollTrigger.removeEventListener('scrollEnd', handleScrollEnd);
      }
      sectionTrigger?.kill();
      activeTween?.kill();
      document.documentElement.style.scrollBehavior = '';
    };
  }, [projects, prefersReduced]);

  return null;
}
