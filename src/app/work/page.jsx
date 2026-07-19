import { generateMeta } from '../../lib/seo';
import { PROJECTS } from '../../lib/projects';
import WorkCard from '../../components/showcase/WorkCard';
import WorkPageMotion from '../../components/showcase/WorkPageMotion';
import ContactSection from '../../components/narrative/ContactSection';
import WaterBackground from '../../components/identity/WaterBackground';

export const metadata = generateMeta({
  title: 'Work — w0rapit',
  description: 'All case studies by Worapit — UX/UI Designer across PropTech, EdTech, SaaS, and more.',
  path: '/work',
});

const SECTIONS = [
  {
    id: 'product-work',
    eyebrow: 'Product Work',
    section: 'product',
  },
  {
    id: 'case-studies',
    eyebrow: 'Case Studies',
    section: 'case-study',
  },
];

export default function WorkPage() {
  return (
    <main className="pg-top">
      {/* Same shared, continuous water canvas as Home/About — fixed
          behind the whole page, never unmounted while scrolling.
          hasSharedWater on ContactSection below stops it from mounting
          a second, redundant local canvas + render loop. */}
      <WaterBackground fixed />
      <WorkPageMotion />
      <div className="wrap">
        <div className="work-pg">

          <header className="work-pg__hd">
            <p className="eyebrow" aria-hidden="true">Work</p>
            <h1 className="work-pg__title">
              A collection of real products.
            </h1>
          </header>

          {/* ── Sections — Product Work, then Case Studies. No tabs; both
              render on the same page, separated by a divider carrying the
              next section's eyebrow label (before every section after the
              first). ── */}
          {SECTIONS.map(({ id, eyebrow, section }, i) => {
            const projects = PROJECTS.filter((p) => p.workSection === section);
            if (projects.length === 0) return null;

            return (
              <section key={id} id={id} className="work-section" aria-label={eyebrow}>
                {i > 0 && (
                  <div className="work-divider">
                    <span className="work-divider__label">{eyebrow}</span>
                  </div>
                )}

                <div className="work-grid">
                  {projects.map((project) => (
                    <WorkCard key={project.slug} {...project} />
                  ))}
                </div>
              </section>
            );
          })}

        </div>
      </div>

      <ContactSection variant="compact" hasSharedWater />
    </main>
  );
}
