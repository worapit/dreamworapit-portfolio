import type { Metadata } from 'next';
import WaterBackground from '@/components/identity/WaterBackground';
import Button from '@/components/ui/Button';
import IconButton from '@/components/ui/IconButton';
import StatusPill from '@/components/ui/StatusPill';
import ImageTile from '@/components/ui/ImageTile';
import StatChip from '@/components/ui/StatChip';
import { DevicePhone, DeviceLaptop } from '@/components/ui/Device';
import ContactCard from '@/components/ui/ContactCard';
import NavLink from '@/components/layout/NavLink';
import ProjectCard from '@/components/showcase/ProjectCard';
import FeaturedProjectCard from '@/components/showcase/FeaturedProjectCard';
import MoreProjects from '@/components/showcase/MoreProjects';
import ProgressDemo from '@/app/dev/components/ProgressDemo';
import StateRow, { ThemePair } from '@/app/dev/components/StateRow';
import { ArrowUpRight, CaretLeft, EnvelopeSimple } from '@phosphor-icons/react/dist/ssr';

export const metadata: Metadata = {
  title: 'Components — w0rapit',
  robots: { index: false, follow: false },
};

/* Carousel contents, per your answer: Create/Edit Post, Credit &
   Package, Design System, ScoreOBE+, minus the page you are on. */
const CAROUSEL = [
  { title: 'Create/Edit Post', client: 'Complex Workflows', href: '/work/create-edit-post' },
  { title: 'Credit & Package', client: 'Monetization UX', href: '/work/credit-package' },
  { title: 'Design System', client: 'Design Systems', href: '/work/design-system' },
  { title: 'ScoreOBE+', client: 'Outcome-Based Education', href: '/work/scoreobe' },
];

function Section({ title, note, children }: {
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="dev-sec">
      <h2 className="dev-sec__title t-heading-section">{title}</h2>
      {note && <p className="dev-note t-body-sm">{note}</p>}
      {children}
    </section>
  );
}

