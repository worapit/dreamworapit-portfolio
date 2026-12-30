import type { Metadata } from 'next';
import WaterBackground from '@/components/identity/WaterBackground';
import ContactCard from '@/components/ui/ContactCard';
import Reveal from '@/components/motion/Reveal';
import ImageTile from '@/components/ui/ImageTile';
import ProjectCard from '@/components/showcase/ProjectCard';
import { WORK_PAGE, WORK_PROJECTS, CONTACT } from '@/content/work';

export const metadata: Metadata = {
  title: 'Work — w0rapit',
  description:
    "A little collection of challenges, ideas, and things I've helped bring to life.",
};

export default function WorkPage() {
  return (
    <>
      <WaterBackground fixed />

      <div className="page page--work">
        <div className="wrap">
          <header className="page__head">
            <p className="t-label-eyebrow page__eyebrow">{WORK_PAGE.eyebrow}</p>
            <h1 className="t-display-page">
              <em>{WORK_PAGE.headingItalic}</em>
              {WORK_PAGE.headingRest}
            </h1>
            <p className="t-body-xl page__intro">{WORK_PAGE.intro}</p>
          </header>

          {/* The "Professional Work" heading was dropped on request.
              The section keeps the name for screen readers, which
              would otherwise reach an unlabelled group of cards. */}
          <section className="work__section" aria-label={WORK_PAGE.sectionLabel}>
            <Reveal className="work__grid" stagger={0.1}>
              {WORK_PROJECTS.map((p) => (
                <ProjectCard
                  key={p.title}
                  {...p}
                  media={<ImageTile label={`${p.title} cover`} ratio="4 / 5" />}
                />
              ))}
            </Reveal>
          </section>

          <Reveal className="page__contact">
            <ContactCard
              size="compact"
              status={CONTACT.status}
              action={CONTACT.action}
              heading={
                <>
                  Let&rsquo;s build something
                  <br />
                  <em>meaningful together.</em>
                </>
              }
            />
          </Reveal>
        </div>
      </div>
    </>
  );
}
