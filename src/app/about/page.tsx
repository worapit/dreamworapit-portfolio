import type { Metadata } from 'next';
import WaterBackground from '@/components/identity/WaterBackground';
import ContactCard from '@/components/ui/ContactCard';
import ImageTile from '@/components/ui/ImageTile';
import { ABOUT_PAGE, JOURNEY, OFF_DUTY } from '@/content/about';
import { CONTACT } from '@/content/work';

/** Renders **double asterisk** runs as semibold. Nothing more — the
 *  journey copy is the only place that needs emphasis. */
function emphasise(body: string) {
  return body.split(/\*\*(.+?)\*\*/g).map((run, i) =>
    i % 2 ? <strong key={i}>{run}</strong> : run
  );
}

/* ════════════════════════════════════════════════════════════════
   TEMPORARY — three ways to read the journey, side by side, so you
   can pick one. Delete TRIALS, the <Journey> variants below it and
   the .journey--* rules in page.css once you have, and the page is
   back to a single section.
   ═══════════════════════════════════════════════════════════════ */
const TRIALS = [
  {
    key: 'stagger',
    name: 'A — what the page does now',
    note: 'Four staggered columns, 248px wide, about 31 characters a line. Faithful to the Figma frame. The stagger makes the eye hop up and down, and the years never line up.',
  },
  {
    key: 'aligned',
    name: 'B — the same columns, not staggered',
    note: 'One change from A: the 64px offset is gone, so all four years sit on one line and you can read across them. Same measure.',
  },
  {
    key: 'rows',
    name: 'C — one row per year',
    note: 'Picture, year and paragraph on a line. The text gets a 60-character measure, which is the comfortable range for body copy — roughly double A.',
  },
] as const;

function Journey({ variant }: { variant: string }) {
  if (variant === 'rows') {
    return (
      <div className="journey journey--rows">
        {JOURNEY.map(({ year, body, tile }) => (
          <div className="journey__row" key={year}>
            <ImageTile label={tile} ratio="204 / 250" className="journey__row-tile" />
            <h2 className="t-display-subsection journey__year">{year}</h2>
            <p className="t-body-default journey__text">{emphasise(body)}</p>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className={`journey journey--${variant}`}>
      {JOURNEY.map(({ year, body, tile, offset }) => (
        <div
          key={year}
          className={`journey__col ${
            offset && variant === 'stagger' ? 'journey__col--offset' : ''
          }`.trim()}
        >
          <ImageTile label={tile} ratio="204 / 250" />
          <h2 className="t-display-subsection journey__year">{year}</h2>
          <p className="t-body-default journey__text">{emphasise(body)}</p>
        </div>
      ))}
    </div>
  );
}

export const metadata: Metadata = {
  title: 'About — w0rapit',
  description:
    "Hi, I'm Worapitcha, but you can call me Dream! I'm a UX/UI Designer based in Thailand.",
};

export default function AboutPage() {
  return (
    <>
      <WaterBackground fixed />

      <div className="page page--about">
        <div className="wrap">
          <header className="page__head">
            <p className="t-label-eyebrow page__eyebrow">{ABOUT_PAGE.eyebrow}</p>
            <h1 className="t-display-page">{ABOUT_PAGE.heading}</h1>
            <p className="t-body-xl page__intro">{ABOUT_PAGE.intro}</p>
          </header>

          {TRIALS.map(({ key, name, note }) => (
            <section className="trial" key={key} aria-label={`${ABOUT_PAGE.journeyLabel} — ${name}`}>
              <div className="trial__head">
                <p className="t-label-section trial__name">{name}</p>
                <p className="t-body-sm trial__note">{note}</p>
              </div>
              <Journey variant={key} />
            </section>
          ))}

          <section className="off-duty" aria-labelledby="off-duty">
            <h2 id="off-duty" className="t-label-section off-duty__label">
              {ABOUT_PAGE.offDutyLabel}
            </h2>
            <div className="off-duty__grid">
              {OFF_DUTY.map(({ tile, caption }) => (
                <ImageTile key={tile} label={tile} ratio="268 / 200" caption={caption} />
              ))}
            </div>
          </section>

          <div className="page__contact">
            <ContactCard
              size="compact"
              status={CONTACT.status}
              action={CONTACT.action}
              heading={
                <>
                  Let&rsquo;s build something
                  <br />
                  meaningful together.
                </>
              }
            />
          </div>
        </div>
      </div>
    </>
  );
}
