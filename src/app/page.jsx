import { generateMeta } from '../lib/seo';
import { PROJECTS, getProjectSectionId } from '../lib/projects';
import Hero from '../components/identity/Hero';
import ProjectCard from '../components/showcase/ProjectCard';
import ProjectProgress from '../components/showcase/ProjectProgress';
import ProjectSnap from '../components/showcase/ProjectSnap';
import AllProjectsButton from '../components/showcase/AllProjectsButton';
import ContactSection from '../components/narrative/ContactSection';
import StackedReveal from '../components/layout/StackedReveal';
import WaterBackground from '../components/identity/WaterBackground';

export const metadata = generateMeta({
  title: 'w0rapit | design',
  path: '/',
});

const HOME_PROJECTS = PROJECTS.filter((p) => p.showOnHome);

export default function HomePage() {
  return (
    <>
      {/* ONE shared water canvas, fixed behind the whole page (Hero,
          Projects, Contact, Footer) — replaces the old per-section
          HomeAtmosphere/WaterBackground instances. Mounted once here so
          it never unmounts/remounts while scrolling: no restarts, no
          seams, no per-section opacity. */}
      <WaterBackground fixed />

      {/* ── HERO ── */}
      <Hero firstProjectId={getProjectSectionId(HOME_PROJECTS[0].slug)} />

      {/* ── WORK → CONTACT (layered reveal) ── */}
      <AllProjectsButton />
      <ProjectSnap projects={HOME_PROJECTS} />
      <StackedReveal>
        <section className="section work" id="work" aria-label="Selected Work">
          <div className="wrap wrap--projects">
            <div className="proj-list">
              {HOME_PROJECTS.map((project, i) => (
                <ProjectCard key={project.slug} {...project} featured={i === 0} />
              ))}
            </div>
          </div>
          <ProjectProgress projects={HOME_PROJECTS} />
        </section>

        <ContactSection variant="home" />
      </StackedReveal>
    </>
  );
}
