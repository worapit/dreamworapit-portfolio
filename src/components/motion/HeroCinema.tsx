'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* Far enough back that the tilt reads as depth rather than as a
   shear. Under about a thousand the hero starts to look like it is
   falling into a funnel. */
const PERSPECTIVE = 1500;

/* The transform trails the scrollbar by this much and catches up.
   It is what turns a wheel's notches into a glide; at 0 the hero
   steps down the page in the same jerks the wheel arrives in. */
const SCRUB = 0.7;

/* How far the hero is pushed back down by the end of its range, in
   pixels. It is what the scroll has to overcome, so the hero drifts
   up at roughly half the page's speed instead of matching it. Near a
   screen's worth: much less and the recede is over before you have
   seen it, much more and the hero refuses to leave. */
const HOLD_BACK = 420;

type Props = {
  /** The hero that tips away. */
  hero: string;
  /** The first project card, which stands up in its place. */
  card: string;
  /** The deck of project cards, which settles one card at a time. */
  deck: string;
};

/**
 * The hero lies down as you leave it and the first project stands up
 * as you arrive — one continuous move, driven entirely by where the
 * scrollbar is, so it runs backwards just as well as forwards.
 *
 * Perspective is set per element through the transform rather than as
 * `perspective` on a shared parent. A parent with perspective is a
 * containing block for everything fixed inside it, and the progress
 * rail and the All Projects button are both position: fixed children
 * of the page — they would start scrolling with it.
 */
export default function HeroCinema({ hero, card, deck }: Props) {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        /* Reduced motion gets neither branch, so nothing is built and
           nothing needs tearing down. */
        wide: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        narrow: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
      },
      (ctx) => {
        const wide = Boolean(ctx.conditions?.wide);
        const heroEl = document.querySelector<HTMLElement>(hero);
        const cardEl = document.querySelector<HTMLElement>(card);

        /* The hero tips back around its own top edge, shrinks away
           from the page edges, and fades — but the part that makes it
           read as receding rather than merely leaving is HOLD_BACK.

           Scrolling moves the hero up at exactly the speed of the
           page, so on its own the whole move was over in the eight
           hundred pixels it took to clear the screen, and there was
           nothing to watch. A positive y fights that: by the end of
           the range the hero has been pushed back down by most of a
           screen, so it has travelled half as far as the page has.
           It hangs there, getting smaller and further away, while the
           work slides up over it — which is the shot.

           It still leaves. The tween stops once the hero's layout box
           clears the top, and from there the frozen end state carries
           on up with the document.

           Only on a wide screen: a phone has no room either side for
           the reveal to be visible, and the tilt at that width is
           mostly distortion. */
        if (wide && heroEl) {
          gsap.to(heroEl, {
            scale: 0.86,
            rotateX: 10,
            y: HOLD_BACK,
            /* Far enough down that what is left reads as haze at
               depth rather than as UI. At 0.3 the hero's own buttons
               were still legible beside the navbar while the first
               project was already full height in front of them, and
               two sets of controls on screen at once is a muddle. */
            opacity: 0.12,
            transformPerspective: PERSPECTIVE,
            transformOrigin: '50% 0%',
            ease: 'none',
            scrollTrigger: {
              trigger: heroEl,
              start: 'top top',
              end: 'bottom top',
              scrub: SCRUB,
            },
          });
        }

        /* And the card comes up to meet you: lying back, low, a
           little small, arriving flat and full size by the time it is
           comfortably on screen.

           A long way down and a long range to climb it — the rise
           starts the moment the card's top crosses the bottom edge
           and is still going a third of the way up the screen, so it
           is a slow arrival rather than a pop. It passes in front of
           the hero on the way, which is what joins the two halves
           into one move: later in the document, same paint level, so
           it is simply on top.

           On a phone it keeps the rise and the scale and drops the
           rotation. */
        if (cardEl) {
          gsap.from(cardEl, {
            y: wide ? 150 : 56,
            scale: wide ? 0.92 : 0.97,
            rotateX: wide ? -9 : 0,
            transformPerspective: PERSPECTIVE,
            transformOrigin: '50% 100%',
            ease: 'none',
            scrollTrigger: {
              trigger: cardEl,
              start: 'top bottom',
              end: 'top 35%',
              scrub: SCRUB,
            },
          });
        }
        /* Settle on a card, never in the gap beside one.

           Every card is a sticky 100svh section, so the deck's scroll
           range divides evenly: with n cards there are n resting
           places at progress 0, 1/(n-1), … 1. Snapping on progress is
           what makes this work at all — CSS scroll-snap reads a
           sticky box's snap area at its stuck position, so all n
           points pile up on whichever card is currently pinned and a
           scroll two screens down is hauled back to the first.

           delay waits for the scroll to actually be over, so it
           finishes a stop you had already made instead of grabbing
           the wheel mid-flick. The duration is short and capped:
           long enough to read as a settle, too short to feel like
           the page is steering. */
        const deckEl = document.querySelector<HTMLElement>(deck);
        const cards = deckEl?.childElementCount ?? 0;
        if (wide && deckEl && cards > 1) {
          ScrollTrigger.create({
            trigger: deckEl,
            start: 'top top',
            end: 'bottom bottom',
            snap: {
              snapTo: 1 / (cards - 1),
              /* Nearest card, not the next one along. GSAP defaults to
                 directional, which turns a 100px nudge past a card
                 into a full card of travel — the page steering rather
                 than tidying up after you. */
              directional: false,
              duration: { min: 0.15, max: 0.4 },
              delay: 0.1,
              ease: 'power2.inOut',
            },
          });
        }
      },
    );

    // Takes the tweens and their ScrollTriggers with it.
    return () => {
      mm.revert();
    };
  }, [hero, card, deck]);

  return null;
}
