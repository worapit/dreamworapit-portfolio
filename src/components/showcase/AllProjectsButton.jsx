'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function AllProjectsButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Observe the single .proj-list wrapper around ALL featured cards,
    // not each .proj-section individually. Watching 5 separate cards via
    // `entries.some(e => e.isIntersecting)` is fragile: a callback batch
    // only contains entries whose status just changed, so if "card N
    // leaving" and "card N+1 entering" land in two separate batches
    // (common transitioning between adjacent full-viewport sections),
    // there's a frame where the lone entry says isIntersecting:false and
    // the button incorrectly flickers hidden — the exact "disappears and
    // reappears around project 4 or 5" bug. .proj-list is one continuous
    // box spanning card 1's top to the last card's bottom, so it never
    // has a leave/enter gap while scrolling through the middle.
    const wrapper = document.querySelector('.proj-list');
    const contact = document.getElementById('contact');
    const hero    = document.getElementById('home');
    if (!wrapper) return;

    let workVisible    = false;
    let contactVisible = false;
    let heroVisible    = true; // assume visible until first observer fire

    const update = () => setVisible(workVisible && !contactVisible && !heroVisible);

    const workObs    = new IntersectionObserver(([e]) => { workVisible    = e.isIntersecting; update(); }, { threshold: 0 });
    const contactObs = new IntersectionObserver(([e]) => { contactVisible = e.isIntersecting; update(); }, { threshold: 0 });
    const heroObs    = new IntersectionObserver(([e]) => { heroVisible    = e.isIntersecting; update(); }, { threshold: 0 });

    workObs.observe(wrapper);
    if (contact) contactObs.observe(contact);
    if (hero)    heroObs.observe(hero);

    return () => { workObs.disconnect(); contactObs.disconnect(); heroObs.disconnect(); };
  }, []);

  return (
    <div
      className={`all-projects-btn${visible ? ' all-projects-btn--visible' : ''}`}
      aria-hidden={!visible}
    >
      <Link href="/work" tabIndex={visible ? 0 : -1} className="btn btn--out btn--sm">
        All Projects&nbsp;→
      </Link>
    </div>
  );
}
