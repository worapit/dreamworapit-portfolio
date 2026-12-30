import Logo from '@/components/layout/Logo';

/**
 * Runs before paint, so the overlay is never shown and then yanked.
 * One visit, one intro: the second page you open in the same tab goes
 * straight to the site. sessionStorage rather than localStorage, so
 * coming back tomorrow plays it again — which is the point of it.
 */
export const INTRO_INIT_SCRIPT = `
(function(){try{
  if(sessionStorage.getItem('w0-intro')==='1'){
    document.documentElement.classList.add('intro-done');
  }else{
    sessionStorage.setItem('w0-intro','1');
  }
}catch(e){}})();
`;

/**
 * The opening: a drop falls, the rings it throws off spread and fade,
 * the logo rises out of them, and the whole thing lifts away.
 *
 * Entirely CSS. No state, no effect, no 'use client' — the markup is
 * in the first HTML response and the animation is running before React
 * hydrates, which is why there is no flash of the page underneath. It
 * also means it ends on its own: the last keyframe leaves it
 * visibility: hidden with animation-fill-mode: forwards, so nothing
 * has to come along and take it down.
 *
 * It is aria-hidden and it is not in the tab order. A screen reader
 * starts on the skip link as if none of this were here.
 */
export default function SiteIntro() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro__stage">
        {/* Three, staggered — one ring reads as a pulse, three read
            as something having landed in water. */}
        <span className="intro__ring" />
        <span className="intro__ring" />
        <span className="intro__ring" />
        <span className="intro__drop" />
        <span className="intro__logo">
          <Logo />
        </span>
      </div>
    </div>
  );
}
