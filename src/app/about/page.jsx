import { generateMeta } from '../../lib/seo';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import Testimonial from '../../components/narrative/Testimonial';
import AboutPageMotion from '../../components/narrative/AboutPageMotion';
import ContactSection from '../../components/narrative/ContactSection';
import MediaPlaceholder from '../../components/ui/MediaPlaceholder';
import WaterBackground from '../../components/identity/WaterBackground';

export const metadata = generateMeta({
  title: 'About — w0rapit',
  description: 'Worapit Muangyot — Product Designer based in Thailand, focused on UX strategy and design systems.',
  path: '/about',
});

const PLAYGROUND_ITEMS = [
  'AI Playground', 'Vibe Coding', 'Movie Review', 'Poster Design',
];

const OUTSIDE_ITEMS = [
  'Movie Poster', 'Journal', 'Camera', 'Creative Process',
];

const TESTIMONIALS = [
  {
    quote:
      'Worapit brought clarity to our most complex user flows. The redesign reduced support tickets by 38% in the first quarter — and our NPS improvement exceeded every expectation we had going in.',
    name: 'Sarah Chen',
    role: 'Head of Product · ARIA PropTech',
    initials: 'SC',
    color: 'blue',
  },
  {
    quote:
      'Working with Worapit was exceptional. He delivered designs that were both beautiful and deeply research-grounded. Our students understood the platform immediately — zero onboarding friction.',
    name: 'Jakrapong Nimman',
    role: 'CTO · LearnPath',
    initials: 'JN',
    color: 'purple',
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* Same shared, continuous water canvas as Home — fixed behind the
          whole page (Hero, sections, Contact, Footer), never unmounted
          while scrolling. hasSharedWater on ContactSection below stops
          it from mounting a second, redundant local canvas + render
          loop — one WebGL context for the whole page, not two. */}
      <WaterBackground fixed />
      <AboutPageMotion />
      <div className="wrap">
        <div className="about-pg">

          {/* ── Hero — who I am, in one line, not a resume header ── */}
          <section className="about-hero" aria-labelledby="about-hero-title">
            <div className="about-hero__text">
              <p className="eyebrow" aria-hidden="true">About Me</p>
              <h1 className="about-hero__title" id="about-hero-title">
                Hi, I&rsquo;m Worapitcha,<br />
                you can call me Dream.
              </h1>

              <p className="about-hero__lede">
                I&rsquo;m a UX/UI Designer based in Thailand with a strong interest in
                psychology, business, and how great product ideas come together.
              </p>
              <p className="about-hero__lede">
                I approach every project by understanding how people behave, then
                simplifying complex workflows into experiences that feel easy to use
                while supporting business goals.
              </p>
            </div>

            <div className="about-hero__media">
              <MediaPlaceholder
                label="Working Portrait"
                ratio="4 / 5"
                size={32}
                className="about-hero__portrait"
              />
            </div>

            {/* Scroll cue — same visual pattern as Home Hero's "Featured
                Work" (hero__indicator/-label/-chevron, reused verbatim).
                about-hero__cta is only the JS hook AboutPageMotion uses
                for the click-to-scroll handler; href is a plain anchor
                jump fallback if that JS never attaches. */}
            <a
              href="#creative-playground"
              className="hero__indicator about-hero__cta"
              aria-label="Scroll to Creative Playground"
            >
              <span className="hero__indicator-label">View Details</span>
              <ChevronDownIcon
                className="hero__indicator-chevron"
                width={16} height={16}
                aria-hidden="true"
              />
            </a>
          </section>

          <div className="about-pg__body">

            {/* ── Creative Playground — same image-first language as
                Outside of Work: text left, 2x2 mock grid right. ── */}
            <section id="creative-playground" className="about-section about-two-col" aria-labelledby="playground-heading">
              <div className="about-section__head">
                <h2 className="about-section__title" id="playground-heading">Creative Playground</h2>
                <p className="about-section__lede">
                  I like exploring new design ideas and finding better ways to work. I also
                  have a small playground where I build AI experiments, try vibe coding, and
                  prototype ideas just for fun.
                </p>
              </div>

              <div className="outside-grid">
                {PLAYGROUND_ITEMS.map((label) => (
                  <MediaPlaceholder key={label} label={label} ratio="1 / 1" className="outside-grid__item" />
                ))}
              </div>
            </section>

            {/* ── Outside of Work — same image-first language ── */}
            <section className="about-section about-two-col" aria-labelledby="outside-heading">
              <div className="about-section__head">
                <h2 className="about-section__title" id="outside-heading">Outside of Work</h2>
                <div className="about-pg__prose">
                  <p>
                    Outside of work, I&rsquo;m passionate about creative projects like
                    designing artwork, making videos, writing movie reviews, and journaling.
                  </p>
                  <p>
                    I also enjoy exploring visual storytelling and understanding how stories
                    make people think and feel. Sometimes they inspire me, and sometimes
                    they become ideas I bring back into my design work.
                  </p>
                </div>
              </div>

              <div className="outside-grid">
                {OUTSIDE_ITEMS.map((label) => (
                  <MediaPlaceholder key={label} label={label} ratio="1 / 1" className="outside-grid__item" />
                ))}
              </div>
            </section>

            {/* ── 04 Testimonials — static grid, no carousel ──
            <section className="about-section" aria-labelledby="testi-heading">
              <div className="about-section__head">
                <p className="about-pg__section-label">04 — Testimonials</p>
                <h2 className="sec-title" id="testi-heading">What Collaborators Say</h2>
              </div>
              <div className="testi-grid" role="list">
                {TESTIMONIALS.map((t) => <Testimonial key={t.name} {...t} />)}
              </div>
            </section>
            ── */}

          </div>
        </div>
      </div>

      <ContactSection variant="compact" hasSharedWater />

    </main>
  );
}
