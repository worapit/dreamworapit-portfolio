import MediaPlaceholder from '../ui/MediaPlaceholder';
import ContactSection from '../narrative/ContactSection';
import CaseStudyHero from './CaseStudyHero';
import MyStockPageMotion from './MyStockPageMotion';
import MoreProjects from './MoreProjects';
import CaseStudySectionProgress from './CaseStudySectionProgress';

/**
 * MyStock-only case study — the same shared CaseStudyHero, meta-card
 * row, and section-progress indicator every other /work/[slug] page
 * uses, plus extra mockup sections (Design System, Final Experience)
 * on top of the shared PROJECTS data. Navbar/Footer come from the root
 * layout, untouched; ContactSection here is the same `variant="compact"`
 * call every other project page already makes.
 */
export default function MyStockCaseStudy({ project }) {
  const {
    slug, title, category, year, tools,
    headline, shortDesc, overview, challenge, result, process,
  } = project;

  const progressSections = [
    { id: 'overview',  label: 'Overview' },
    { id: 'challenge', label: 'The Challenge' },
    { id: 'result',    label: 'The Result' },
    ...(process?.length > 0 ? [{ id: 'process', label: 'Process' }] : []),
    { id: 'design-system',    label: 'Design System' },
    { id: 'final-experience', label: 'Final Experience' },
  ];

  return (
    <div>
      {/* No .pg-top wrapper here — CaseStudyHero already applies
          padding-top:var(--nav-total-h) itself (useScrollExpandHero),
          the same pattern every other /work/[slug] hero uses. Adding
          .pg-top on top would double that spacing. */}
      <MyStockPageMotion />

      <CaseStudyHero title={title} category={category} headline={headline} />

      <div className="wrap wrap--reading case-study__content">

        {/* Meta row — Timeline/Tools, same two cards as every other
            project page. */}
        <div className="case-study-meta">
          {[
            { label: 'Timeline', value: year },
            { label: 'Tools', value: (tools ?? []).join(', ') },
          ].map(({ label, value }) => (
            <div key={label} className="case-study-meta__card">
              <p className="case-study-meta__label">{label}</p>
              <p className="case-study-meta__value">{value}</p>
            </div>
          ))}
        </div>

        {/* Short description — MyStock-only extra intro line ahead of
            the shared Overview/Challenge/Result body. The full headline
            sentence already runs big in the hero above, so this is
            only the supporting description, not a repeat of it. */}
        <p className="mystock-desc">{shortDesc}</p>

        <section aria-labelledby="overview" className="case-study__section">
          <h2 id="overview" className="case-study__section-title">Overview</h2>
          <p className="case-study__section-body">{overview}</p>
          <div className="case-study__mock">
            <MediaPlaceholder label="MYSTOCK OVERVIEW" ratio="16 / 9" size={36} />
          </div>
        </section>

        <section aria-labelledby="challenge" className="case-study__section">
          <h2 id="challenge" className="case-study__section-title">The Challenge</h2>
          <p className="case-study__section-body">{challenge}</p>
          <div className="case-study__mock-grid">
            <MediaPlaceholder label="CREATE POST FLOW" ratio="4 / 3" size={32} />
            <MediaPlaceholder label="EDIT POST FLOW" ratio="4 / 3" size={32} />
          </div>
        </section>

        <section aria-labelledby="result" className="case-study__section">
          <h2 id="result" className="case-study__section-title">The Result</h2>
          <p className="case-study__section-body">{result}</p>
          <div className="case-study__mock">
            <MediaPlaceholder label="CHANGE POST TYPE" ratio="16 / 9" size={36} />
          </div>
        </section>

        {process?.length > 0 && (
          <section aria-labelledby="process" className="case-study__process">
            <h2 id="process" className="case-study__process-title">Process</h2>
            <ol className="case-study__process-list">
              {process.map((step, i) => (
                <li key={i} className="case-study__process-item">{step}</li>
              ))}
            </ol>
          </section>
        )}

        {/* Additional gray mockup sections — visual only, no new copy. */}
        <section aria-labelledby="design-system" className="case-study__section">
          <h2 id="design-system" className="case-study__section-title">Design System</h2>
          <div className="case-study__mock">
            <MediaPlaceholder label="DESIGN SYSTEM" ratio="16 / 9" size={36} />
          </div>
        </section>

        <section aria-labelledby="final-experience" className="case-study__section">
          <h2 id="final-experience" className="case-study__section-title">Final Experience</h2>
          <div className="case-study__mock-grid">
            <MediaPlaceholder label="CATEGORY IMAGE" ratio="4 / 3" size={32} />
            <MediaPlaceholder label="FINAL EXPERIENCE" ratio="4 / 3" size={32} />
          </div>
        </section>

      </div>

      <CaseStudySectionProgress sections={progressSections} />

      <MoreProjects currentProjectSlug={slug} />
      <ContactSection variant="compact" />
    </div>
  );
}
