/**
 * Reusable gray "no image yet" mock — same icon/label language as
 * ProjectPlaceholder (Work), generalized with a configurable label and
 * aspect ratio so every future-image spot (About page portrait,
 * process shot, playground/outside-of-work mocks, and
 * anywhere else later) comes from one component instead of a
 * hand-rolled div per spot. Shares --c-placeholder-bg/fg with
 * .proj-placeholder, so every "no image yet" area site-wide reads as
 * one consistent gray, not a one-off color.
 */
export default function MediaPlaceholder({ label, ratio = '4 / 5', size = 26, className = '' }) {
  return (
    <div
      className={`media-placeholder ${className}`.trim()}
      style={{ aspectRatio: ratio }}
      aria-hidden="true"
    >
      {/* Inner wrapper — lets scroll motion translate the icon/label
          independently of the card's own border/background (used for
          About's card-internal parallax); a plain flex box otherwise,
          so nothing changes for callers that don't animate it. */}
      <div className="media-placeholder__content">
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="2" y="5" width="28" height="22" rx="3" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="10" cy="13" r="2.5" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M2 22l7-6 5 5 4.5-6L28 22"
            stroke="currentColor" strokeWidth="1.4"
            strokeLinejoin="round" strokeLinecap="round"
          />
        </svg>
        {label && <span className="media-placeholder__label">{label}</span>}
      </div>
      {/* Overlay — transparent by default (no-op for every other caller);
          About's motion fades this from opaque to transparent as each
          card reveals, for the "film developing" effect. */}
      <span className="media-placeholder__overlay" aria-hidden="true" />
    </div>
  );
}
