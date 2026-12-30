'use client';

/**
 * Screen-only controls on the resume page. Never printed.
 *
 * Two different things, despite looking alike:
 *
 * - Print opens the browser's own dialog, which renders whatever the
 *   page currently says through the @page A4 rules in
 *   resume-print.css. Always current, never stale.
 *
 * - Download PDF serves public/worapit-resume.pdf, the file
 *   `npm run generate:resume` captures from this same route. It is a
 *   real file, so it survives being emailed on — but it is only as
 *   fresh as the last time that script ran. Re-run it after editing
 *   the content above.
 */
export default function PrintButton() {
  return (
    <div className="resume-actions">
      <div className="resume-actions__row">
        <a
          className="resume-actions__btn resume-actions__btn--strong"
          href="/worapit-resume.pdf"
          download="Worapitcha-Muangyot-Resume.pdf"
        >
          Download PDF
        </a>
        <button
          type="button"
          className="resume-actions__btn resume-actions__btn--outline"
          onClick={() => window.print()}
        >
          Print
        </button>
      </div>
      <span className="resume-actions__hint">
        Print offers &ldquo;Save as PDF&rdquo; too
      </span>
    </div>
  );
}
