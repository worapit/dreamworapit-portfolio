'use client';

import { useState } from 'react';

const TOTAL_FRAMES = 3;

/**
 * "Dream Archive" — an original fictional half-frame-camera-inspired
 * object, the About hero's visual centerpiece instead of a portrait.
 * Pure HTML/CSS + inline SVG glyphs (no image assets, no animation
 * library) — three gray placeholder "photos" the visitor can page
 * through with Previous/Next, exactly like paging through frames on a
 * film viewer.
 */
export default function DreamArchive() {
  const [index, setIndex] = useState(0);

  const go = (dir) => setIndex((i) => (i + dir + TOTAL_FRAMES) % TOTAL_FRAMES);
  const frame = String(index + 1).padStart(2, '0');

  return (
    <div className="dream-archive" role="group" aria-label="Dream Archive — visual memories device" aria-roledescription="carousel">
      <div className="dream-archive__top">
        <div className="dream-archive__lens" aria-hidden="true">
          <span className="dream-archive__lens-ring" />
          <span className="dream-archive__lens-glass" />
        </div>

        <div className="dream-archive__brand" aria-hidden="true">
          <span className="dream-archive__brand-title">Dream Archive</span>
          <span className="dream-archive__brand-sub">Visual Memories</span>
        </div>

        <span className="dream-archive__led" aria-hidden="true" />
      </div>

      <div className="dream-archive__body">
        <span className="dream-archive__viewer-label" aria-hidden="true">35mm Digital Viewer</span>

        <div className="dream-archive__screen">
          <span className="dream-archive__frame-index" aria-hidden="true">{frame}</span>

          <div
            className="dream-archive__track"
            style={{ transform: `translateX(-${index * (100 / TOTAL_FRAMES)}%)` }}
          >
            {Array.from({ length: TOTAL_FRAMES }, (_, i) => (
              <div
                className="dream-archive__frame"
                key={i}
                aria-hidden={i !== index}
              >
                <span className="dream-archive__frame-grain" aria-hidden="true" />
                <span className="dream-archive__frame-label">Photo {String(i + 1).padStart(2, '0')}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dream-archive__switch" aria-hidden="true">
          <span className="dream-archive__switch-knob" />
          <span className="dream-archive__switch-label">On</span>
          <span className="dream-archive__switch-label dream-archive__switch-label--off">Off</span>
        </div>

        <svg className="dream-archive__bolt" width="12" height="16" viewBox="0 0 12 16" fill="none" aria-hidden="true">
          <path d="M7 0 1 9h4l-2 7 7-10H6l1-6z" fill="currentColor" />
        </svg>
      </div>

      <div className="dream-archive__bottom">
        <span className="dream-archive__frame-count" aria-hidden="true">{frame} / {String(TOTAL_FRAMES).padStart(3, '0')}<br />Frame</span>

        <div className="dream-archive__controls">
          <button type="button" className="dream-archive__btn" onClick={() => go(-1)} aria-label="Previous photo">
            <svg width="8" height="13" viewBox="0 0 8 13" fill="none" aria-hidden="true">
              <path d="M7 1 1.5 6.5 7 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="dream-archive__dots" aria-hidden="true">
            {Array.from({ length: TOTAL_FRAMES }, (_, i) => (
              <span key={i} className={`dream-archive__dot${i === index ? ' dream-archive__dot--active' : ''}`} />
            ))}
          </div>

          <button type="button" className="dream-archive__btn" onClick={() => go(1)} aria-label="Next photo">
            <svg width="8" height="13" viewBox="0 0 8 13" fill="none" aria-hidden="true">
              <path d="M1 1 6.5 6.5 1 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <span className="dream-archive__collection" aria-hidden="true">Memories<br />Collection</span>
      </div>
    </div>
  );
}