export default function ComponentsPage() {
  return (
    <>
      {/* Same single fixed canvas the real pages use, so the glass has
          something to actually blur. */}
      <WaterBackground fixed />

      <div className="wrap dev-stack">
        <section>
          <h1 className="t-display-page">Components</h1>
          <p className="dev-note t-body-lg">
            Every reusable piece at the Figma sizes in design/specs, shown in
            both themes at once. The hover, focus and active cells are forced
            with a class that shares its declarations with the real
            pseudo-classes, so what you see is what a visitor gets.
          </p>
        </section>

        <Section
          title="Button"
          note="accent · strong · outline, each at lg/md/sm. Only one accent button per screen."
        >
          <ThemePair>
            <StateRow
              render={(s, cls) => (
                <Button variant="accent" size="lg" className={cls} disabled={s === 'disabled'}>
                  See my work
                </Button>
              )}
            />
            <div style={{ height: 'var(--space-24)' }} />
            <StateRow
              render={(s, cls) => (
                <Button variant="strong" size="md" className={cls} disabled={s === 'disabled'}>
                  Get in Touch
                </Button>
              )}
            />
            <div style={{ height: 'var(--space-24)' }} />
            <StateRow
              render={(s, cls) => (
                <Button variant="outline" size="lg" className={cls} disabled={s === 'disabled'}>
                  Resume
                </Button>
              )}
            />
            <div style={{ height: 'var(--space-24)' }} />
            <div className="dev-states">
              <Button variant="outline" size="md">All Projects →</Button>
              <Button variant="accent" size="sm">Accent sm</Button>
              <Button variant="strong" size="sm">Strong sm</Button>
            </div>
          </ThemePair>
        </Section>

        <Section title="IconButton" note="40px, 34px in the navbar, and the bordered glass version used by the footer and carousel.">
          <ThemePair>
            <StateRow
              render={(s, cls) => (
                <IconButton label={`Example ${s}`} bordered className={cls} disabled={s === 'disabled'}>
                  <EnvelopeSimple weight="fill" size={20} />
                </IconButton>
              )}
            />
            <div style={{ height: 'var(--space-24)' }} />
            <div className="dev-states">
              <IconButton label="Plain"><ArrowUpRight weight="fill" size={20} /></IconButton>
              <IconButton label="Navbar size" size="sm"><ArrowUpRight weight="fill" size={20} /></IconButton>
              <IconButton label="Carousel" bordered><CaretLeft weight="fill" size={20} /></IconButton>
            </div>
          </ThemePair>
        </Section>

        <Section title="NavLink" note="Active keeps navy text and turns the underline rose, so colour is never the only signal.">
          <ThemePair>
            <div className="dev-states">
              <span className="dev-state">
                <NavLink href="/work">Work</NavLink>
                <span className="dev-state__name t-label-overline">default</span>
              </span>
              <span className="dev-state">
                <NavLink href="/work" className="is-hover">Work</NavLink>
                <span className="dev-state__name t-label-overline">hover</span>
              </span>
              <span className="dev-state">
                <NavLink href="/work" className="is-focus">Work</NavLink>
                <span className="dev-state__name t-label-overline">focus</span>
              </span>
              <span className="dev-state">
                <NavLink href="/work" active>Work</NavLink>
                <span className="dev-state__name t-label-overline">active page</span>
              </span>
            </div>
          </ThemePair>
        </Section>

        <Section title="StatusPill" note="Over the water on the hero, and inside the contact card where it drops its blur.">
          <ThemePair>
            <div className="dev-states">
              <StatusPill>Open to product design roles</StatusPill>
              <StatusPill surface="control">Available for Freelance • Collaborations</StatusPill>
            </div>
          </ThemePair>
        </Section>

        <Section title="FeaturedProjectCard" note="960×720 on Home.">
          <div style={{ maxWidth: 960 }}>
            <FeaturedProjectCard
              meta="Livinginsider | Create/Edit Post"
              title="Making a complex listing flow manageable, backed by a shared design system."
              href="/work/create-edit-post"
              media={<ImageTile label="Create/Edit Post cover" ratio="4 / 3" />}
            />
          </div>
        </Section>

        <Section
          title="ProjectCard"
          note="352×440. A link with an arrow, a plain card with neither (SDQueue, until you have a URL), and coming soon under a frosted cover."
        >
          <div className="dev-grid dev-grid--cards">
            <ProjectCard
              title="Create/Edit Post"
              client="Livinginsider"
              href="/work/create-edit-post"
              media={<ImageTile label="Create/Edit Post cover" ratio="4 / 5" />}
            />
            <ProjectCard
              title="SDQueue"
              client="Student Development Unit, CMU"
              media={<ImageTile label="SDQueue cover" ratio="4 / 5" />}
            />
            <ProjectCard
              title="AI Search"
              client="Livinginsider"
              comingSoon
              media={<ImageTile label="AI Search cover" ratio="4 / 5" />}
            />
          </div>
        </Section>

        <Section title="ImageTile" note="Plain, and with the dark glass caption used on About. 268×200 in Figma.">
          <ThemePair>
            <div className="dev-states" style={{ alignItems: 'flex-start' }}>
              <div style={{ width: 268 }}>
                <ImageTile label="Journal" ratio="268 / 200" />
              </div>
              <div style={{ width: 268 }}>
                <ImageTile label="Journal" ratio="268 / 200" caption="AI Playground" />
              </div>
            </div>
          </ThemePair>
        </Section>

        <Section title="Devices" note="No Figma measurements for these two, so the bezel is read off the case study pictures. Tell me if it is wrong.">
          <div className="dev-row" style={{ alignItems: 'flex-start' }}>
            <DevicePhone>
              <ImageTile label="Create post flow" ratio="9 / 19.5" />
            </DevicePhone>
            <div style={{ flex: 1, minWidth: 320 }}>
              <DeviceLaptop>
                <ImageTile label="Create post on desktop" ratio="16 / 10" />
              </DeviceLaptop>
            </div>
          </div>
        </Section>

        <Section title="StatChip" note="Large for a result row, small floating over a case study hero. Only ever the numbers written in Figma.">
          <ThemePair>
            <div className="dev-states">
              <StatChip value="40+" label="components shipped" />
              <StatChip value="12" label="agent interviews" size="sm" />
            </div>
          </ThemePair>
        </Section>

        <Section
          title="ProgressIndicator"
          note="Fixed to the right edge, 36px apart. Current section 40px rose, the rest 24px faint. Hidden below 768px. Scroll to watch it follow; click a bar to jump."
        >
          <ProgressDemo />
        </Section>

        <Section title="MoreProjects" note="Buttons, swipe, and arrow keys once the strip has focus. Leaves out the page you are on.">
          <MoreProjects
            projects={CAROUSEL.map((p) => ({
              ...p,
              media: <ImageTile label={`${p.title} cover`} ratio="4 / 5" />,
            }))}
            currentSlug="design-system"
          />
        </Section>

        <Section title="ContactCard" note="Opaque, never has water behind it. The button opens the contact form.">
          <ContactCard
            status="Available for Freelance • Collaborations"
            heading={<>Let&rsquo;s build something<br />meaningful together.</>}
          />
        </Section>

        <Section title="Footer" note="At the bottom of this page, as on every page.">
          <p className="dev-note t-body-sm">Scroll down.</p>
        </Section>
      </div>
    </>
  );
}
