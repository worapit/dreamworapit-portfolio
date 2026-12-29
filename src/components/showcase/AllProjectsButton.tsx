'use client';

import { useEffect, useState } from 'react';
import Button from '@/components/ui/Button';

export type AllProjectsButtonProps = {
  /** Shows once this element has reached the viewport. */
  fromId: string;
  /** Hides again once this one reaches the viewport. */
  untilId: string;
};

/**
 * The floating "All Projects" button on Home.
 *
 * It is not in the hero any more: it appears at the first project
 * card, follows you down the list, and goes away when the contact
 * card arrives — there is no point offering "see everything" once
 * you are at the end.
 *
 * Live rects on scroll rather than IntersectionObserver. The
 * observer reports the rect as it was at the moment of crossing, and
 * that snapshot is stale by the time you scroll back up, which left
 * the button showing over the hero.
 */
export default function AllProjectsButton({ fromId, untilId }: AllProjectsButtonProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const from = document.getElementById(fromId);
    const until = document.getElementById(untilId);
    if (!from || !until) return;

    let queued = false;
    const measure = () => {
      queued = false;
      const vh = window.innerHeight;
      const started = from.getBoundingClientRect().top < vh;
      const ended = until.getBoundingClientRect().top < vh;
      setShow(started && !ended);
    };
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [fromId, untilId]);

  return (
    <div className={`all-projects ${show ? '' : 'all-projects--hidden'}`.trim()}>
      <Button href="/work" variant="outline" size="md">
        All Projects →
      </Button>
    </div>
  );
}
