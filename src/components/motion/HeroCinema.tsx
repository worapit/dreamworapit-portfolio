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

/* The two halves of a card's arc, in degrees.

   IN hinges on the card's bottom edge, so the card swings up towards
   you out of the page. OUT hinges on its top edge, so it tips back
   and away. Same sign convention either way: negative is lying back
   below the hinge, positive is tipping away above it.

   Nine and ten degrees. Past about fifteen the text on the far edge
   of the card goes soft and the card reads as skewed rather than
   turned. */
const ARC_IN = -9;
const ARC_OUT = 10;

type Props = {
  /** The hero that tips away. */
  hero: string;
  /** The deck of project cards. Each child is one card's screen. */
  deck: string;
};

/**
 * One card at a time, each turning into place and turning away again.
 *
 * The hero lies down as you leave it and the first project stands up
 * to take its place; from there every card repeats that handover. As
 * a card's screen scrolls in, the card swings up from its bottom edge
 * into the middle of the view. It holds there — that part is plain
 * sticky, see home.css — and when the next screen starts to climb,
 * this card tips back from its top edge and recedes while the next
 * one swings up through the same space. The last card has nothing
 * following it, so it arrives and stays.
 *
 * The two halves meet exactly. A card's arc in runs from the moment
 * its screen's top crosses the bottom of the view until that top
 * reaches the top of the view; its arc out runs over the next screen,
 * on the same range. So each card is at rest for exactly one instant,
 * which is where the deck's snap points are.
 *
 * fromTo both ways, not from-then-to. Two scrubbed tweens on one
 * element have to state their own start values — a `to` would read
 * its start from whatever the element looked like when the tween was
 * built, which is the arc in's start state, not the card at rest. The
 * arc out also waits for its trigger (immediateRender: false) rather
 * than stamping its own start state over the arc in's at build time.
 *
 * Perspective is set per element through the transform rather than as
 * `perspective` on a shared parent. A parent with perspective is a
 * containing block for everything fixed inside it, and the progress
 * rail and the All Projects button are both position: fixed children
 * of the page — they would start scrolling with it.
 */
export default function HeroCinema({ hero, deck }: Props) {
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
        const deckEl = document.querySelector<HTMLElement>(deck);

        /* Each child of the deck is a full screen; the card itself is
           the element inside it. Turning the screen would swing a
           viewport-sized box — it is the card that should turn. */
        const screens = deckEl ? (Array.from(deckEl.children) as HTMLElement[]) : [];
        const cardOf = (s: HTMLElement) => (s.firstElementChild as HTMLElement | null) ?? s;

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
            rotateX: ARC_OUT,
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

        screens.forEach((screen, i) => {
          const card = cardOf(screen);

          /* Arriving: low, lying back, a little small, coming up to
             flat and full size by the time its screen fills the view.

             A long way down and a long range to climb it — the rise
             starts the moment the screen's top crosses the bottom
             edge, so it is a slow arrival rather than a pop. The
             first card passes in front of the hero on the way, which
             is what joins the two into one move: later in the
             document, same paint level, so it is simply on top.

             On a phone it keeps the rise and the scale and drops the
             rotation, which at that width is mostly distortion. */
          gsap.fromTo(
            card,
            {
              y: wide ? 150 : 56,
              scale: wide ? 0.92 : 0.97,
              rotateX: wide ? ARC_IN : 0,
              transformPerspective: PERSPECTIVE,
              transformOrigin: '50% 100%',
            },
            {
              y: 0,
              scale: 1,
              rotateX: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: screen,
                start: 'top bottom',
                end: 'top top',
                scrub: SCRUB,
              },
            },
          );

          /* Leaving: as the next screen climbs, this card tips back
             from its top edge and sinks away behind it.

             Only where there is a next card to hand over to — the
             last one arrives and stays. And only on a wide screen:
             below that the cards are not stacked, so there is nothing
             to hand over and a card tipping away would just be a card
             you scrolled past misbehaving. */
          const next = screens[i + 1];
          if (!wide || !next) return;

          gsap.fromTo(
            card,
            {
              y: 0,
              scale: 1,
              rotateX: 0,
              opacity: 1,
              transformPerspective: PERSPECTIVE,
              transformOrigin: '50% 0%',
            },
            {
              /* Sinking a little as it tips, not pushed down the way
                 the hero is. The hero has to resist a scroll that
                 would otherwise carry it off; a pinned card is not
                 going anywhere, so a large y would only drag it off
                 centre while it turned. */
              y: 30,
              scale: 0.88,
              rotateX: ARC_OUT,
              /* Not to nothing. The card behind is exactly the size
                 and place of the card in front, so a trace of it left
                 showing is what gives the stack its depth. */
              opacity: 0.15,
              ease: 'none',
              immediateRender: false,
              scrollTrigger: {
                trigger: next,
                start: 'top bottom',
                end: 'top top',
                scrub: SCRUB,
              },
            },
          );
        });

        /* Settle on a card, never in the gap beside one.

           Every card is a sticky 100svh section, so the deck's scroll
           range divides evenly: with n cards there are n resting
           places at progress 0, 1/(n-1), … 1, and each one is the
           instant a card's arc in has finished and its arc out has
           not started. Snapping on progress is what makes this work
           at all — CSS scroll-snap reads a sticky box's snap area at
           its stuck position, so all n points pile up on whichever
           card is currently pinned and a scroll two screens down is
           hauled back to the first.

           delay waits for the scroll to actually be over, so it
           finishes a stop you had already made instead of grabbing
           the wheel mid-flick. The duration is short and capped:
           long enough to read as a settle, too short to feel like
           the page is steering. */
        if (wide && deckEl && screens.length > 1) {
          ScrollTrigger.create({
            trigger: deckEl,
            start: 'top top',
            end: 'bottom bottom',
            snap: {
              snapTo: 1 / (screens.length - 1),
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
  }, [hero, deck]);

  return null;
}
