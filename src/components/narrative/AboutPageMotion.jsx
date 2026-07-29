'use client';

import { useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { BREAKPOINT_MD } from '../../lib/breakpoints';

/**
 * Motion for /about — calm, editorial scroll choreography built on the
 * site's existing GSAP + ScrollTrigger setup (no new dependency).
 *
 * Separate pieces, each with its own timeline/trigger (not one giant
 * page timeline):
 *  1. Hero entrance — plays once, on initial load only. Waits for
 *     PageWrapper's 'w0rapit:loaded' event exactly like Home's Hero
 *     does, so it doesn't race behind the loader and finish unseen.
 *  2. Hero scroll-exit — small scrubbed parallax as the Hero scrolls
 *     away (text moves/fades slightly more than the camera). Not
 *     pinned, never fully fades.
 *  3. Media grid reveal — the 8-card outside-of-work/creative-
 *     playground gallery, left to right/top to bottom, each with a
 *     brief "film developing" overlay.
 *  4. Card-internal parallax — only the placeholder's inner content
 *     layer drifts a few px slower than scroll; the card box itself
 *     never moves.
 *  8. Dream Archive tie-in — briefly pulses the camera's frame dot as
 *     the grid enters. Never changes the displayed photo.
 *  9. Contact CTA — adds a reveal for the button only; the badge and
 *     headline already have their own ScrollTrigger inside
 *     ContactSection.jsx, so this doesn't duplicate/compete with that.
 *
 * Responsive: desktop runs the full system; tablet scales movement
 * distances down ~20%; mobile keeps plain fade-up/stagger only —
 * scrub, parallax, rotation and clip-path are all skipped there.
 * Reduced motion bails before any GSAP code runs at all, leaving
 * every element in its normal (fully visible) CSS state.
 */
export default function AboutPageMotion() {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return undefined;

    const root = document.querySelector('main.pg-top');
    if (!root) return undefined;

    let cancelled = false;
    let ctx = null;
    let removeLoadListener = () => {};

    (async () => {
      const { getGSAP } = await import('../../styles/motion/scroll');
      const { gsap, ScrollTrigger } = await getGSAP();
      if (cancelled) return;

      ctx = gsap.context(() => {
        const eyebrow = document.querySelector('.about-hero .eyebrow');
        const title = document.querySelector('.about-hero__title');
        const ledes = Array.from(document.querySelectorAll('.about-hero__lede'));
        const cameraWrap = document.querySelector('.about-hero__object');
        const camera = cameraWrap?.querySelector('.dream-archive') || null;
        const heroSection = document.querySelector('.about-hero');
        const mediaSection = document.querySelector('.about-section');
        const contactBtn = document.querySelector('.contact-cta');

        const mm = gsap.matchMedia();
        mm.add(
          {
            isDesktop: '(min-width: 1024px)',
            isTablet: `(min-width: ${BREAKPOINT_MD}px) and (max-width: 1023px)`,
            isMobile: `(max-width: ${BREAKPOINT_MD - 1}px)`,
          },
          (context) => {
            const { isMobile, isTablet } = context.conditions;
            const scale = isTablet ? 0.8 : 1; // tablet: ~20% shorter distances

            // ── 1. Hero entrance — label, headline, both paragraphs, and
            // the camera — plays once, on initial load. Camera fades/
            // slides/rotates in slightly behind the text (still gets its
            // own scroll-exit parallax in 2, below, and the dot-pulse
            // tie-in in 8). ──
            const heroText = [eyebrow, title, ...ledes].filter(Boolean);
            gsap.set(heroText, { opacity: 0, y: 28 * (isMobile ? 1 : scale) });
            if (camera) gsap.set(camera, { opacity: 0, y: 24 * (isMobile ? 1 : scale), rotate: isMobile ? 0 : -2 });

            const playHeroEntrance = () => {
              gsap.to(heroText, {
                opacity: 1, y: 0,
                duration: isMobile ? 0.65 : 0.8,
                stagger: isMobile ? 0.08 : 0.1,
                ease: 'power3.out',
              });
              if (camera) {
                gsap.to(camera, {
                  opacity: 1, y: 0, rotate: 0,
                  duration: isMobile ? 0.7 : 0.9,
                  ease: 'power3.out',
                  delay: isMobile ? 0.1 : 0.15,
                });
              }
            };

            // 'w0rapit:loaded' fires once per session (PageWrapper) — on
            // revisits to /about (nav click, back/forward) it has already
            // fired, so check the persistent flag first same as Hero.jsx.
            if (window.__w0rapitLoaded) {
              playHeroEntrance();
            } else {
              let fallbackId = 0;
              const onLoaded = () => { window.clearTimeout(fallbackId); playHeroEntrance(); };
              window.addEventListener('w0rapit:loaded', onLoaded, { once: true });
              fallbackId = window.setTimeout(onLoaded, 4000);
              removeLoadListener = () => {
                window.removeEventListener('w0rapit:loaded', onLoaded);
                window.clearTimeout(fallbackId);
              };
            }

            // ── 2. Hero scroll-exit — small scrub, no pin, camera moves
            // slower than the text for a subtle depth difference.
            // heroText (eyebrow/title/ledes) stands in for the old
            // single .about-hero__intro wrapper — same combined-array
            // target, just without a dedicated wrapper div now that
            // heading and paragraphs live in separate containers.
            // immediateRender:false on both fromTo calls — without it,
            // ScrollTrigger renders this tween's "from" state (opacity:1)
            // the instant it's created, at scrollY 0, which stomps on
            // section 1's gsap.set(heroText, {opacity:0}) hidden state
            // before the entrance timeline ever gets to play — the
            // entrance silently never had anything to animate from. ──
            if (!isMobile && heroSection && heroText.length) {
              const exitTl = gsap.timeline({
                scrollTrigger: { trigger: heroSection, start: 'top top', end: 'bottom top', scrub: 0.4 },
              });
              exitTl.fromTo(heroText, { y: 0, opacity: 1 }, { y: -24 * scale, opacity: 0.7, ease: 'none', immediateRender: false }, 0);
              if (camera) exitTl.fromTo(camera, { y: 0 }, { y: -11 * scale, ease: 'none', immediateRender: false }, 0);
            }

            // ── 3. Media grid reveal — 8 cards, clip-path wipe,
            // left-to-right/top-to-bottom stagger, each with a brief
            // "film developing" overlay fade. ──
            function revealGrid(section) {
              if (!section) return null;
              const cards = Array.from(section.querySelectorAll('.outside-grid__item'));
              const overlays = cards.map((c) => c.querySelector('.media-placeholder__overlay'));
              const contents = cards.map((c) => c.querySelector('.media-placeholder__content'));

              cards.forEach((card) => {
                const setVars = { opacity: 0, y: isMobile ? 28 : 36 * scale };
                if (!isMobile) setVars.clipPath = 'inset(10% 0% 0% 0%)';
                gsap.set(card, setVars);
              });
              overlays.forEach((o) => { if (o) gsap.set(o, { opacity: isMobile ? 0.4 : 0.85 }); });
              contents.forEach((c) => { if (c) gsap.set(c, { opacity: isMobile ? 0.9 : 0.75, filter: isMobile ? 'none' : 'contrast(0.85)' }); });

              ScrollTrigger.create({
                trigger: section,
                start: 'top 78%',
                once: true,
                onEnter() {
                  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
                  cards.forEach((card, i) => {
                    const cardVars = { opacity: 1, y: 0, duration: isMobile ? 0.65 : 0.8 };
                    if (!isMobile) cardVars.clipPath = 'inset(0% 0% 0% 0%)';
                    const pos = i === 0 ? 0 : (isMobile ? '<+=0.08' : '<+=0.1');
                    tl.to(card, cardVars, pos);
                    if (overlays[i]) tl.to(overlays[i], { opacity: 0, duration: 0.7 }, '<');
                    if (contents[i]) tl.to(contents[i], { opacity: 1, filter: 'contrast(1)', duration: 0.7 }, '<');
                  });
                },
              });

              return { cards, contents };
            }

            const grid = revealGrid(mediaSection);

            // ── 4. Card-internal parallax (desktop/tablet only) —
            // moves just the inner content layer, never the card box. ──
            if (!isMobile && grid) {
              grid.contents.forEach((content, i) => {
                if (!content) return;
                gsap.to(content, {
                  y: 10 * scale,
                  ease: 'none',
                  scrollTrigger: { trigger: grid.cards[i], start: 'top bottom', end: 'bottom top', scrub: true },
                });
              });
            }

            // ── 8. Dream Archive tie-in — pulse the frame dot once as
            // the grid enters, never the displayed photo. ──
            if (mediaSection) {
              ScrollTrigger.create({
                trigger: mediaSection, start: 'top 70%',
                onEnter: () => pulseDot(0), onEnterBack: () => pulseDot(0),
              });
            }
            function pulseDot(index) {
              const dot = document.querySelectorAll('.about-hero__object .dream-archive__dot')[index];
              if (!dot) return;
              gsap.fromTo(dot, { scale: 1 }, { scale: 1.6, duration: 0.22, ease: 'power2.inOut', yoyo: true, repeat: 1 });
            }

            // ── 9. Contact CTA — button only; badge/headline already
            // handled by ContactSection.jsx's own ScrollTrigger. ──
            if (contactBtn) {
              gsap.set(contactBtn, { opacity: 0, y: 20 });
              ScrollTrigger.create({
                trigger: contactBtn, start: 'top 90%', once: true,
                onEnter() { gsap.to(contactBtn, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 0.2 }); },
              });
            }
          },
        );
      }, root);
    })();

    return () => {
      cancelled = true;
      removeLoadListener();
      ctx?.revert();
    };
  }, [prefersReduced]);

  return null;
}
