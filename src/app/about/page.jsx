import { generateMeta } from '../../lib/seo';
import AboutPageMotion from '../../components/narrative/AboutPageMotion';
import ContactSection from '../../components/narrative/ContactSection';
import MediaPlaceholder from '../../components/ui/MediaPlaceholder';
import DreamArchive from '../../components/narrative/DreamArchive';

export const metadata = generateMeta({
  title: 'About — w0rapit',
  description: 'Worapit Muangyot — Product Designer based in Thailand, focused on UX strategy and design systems.',
  path: '/about',
});

const GALLERY_ITEMS = [
  'AI Playground', 'Vibe Coding', 'Prototype', 'Design Notes',
  'Movie Poster', 'Journal', 'Camera', 'Creative Process',
];

export default function AboutPage() {
  return (
    <main className="pg-top">
      {/* No shared water canvas on this page — About stays a clean,
          flat background; the only water reflection left on this page
          lives inside the Contact CTA card below (ContactSection mounts
          its own local instance since it's not told one is shared). */}
      <AboutPageMotion />
      <div className="wrap">
        <div className="about-pg">

          {/* ── Hero — heading full width on top (label + two-line
              title). Below it, a row: Dream Archive object left, intro
              paragraphs right, as direct grid siblings. Emphasis is on
              select phrases only, not full sentences. ── */}
          <section className="about-hero" aria-labelledby="about-hero-title">
            <div className="about-hero__heading">
              <p className="eyebrow" aria-hidden="true">About Me</p>
              <h1 className="about-hero__title" id="about-hero-title">
                Hi, I&rsquo;m Worapitcha,<br />
                but you can call me Dream.
              </h1>
            </div>

            <div className="about-hero__row">
              <div className="about-hero__object">
                <DreamArchive />
              </div>

              <div className="about-hero__paragraphs">
                <p className="about-hero__lede">
                  I&rsquo;m a UX/UI Designer based in Thailand, currently designing PropTech
                  products at Livinginsider. I turn complex product workflows into clear,
                  intuitive experiences that work for both the people using them and the
                  business.
                </p>
                <p className="about-hero__lede">
                  Outside of work, I&rsquo;m always exploring and building. My AI playground
                  is where I experiment with new tools, prototype ideas, and occasionally
                  try vibe coding.
                </p>
                <p className="about-hero__lede">
                  I also enjoy creating artwork, making videos, writing movie reviews, and
                  journaling. Those creative explorations keep me curious and often inspire
                  ideas that find their way back into my design work.
                </p>
              </div>
            </div>
          </section>

          <div className="about-pg__body">

            {/* ── Gallery — Creative Playground + Outside of Work,
                merged into one image-only grid (no headings/copy),
                4 columns x 2 rows on desktop. ── */}
            <section id="gallery" className="about-section" aria-label="Creative playground and outside of work">
              <div className="outside-grid">
                {GALLERY_ITEMS.map((label) => (
                  <MediaPlaceholder key={label} label={label} ratio="1 / 1" className="outside-grid__item" />
                ))}
              </div>
            </section>

          </div>
        </div>
      </div>

      <ContactSection variant="compact" />

    </main>
  );
}
