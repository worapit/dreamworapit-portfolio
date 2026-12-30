import type { Metadata } from 'next';
import WaterBackground from '@/components/identity/WaterBackground';
import ContactCard from '@/components/ui/ContactCard';
import Reveal from '@/components/motion/Reveal';
import ImageTile from '@/components/ui/ImageTile';
import EdgeFade from '@/components/ui/EdgeFade';
import { ABOUT_PAGE, JOURNEY, OFF_DUTY } from '@/content/about';
import { CONTACT } from '@/content/work';

/** Renders **double asterisk** runs as semibold. Nothing more — the
 *  journey copy is the only place that needs emphasis. */
function emphasise(body: string) {
  return body.split(/\*\*(.+?)\*\*/g).map((run, i) =>
    i % 2 ? <strong key={i}>{run}</strong> : run
  );
}

export const metadata: Metadata = {
  title: 'About — w0rapit',
  description:
    "Dream Worapitcha — a UX/UI Designer based in Thailand with a background in Computer Engineering, designing PropTech experiences at Livinginsider.",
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
            <p className="t-body-xl page__intro">{emphasise(ABOUT_PAGE.intro)}</p>
          </header>

          {/* Four columns side by side on desktop; on a phone the same
              four become a swipeable track, which beats 4500px of
              scrolling down. EdgeFade handles the cue at each end. */}
          {/* The four years deal themselves out left to right. The
              columns belong to EdgeFade's track, not to this element,
              so Reveal is pointed at them by selector. */}
          <Reveal
            as="section"
            aria-label={ABOUT_PAGE.journeyLabel}
            stagger={0.12}
            select=".journey__col"
          >
            <EdgeFade trackClassName="journey" label={ABOUT_PAGE.journeyLabel}>
              {JOURNEY.map(({ year, body, tile, src, offset }) => (
                <div
                  key={year}
                  className={`journey__col ${offset ? 'journey__col--offset' : ''}`.trim()}
                >
                  <ImageTile label={tile} ratio="204 / 250" src={src} />
                  <h2 className="t-display-subsection journey__year">{year}</h2>
                  <p className="t-body-default journey__text">{emphasise(body)}</p>
                </div>
              ))}
            </EdgeFade>
          </Reveal>

          <section className="off-duty" aria-labelledby="off-duty">
            <h2 id="off-duty" className="t-label-section off-duty__label">
              {ABOUT_PAGE.offDutyLabel}
            </h2>
            <Reveal className="off-duty__grid" stagger={0.08}>
              {OFF_DUTY.map(({ tile, caption }) => (
                <ImageTile key={tile} label={tile} ratio="268 / 200" caption={caption} />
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
