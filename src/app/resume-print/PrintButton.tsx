'use client';

/**
 * Screen-only control on the resume page.
 *
 * It opens the browser's own print dialog, where "Save as PDF" is a
 * destination. That beats linking a pre-built file: the PDF always
 * matches whatever the page currently says, and the @page A4 rules
 * in resume-print.css decide the layout.
 */
export default function PrintButton() {
  return (
    <div className="resume-actions">
      <button type="button" className="resume-actions__btn" onClick={() => window.print()}>
        Download PDF
      </button>
      <span className="resume-actions__hint">
        Choose “Save as PDF” as the destination
      </span>
    </div>
  );
}
