'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * PageWrapper — full-screen loader overlay → hero entrance.
 *
 * Animation sequence (full motion):
 *  1. Glass water droplet falls from above center
 *  2. Droplet hits surface, squashes, disappears
 *  3. Concentric ripple rings spread outward
 *  4. Ripple expanding clip-path reveals the w0 logo
 *  5. Logo holds briefly, loader fades out
 *  6. Fires 'w0rapit:loaded' — Hero's entrance animation listens for this
 *
 * Reduced motion: logo shown immediately, brief hold, fade out.
 */
export default function PageWrapper({ children }) {
  const prefersReduced = useReducedMotion();
  const loaderRef      = useRef(null);

  useEffect(() => {
    const loader = loaderRef.current;
    if (!loader) return;

    document.body.style.overflow = 'hidden';

    let finished = false;
    let safetyId = 0;
    const done = () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(safetyId);
      document.body.style.overflow = '';
      loader.style.visibility    = 'hidden';
      loader.style.pointerEvents = 'none';
      window.__w0rapitLoaded = true;
      window.dispatchEvent(new CustomEvent('w0rapit:loaded'));
    };

    if (prefersReduced) {
      // Reveal logo immediately, hold 700ms, then fade
      const logoEl = loader.querySelector('[data-loader-logo]');
      if (logoEl) logoEl.style.clipPath = 'circle(200px at 50% 50%)';
      const timers = [];
      timers.push(setTimeout(() => {
        loader.style.transition = 'opacity 0.45s ease';
        loader.style.opacity    = '0';
        timers.push(setTimeout(done, 470));
      }, 700));
      return () => {
        timers.forEach(clearTimeout);
        document.body.style.overflow = '';
      };
    }

    let cleanup = () => {};
    let cancelled = false;
    // Safety net: never leave the page stuck behind this full-screen,
    // scroll-locking loader if the GSAP chunk fails to load or run —
    // flaky mobile network, blocked request, slow low-end CPU parse.
    // Same class of risk Hero's own fallback timeout guards against,
    // just applied here where scrolling is actually blocked.
    safetyId = window.setTimeout(done, 6000);

    (async () => {
      try {
        const { runLoader } = await import('../../styles/motion/presets');
        if (cancelled) return;
        cleanup = await runLoader(loader, { onComplete: done });
      } catch {
        done();
      }
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(safetyId);
      cleanup();
      document.body.style.overflow = '';
    };
  }, [prefersReduced]);

  return (
    <>
      {/* ── Loader overlay ───────────────────────────────────────── */}
      <div
        ref={loaderRef}
        data-loader=""
        className="loader"
        role="progressbar"
        aria-label="Loading w0rapit portfolio"
        aria-valuetext="Loading"
      >
        <div className="loader__scene">

          {/* 1. Water droplet — GSAP animates xPercent/yPercent/y/scale */}
          <div className="loader__drop" data-loader-drop="" aria-hidden="true">
            <svg
              className="loader__drop-svg"
              viewBox="0 0 24 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Main body — teardrop; tip at top (y≈2), base at bottom (y≈30) */}
              <path
                className="loader__drop-body"
                d="M12,2 C12,2 5,13 5,20 C5,26 8,30 12,30 C16,30 19,26 19,20 C19,13 12,2 12,2 Z"
              />
              {/* Refraction glint — elongated oval at upper-left interior */}
              <ellipse
                className="loader__drop-glint"
                cx="9" cy="16" rx="1.1" ry="3.4"
                transform="rotate(-20 9 16)"
              />
              {/* Specular point — small bright highlight upper-right */}
              <circle className="loader__drop-spec" cx="15.5" cy="10" r="1.1" />
            </svg>
          </div>

          {/* 2. Ripple rings — SVG origin (0,0) = element center */}
          <svg
            className="loader__ripple"
            viewBox="-160 -160 320 320"
            aria-hidden="true"
          >
            <circle className="loader__ring" data-loader-ring="1" cx="0" cy="0" r="0" />
            <circle className="loader__ring" data-loader-ring="2" cx="0" cy="0" r="0" />
            <circle className="loader__ring" data-loader-ring="3" cx="0" cy="0" r="0" />
          </svg>

          {/* 3. Logo — clip-path expands from center in sync with ripple */}
          <div className="loader__logo" data-loader-logo="" aria-hidden="true">
            <svg viewBox="0 0 49 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15.4464 10.0805H19.0572L16.1211 22.8643C16.0117 23.3628 15.9205 23.8187 15.8476 24.232C15.7746 24.6333 15.7382 24.9919 15.7382 25.308C15.7382 25.8429 15.8597 26.2441 16.1029 26.5116C16.3582 26.7669 16.7777 26.8946 17.3612 26.8946C18.0664 26.8946 18.7533 26.7061 19.422 26.3293C20.1028 25.9402 20.7472 25.4174 21.355 24.7609C21.9629 24.1044 22.4979 23.3506 22.9599 22.4996C23.4219 21.6485 23.7866 20.7489 24.0541 19.8006C24.3215 18.8523 24.4553 17.91 24.4553 16.9739C24.4553 16.0985 24.3094 15.4299 24.0176 14.9679C23.7258 14.5059 23.3854 14.1351 22.9963 13.8554C22.6073 13.5758 22.2669 13.284 21.9751 12.9801C21.6833 12.6761 21.5374 12.2506 21.5374 11.7035C21.5374 11.1443 21.7137 10.6701 22.0663 10.2811C22.4188 9.89201 22.9295 9.69749 23.5981 9.69749C24.1088 9.69749 24.5464 9.82515 24.9112 10.0805C25.2759 10.3358 25.5495 10.7431 25.7318 11.3023C25.9263 11.8494 26.0236 12.5606 26.0236 13.436C26.0236 15.0894 25.8108 16.6943 25.3853 18.2504C24.972 19.7945 24.4066 21.223 23.6893 22.536C22.9842 23.8491 22.1757 25.0041 21.2639 26.001C20.3642 26.9979 19.4159 27.776 18.4189 28.3353C17.4342 28.8824 16.4676 29.1559 15.5193 29.1559C14.3643 29.1559 13.4829 28.9067 12.875 28.4082C12.2671 27.8976 11.9632 27.1317 11.9632 26.1104C11.9632 25.7943 11.9936 25.46 12.0544 25.1074C12.1152 24.7548 12.2003 24.3719 12.3097 23.9585L13.3857 20.0012H13.5133C12.9419 21.6181 12.3097 23.0041 11.6167 24.1591C10.9237 25.3141 10.1942 26.2624 9.42831 27.004C8.67453 27.7456 7.91468 28.2927 7.14874 28.6453C6.39496 28.9857 5.67158 29.1559 4.97859 29.1559C3.90871 29.1559 3.08806 28.9006 2.51665 28.39C1.94524 27.8794 1.65953 27.0891 1.65953 26.0192C1.65953 25.1196 1.86013 24.0497 2.26134 22.8096L5.25214 13.3813C5.33724 13.126 5.35548 12.9193 5.30685 12.7612C5.27037 12.591 5.14272 12.5059 4.92388 12.5059C4.65641 12.5059 4.30383 12.6457 3.86616 12.9254C3.42848 13.1928 2.9057 13.7035 2.29781 14.4572C1.70208 15.1989 1.00909 16.2748 0.218839 17.6851L0 17.5939C0.632202 16.0985 1.23401 14.8463 1.80542 13.8372C2.38899 12.8159 2.96648 12.0014 3.5379 11.3935C4.12147 10.7856 4.72935 10.354 5.36156 10.0987C5.99376 9.83122 6.67459 9.69749 7.40405 9.69749C7.73231 9.69749 8.0241 9.71573 8.27941 9.7522C8.54688 9.78867 8.80827 9.8373 9.06358 9.89809C9.31889 9.95888 9.59244 10.0379 9.88423 10.1352L6.07278 22.4084C5.85394 23.1135 5.68981 23.7153 5.58039 24.2138C5.48313 24.7123 5.4345 25.1317 5.4345 25.4721C5.4345 26.0192 5.56216 26.3961 5.81747 26.6028C6.07278 26.7973 6.43751 26.8946 6.91166 26.8946C7.62897 26.8946 8.4253 26.5481 9.30066 25.8551C10.176 25.1621 11.0149 24.1226 11.8173 22.7366C12.6197 21.3385 13.2641 19.5817 13.7504 17.4663L15.4464 10.0805Z" />
              <path d="M31.967 23.0734C31.967 24.7147 32.192 25.9852 32.6418 26.8848C33.1038 27.7723 33.8089 28.2161 34.7572 28.2161C35.6691 28.2161 36.5627 27.9061 37.438 27.286C38.3134 26.666 39.1401 25.8271 39.9182 24.7694C40.7084 23.7117 41.4257 22.5081 42.0701 21.1585C42.7266 19.809 43.292 18.3927 43.7661 16.9094C44.2403 15.414 44.605 13.9247 44.8603 12.4415C45.1278 10.9582 45.2615 9.56616 45.2615 8.26528C45.2615 6.62399 45.0305 5.35959 44.5685 4.47207C44.1187 3.5724 43.4196 3.12256 42.4713 3.12256C41.5595 3.12256 40.6659 3.43259 39.7905 4.05263C38.9152 4.67267 38.0824 5.51156 37.2921 6.56928C36.514 7.627 35.7967 8.83062 35.1402 10.1801C34.4958 11.5296 33.9366 12.9521 33.4624 14.4475C32.9883 15.9307 32.6175 17.414 32.35 18.8972C32.0947 20.3805 31.967 21.7725 31.967 23.0734ZM42.5078 2.22897C43.8451 2.22897 44.994 2.55723 45.9545 3.21375C46.9271 3.87026 47.6748 4.81249 48.1976 6.04042C48.7325 7.26835 49 8.73335 49 10.4354C49 12.1375 48.7812 13.87 48.3435 15.6329C47.9058 17.3957 47.2736 19.0796 46.4469 20.6844C45.6323 22.2892 44.6354 23.7299 43.4561 25.0065C42.2889 26.2709 40.9698 27.2739 39.4987 28.0155C38.0277 28.745 36.435 29.1097 34.7208 29.1097C33.3956 29.1097 32.2467 28.7814 31.274 28.1249C30.3014 27.4562 29.5476 26.514 29.0127 25.2983C28.4899 24.0703 28.2285 22.6053 28.2285 20.9032C28.2285 19.2012 28.4474 17.4687 28.8851 15.7058C29.3349 13.9429 29.9671 12.2591 30.7817 10.6543C31.6084 9.04945 32.6053 7.61484 33.7725 6.35044C34.9396 5.07388 36.2587 4.07087 37.7298 3.3414C39.2009 2.59978 40.7935 2.22897 42.5078 2.22897Z" />
              <path fillOpacity={0.5} d="M15.8066 0.00361899C20.4958 0.128902 24.3396 3.47992 25.2717 7.87547C22.904 5.40872 19.6021 3.83657 15.9141 3.73803C11.9495 3.63211 8.33946 5.25038 5.80246 7.91123C6.76336 3.28855 10.9206 -0.126922 15.8066 0.00361899Z" />
            </svg>
          </div>

        </div>
      </div>

      {/* Page content */}
      {children}
    </>
  );
}
