import type { Metadata } from 'next';
import WaterBackground from '@/components/identity/WaterBackground';
import Button from '@/components/ui/Button';

export const metadata: Metadata = {
  title: '404 — Page Not Found · w0rapit',
  description: 'The page you are looking for does not exist.',
};

/**
 * Words are the ones this page already carried. Only the styling is
 * new — the old markup was written against class names from before
 * the redesign (pg-top, btn--pr, btn-glass, notfound__bignum) and not
 * one of them survives in any stylesheet, so the page was rendering
 * as unstyled HTML.
 */
export default function NotFound() {
  return (
    <>
      <WaterBackground fixed />

      <div className="page page--notfound">
        <div className="wrap notfound">
          {/* Outlined rather than filled: at this size a solid 404
              would be the loudest thing on the site, and it is the
              least important thing on the page. */}
          <p className="notfound__num" aria-hidden="true">
            404
          </p>

          <header className="notfound__head">
            <p className="t-label-eyebrow page__eyebrow">Not Found</p>
            <h1 className="t-display-page">Page not found</h1>
            <p className="t-body-xl page__intro">
              The page you were looking for doesn&rsquo;t exist or has been moved.
            </p>
          </header>

          <div className="notfound__actions">
            <Button href="/" variant="strong" size="lg">
              Go Home
            </Button>
            <Button href="/work" variant="outline" size="lg">
              View Work
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
