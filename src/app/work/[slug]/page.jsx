import { notFound } from 'next/navigation';
import { getProject, getAllSlugs } from '../../../lib/projects';
import { generateMeta } from '../../../lib/seo';
import { projectSchema } from '../../../lib/jsonld';
import ContactSection from '../../../components/narrative/ContactSection';
import MyStockCaseStudy from '../../../components/showcase/MyStockCaseStudy';
import MoreProjects from '../../../components/showcase/MoreProjects';
import CaseStudyHero from '../../../components/showcase/CaseStudyHero';
import CaseStudySectionProgress from '../../../components/showcase/CaseStudySectionProgress';
import MediaPlaceholder from '../../../components/ui/MediaPlaceholder';

/** Pre-render all known project slugs at build time */
export function generateStaticParams() {
  return getAllSlugs();
}

/** Per-page metadata */
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return generateMeta({
    title: `${project.title} — w0rapit`,
    description: project.shortDesc,
    path: `/work/${slug}`,
  });
}

export default async function CaseStudyPage({ params }) {
  const { slug: paramSlug } = await params;
  const project = getProject(paramSlug);
  if (!project) notFound();

  // MyStock only: scroll-expanding hero + wider editorial layout. Every
  // other project keeps the plain template below, unchanged.
  if (project.slug === 'mystock') {
    return <MyStockCaseStudy project={project} />;
  }

  const { title, category, year, tools,
          overview, challenge, process, result, slug,
          headline, shortDesc } = project;

  const SECTIONS = [
    { id: 'overview',  label: 'Overview',      content: overview,  mock: 'single' },
    { id: 'challenge', label: 'The Challenge', content: challenge, mock: 'grid' },
    { id: 'result',    label: 'The Result',    content: result,    mock: 'single' },
  ];
  const progressSections = [
    ...SECTIONS.map(({ id, label }) => ({ id, label })),
    ...(process?.length > 0 ? [{ id: 'process', label: 'Process' }] : []),
  ];

  return (
    <div>
      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectSchema({
            name: title,
            description: overview,
            url: `https://w0rapit.com/work/${slug}`,
            datePublished: `${year}-01-01`,
          })),
        }}
      />

      {/* Scroll-expanding hero — no .pg-top wrapper here, same as
          MyStockCaseStudy: the hero applies its own nav clearance. */}
      <CaseStudyHero title={title} category={category} headline={headline || shortDesc} />

      {/* Content */}
      <div className="wrap wrap--reading case-study__content">

        {/* Meta row — Timeline/Tools */}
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

        {/* Body sections — each with a gray mockup image, same
            treatment MyStock's own sections use. */}
        {SECTIONS.map(({ id, label, content, mock }) => (
          <section key={id} aria-labelledby={id} className="case-study__section">
            <h2 id={id} className="case-study__section-title">{label}</h2>
            <p className="case-study__section-body">{content}</p>
            {mock === 'single' && (
              <div className="case-study__mock">
                <MediaPlaceholder label={label.toUpperCase()} ratio="16 / 9" size={36} />
              </div>
            )}
            {mock === 'grid' && (
              <div className="case-study__mock-grid">
                <MediaPlaceholder label="PROJECT SCREENSHOT" ratio="4 / 3" size={32} />
                <MediaPlaceholder label="PROJECT SCREENSHOT" ratio="4 / 3" size={32} />
              </div>
            )}
          </section>
        ))}

        {/* Process */}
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

      </div>

      <CaseStudySectionProgress sections={progressSections} />

      <MoreProjects currentProjectSlug={slug} />
      <ContactSection variant="compact" />
    </div>
  );
}
