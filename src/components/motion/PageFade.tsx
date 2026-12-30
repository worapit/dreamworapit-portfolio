'use client';

import { usePathname } from 'next/navigation';

/**
 * Fades each route in as it arrives.
 *
 * The key is the path, so React throws the old subtree away and builds
 * a new one, which restarts the CSS animation. No JS runs per frame and
 * there is no exit animation to co-ordinate — the App Router has
 * already swapped the tree by the time we could play one.
 *
 * Opacity only, deliberately. A transform here would make this div the
 * containing block for everything inside it, and the water canvas is a
 * position: fixed child of the page.
 */
export default function PageFade({ children }: { children: React.ReactNode }) {
  return (
    <div key={usePathname()} className="page-fade">
      {children}
    </div>
  );
}
