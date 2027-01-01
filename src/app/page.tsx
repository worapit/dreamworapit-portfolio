import type { Metadata } from 'next';
import {
  ArrowUpRight,
  CaretDoubleDown,
  Image as ImageIcon,
} from '@phosphor-icons/react/dist/ssr';
import WaterBackground from '@/components/identity/WaterBackground';
import Button from '@/components/ui/Button';
import StatusPill from '@/components/ui/StatusPill';
import ImageTile from '@/components/ui/ImageTile';
import ContactCard from '@/components/ui/ContactCard';
import Reveal from '@/components/motion/Reveal';
import HeroCinema from '@/components/motion/HeroCinema';
import FeaturedProjectCard from '@/components/showcase/FeaturedProjectCard';
import ProgressIndicator from '@/components/showcase/ProgressIndicator';
import AllProjectsButton from '@/components/showcase/AllProjectsButton';
import { CONTACT } from '@/content/work';

/** Anchor id for a project, derived from its route so the two agree. */
const sectionId = (href: string) => `project-${href.split('/').pop()}`;

export const metadata: Metadata = {
  title: 'w0rapit — UX/UI Designer',
  description:
    'Worapit M. turns complex workflows into products that feel natural. PropTech, education and design systems.',
};

/* Words and order are exactly as they appear in the Home frame.
   The Design System card carrying the AI Search sentence is a known
   content question — see CONTENT-TODO.md, item 2. */
const FEATURED = [
  {
    meta: 'Livinginsider | Create/Edit Post',
    title: 'Making a complex listing flow manageable, backed by a shared design system.',
    href: '/work/create-edit-post',
    cover: 'Create/Edit Post cover',
  },
  {
    meta: 'Livinginsider | Design System',
    title: 'Exploring how people search and get help through AI.',
    href: '/work/design-system',
    cover: 'Design System cover',
  },
  {
    meta: 'Livinginsider | Credit & Package',
    title: 'Making credits and packages clear for users and for the business.',
    href: '/work/credit-package',
    cover: 'Credit & Package cover',
  },
  {
    // Swapped in for ScoreOBE+. The meta comes from the Work card,
    // but Figma has no sentence for SDQueue — only the name — so the
    // title is a placeholder. See CONTENT-TODO.md.
    meta: 'SDQueue | Student Development Unit, CMU',
    title: '[One line on SDQueue — what the queue system did and who it was for.]',
    href: '/work/sdqueue',
    cover: 'SDQueue cover',
  },
];

/** The inline picture chips inside the headline. */
function Chip({ size, label }: { size: 'a' | 'b' | 'c'; label: string }) {
  return (
    <span
      className={`hero__chip hero__chip--${size}`}
      role="img"
      aria-label={`Placeholder: ${label}`}
    >
      <ImageIcon size={20} aria-hidden />
    </span>
  );
}

export default function HomePage() {
  return (
    <>
      {/* One canvas behind the whole page. Never inside the contact card. */}
      <WaterBackground fixed />

      {/* The hero tips away and the first project stands up, both tied
          to the scrollbar. Renders nothing. */}
      <HeroCinema hero=".hero" card={`#${sectionId(FEATURED[0].href)}`} deck=".home__featured" />

      <div className="home">
        <section className="hero" aria-labelledby="hero-heading">
          <h1 id="hero-heading" className="hero__sentence t-display-home">
            <span className="hero__line">
              <span>Hi, I&rsquo;m</span>
              <Chip size="a" label="photo of you" />
              <em>Worapit M.</em>
            </span>
            <span className="hero__line">
              <span>I turn complex workflows</span>
              <Chip size="b" label="a film you love" />
            </span>
            <span className="hero__line">
              <Chip size="c" label="a film you love" />
              <span>into products that feel natural,</span>
            </span>
          </h1>

          <div className="hero__actions">
            <Button href="#work" variant="accent" size="lg">
              <CaretDoubleDown size={18} aria-hidden className="btn__bob" />
              Explore my work
            </Button>
            <Button href="/resume-print" external variant="outline" size="lg">
              Resume
              <ArrowUpRight size={16} aria-hidden />
            </Button>
            {/* Sits with the buttons rather than above them, so the
                row reads as one line: act, act, and the standing
                invitation behind both. */}
            <StatusPill surface="bare" className="hero__status">
              Open to new opportunities
            </StatusPill>
          </div>


        </section>

        {/* 0.14s apart: enough that they read as a sequence rather
            than one block, short enough that the last card is not
            still waiting when you reach it.

            From the second card on. The first one is the other half
            of the hero's exit and belongs to HeroCinema; both writing
            transforms to it would be a tug of war. */}
        <Reveal
          as="section"
          id="work"
          className="home__featured"
          aria-label="Featured work"
          stagger={0.14}
          select=":scope > *:nth-child(n+2)"
        >
          {FEATURED.map(({ meta, title, href, cover }) => (
            <div key={href} id={sectionId(href)}>
              <FeaturedProjectCard
                meta={meta}
                title={title}
                href={href}
                media={<ImageTile label={cover} ratio="4 / 3" />}
              />
            </div>
          ))}
        </Reveal>

        {/* Floats bottom-right from the first project until the
            contact card comes into view. */}
        <AllProjectsButton fromId={sectionId(FEATURED[0].href)} untilId="contact" />

        {/* The bars at the right edge that track which project you are
            looking at. Only on screen while the projects are. */}
        <ProgressIndicator
          autoHide
          label="Featured projects progress"
          sections={FEATURED.map(({ href, meta }) => ({
            id: sectionId(href),
            label: meta,
          }))}
        />

        <Reveal className="wrap home__contact">
          <ContactCard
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
    </>
  );
}
