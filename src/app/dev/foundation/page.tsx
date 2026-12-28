import type { Metadata } from 'next';
import WaterBackground from '@/components/identity/WaterBackground';
import ContactCard from '@/components/ui/ContactCard';

export const metadata: Metadata = {
  title: 'Foundation check — w0rapit',
  robots: { index: false, follow: false },
};

/** The six glass recipes, so all of them can be checked in one place. */
const GLASS_CHECK = [
  ['navbar', 'the bar at the top of this page'],
  ['arrow', 'arrow button on a project card'],
  ['cover', 'coming soon cover'],
  ['card', 'card'],
  ['control', 'the pill and button on the contact card below'],
  ['label', 'photo label on About'],
] as const;

const SWATCHES = [
  ['bg-default', 'page background'],
  ['surface-1', 'cards, panels'],
  ['surface-2', 'raised'],
  ['surface-3', 'highest'],
  ['band-dark', 'dark case study band'],
  ['accent-default', 'rose — the only accent'],
  ['strong-default', 'Get in Touch, normal text'],
  ['text-secondary', 'secondary text'],
  ['text-tertiary', 'captions'],
] as const;

export default function FoundationPage() {
  return (
    <>
      {/* One fixed canvas behind the whole page, exactly as Home, Work
          and About will use it. */}
      <WaterBackground fixed />

      <div className="wrap dev-stack">
        <section>
          <h1 className="t-display-page">Foundation check</h1>
          <p className="dev-note t-body-lg">
            Tokens, fonts, both themes, the water and the glass. Use the sun
            button in the bar above to switch theme. Nothing on this page is
            part of the real site — Home, Work and About come in Step 4.
          </p>
        </section>

        <section>
          <h2 className="t-heading-section">Colours</h2>
          <ul className="swatches">
            {SWATCHES.map(([token, use]) => (
              <li key={token} className="swatch">
                <span
                  className="swatch__chip"
                  style={{ background: `var(--${token})` }}
                  aria-hidden
                />
                <span className="t-label-value">{token}</span>
                <span className="t-body-sm dev-note">{use}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="t-heading-section">Type</h2>
          <p className="t-display-hero">Display Hero 88</p>
          <p className="t-display-home">
            Hi, I&rsquo;m <em>Worapit M.</em>
          </p>
          <p className="t-display-page">Display Page 64</p>
          <p className="t-display-case">Display Case 56</p>
          <p className="t-title-card">Title Card 26</p>
          <p className="t-body-lg">
            Body Large 16 — the size used for anything people actually read at
            length. The quick brown fox jumps over the lazy dog.
          </p>
          <p className="t-body-lg" lang="th">
            ภาษาไทย 16 — ออกแบบประสบการณ์ซื้อเครดิตให้เหมาะกับผู้ใช้แต่ละกลุ่ม
          </p>
          <p className="t-label-eyebrow">Label Eyebrow 14</p>
        </section>

        <section>
          <h2 className="t-heading-section">Glass</h2>
          <ul className="glass-check">
            {GLASS_CHECK.map(([variant, use]) => (
              <li key={variant} className="glass-check__cell">
                <span className={`glass glass--${variant} glass-check__sample`}>
                  {variant}
                </span>
                <span className="t-body-sm dev-note">{use}</span>
              </li>
            ))}
          </ul>
          <p className="dev-note t-body-sm">
            The arrow, cover and label recipes are the same in both themes on
            purpose — they always sit on a picture, not on the page.
          </p>
        </section>

        <section>
          <h2 className="t-heading-section">Contact card</h2>
          <p className="dev-note t-body-sm">
            Never has water behind it. The three lights are inside the card and
            do not move.
          </p>
          <ContactCard
            status="Available for Freelance • Collaborations"
            heading={
              <>
                Let&rsquo;s build something
                <br />
                meaningful together.
              </>
            }
            action="Contact Me"
          />
        </section>
      </div>
    </>
  );
}
