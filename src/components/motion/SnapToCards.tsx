'use client';

import { useEffect } from 'react';

/* How still the page has to be before the scroll counts as over. Short
   enough to feel like part of the same gesture, long enough that it
   does not fire between two flicks of a wheel. */
const SETTLE_MS = 140;

/* Close enough. Without this the page would keep nudging itself over
   the last half-pixel, and the correction that follows our own scroll
   would start another one. */
const DEAD_ZONE = 8;

type Props = {
  /** The list whose children are the cards. */
  cards: string;
};

/**
 * Come to rest on a card, not in the gap between two.
 *
 * Stop scrolling anywhere inside the project list and the nearest card
 * is brought to the middle of the screen.
 *
 * Why this is not CSS. `scroll-snap-type: proximity` has a reach of
 * its own that cannot be tuned, and these cards are 800px apart:
 * stopping mid-gap left the page 296px from one card and 383px from
 * another with no snap at all. `mandatory` has no range — it owns the
 * whole document, so every scroll came back to the first card and the
 * footer could not be reached. Both measured.
 *
 * The range is the point of this. It runs from the first card centred
 * to the last card centred, and outside it nothing happens at all —
 * scroll up from the first card and the hero is yours, scroll down
 * past the last and so are the contact card and the footer. A snap
 * that follows you out of its own section is just a page that will
 * not let go.
 */
export default function SnapToCards({ cards }: Props) {
  useEffect(() => {
    /* Below 768 the cards are nearly a screen tall each, so there is
       no gap to be stranded in, and a programmatic scroll landing in
       the middle of a touch gesture fights the finger. Reduced motion
       opts out of being moved anywhere it did not ask to go. */
    const allowed = window.matchMedia(
      '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
    );

    let timer: number | undefined;

    /* Layout position, summed up the offsetParent chain.

       Not getBoundingClientRect: a card that is still fading up has a
       24px transform on it, and a rect includes that. Measuring one
       mid-reveal put every rest point 24px low, so the page settled
       just short of centre every time. offsetTop is the card's place
       in the layout and ignores transforms entirely. */
    const docTop = (el: HTMLElement) => {
      let y = 0;
      let node: HTMLElement | null = el;
      while (node) {
        y += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
      return y;
    };

    /** Where the page would have to be for each card to sit centred. */
    const restPoints = () => {
      const list = document.querySelector(cards);
      if (!list) return [];
      return Array.from(list.children).map((el) => {
        const card = el as HTMLElement;
        return docTop(card) + card.offsetHeight / 2 - window.innerHeight / 2;
      });
    };

    const settle = () => {
      if (!allowed.matches) return;

      const points = restPoints();
      if (points.length < 2) return;

      const y = window.scrollY;
      const first = points[0];
      const last = points[points.length - 1];

      // Above the first card or below the last, the page is not ours.
      if (y <= first || y >= last) return;

      const target = points.reduce((a, c) => (Math.abs(c - y) < Math.abs(a - y) ? c : a));

      /* Also what stops this running away with itself: the scroll we
         are about to start settles here, and the next check finds it
         already close enough to leave alone. */
      if (Math.abs(target - y) < DEAD_ZONE) return;

      window.scrollTo({ top: target, behavior: 'smooth' });
    };

    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, SETTLE_MS);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timer);
    };
  }, [cards]);

  return null;
}
