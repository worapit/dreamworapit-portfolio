/**
 * Scroll-triggered reveal animations via GSAP ScrollTrigger.
 * Each function registers ScrollTrigger if not already registered,
 * returns a cleanup function that kills the trigger.
 *
 * Caller pattern (inside useEffect):
 *   const cleanup = await fadeUp(ref.current);
 *   return cleanup;
 *
 * `getGSAP` is also exported directly for components that need raw
 * gsap/ScrollTrigger access (custom timelines, scrub triggers) instead
 * of one of the canned presets below — one shared import+register
 * path instead of every call site re-importing and re-registering.
 */

export async function getGSAP() {
  const { default: gsap } = await import('gsap');
  const { ScrollTrigger }  = await import('gsap/ScrollTrigger');
  gsap.registerPlugin(ScrollTrigger);
  gsap.config({ force3D: true }); // hardware-accelerated transforms for every scroll-driven effect that uses this loader
  return { gsap, ScrollTrigger };
}

/**
 * GSAP + ScrollToPlugin + ScrollTrigger + a registered "pagerEase"
 * CustomEase matching cubic-bezier(0.22,1,0.36,1) — the shared engine
 * for everything that programmatically animates scrollY or reads
 * scroll position on this site (a ProjectProgress dot click, the Hero
 * "Featured Work" link, ProjectSnap's settle-to-nearest-card). Module-
 * level cached promise — CustomEase.create is only ever called once no
 * matter how many times this is awaited.
 */
let pagerGSAP = null;
export function getPagerGSAP() {
  if (!pagerGSAP) {
    pagerGSAP = (async () => {
      const { default: gsap }   = await import('gsap');
      const { ScrollToPlugin }  = await import('gsap/ScrollToPlugin');
      const { ScrollTrigger }   = await import('gsap/ScrollTrigger');
      const { CustomEase }      = await import('gsap/CustomEase');
      gsap.registerPlugin(ScrollToPlugin, ScrollTrigger, CustomEase);
      CustomEase.create('pagerEase', 'M0,0,C0.22,1,0.36,1,1,1'); // cubic-bezier(0.22,1,0.36,1)
      return { gsap, ScrollTrigger };
    })();
  }
  return pagerGSAP;
}

/**
 * Smoothly centers `el` in the viewport — used by a ProjectProgress dot
 * click. `autoKill: true` (ScrollToPlugin's default) lets a genuine
 * manual scroll/wheel input during the animation kill it immediately
 * instead of fighting the user for the rest of its duration — an
 * explicit click-to-navigate should never block real scroll input.
 *
 * @param {Element} el
 * @param {{ duration?: number }} [opts]
 * @returns {Promise<void>} resolves when the scroll animation completes
 */
export async function scrollToCenter(el, { duration = 0.85 } = {}) {
  if (!el) return;
  const { gsap } = await getPagerGSAP();
  const r = el.getBoundingClientRect();
  const targetY = r.top + window.scrollY + r.height / 2 - window.innerHeight / 2;
  const prevBehavior = document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior = 'auto'; // CSS scroll-behavior:smooth fights a JS scrollTo loop
  return new Promise((resolve) => {
    gsap.to(window, {
      scrollTo: { y: targetY },
      duration,
      ease: 'pagerEase',
      onComplete() {
        document.documentElement.style.scrollBehavior = prevBehavior;
        resolve();
      },
    });
  });
}

/**
 * Fade + slide-up (+ optional scale) entrance triggered on scroll. Fires
 * once (`once: true`) when the target enters the viewport and never
 * touches scroll position again — no scrub, no ongoing scroll-linked
 * update. `clearProps: 'transform'` on completion means nothing here
 * ever fights a later CSS hover transform on the same element.
 *
 * @param {Element | Element[]} targets
 * @param {{ start?: string; y?: number; scale?: number; duration?: number; ease?: string; stagger?: number }} [opts]
 * @returns {Promise<() => void>} cleanup
 */
export async function fadeUp(targets, {
  start    = 'top 86%',
  y        = 28,
  scale    = 1,
  duration = 0.6,
  ease     = 'power2.out',
  stagger  = 0,
} = {}) {
  const { gsap, ScrollTrigger } = await getGSAP();
  const els = Array.isArray(targets) ? targets : [targets];
  if (!els[0]) return () => {};

  gsap.set(els, { opacity: 0, y, scale });

  const trigger = ScrollTrigger.create({
    trigger: els[0],
    start,
    once: true,
    onEnter() {
      gsap.to(els, { opacity: 1, y: 0, scale: 1, duration, stagger, ease, clearProps: 'transform' });
    },
  });

  return () => {
    trigger.kill();
    gsap.set(els, { clearProps: 'all' });
  };
}
