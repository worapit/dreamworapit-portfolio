import type { CSSProperties } from 'react';
import { ArrowRight, CaretDoubleDown } from '@phosphor-icons/react/dist/ssr';
import GlassSurface from '@/components/ui/GlassSurface';
import ImageTile from '@/components/ui/ImageTile';
import Reveal from '@/components/motion/Reveal';
import {
  isTodo,
  sectionId,
  type Block,
  type Card,
  type CaseStudy as Case,
  type Tile,
  type Tone,
} from '@/content/cases/types';

/** Renders *single asterisk* runs as the italic serif, which is how the
 *  Figma headings mark the emphasised phrase. Sibling of emphasise() in
 *  about/page.tsx, which does **semibold** for body copy instead. */
function italic(text: string) {
  return text.split(/\*(.+?)\*/g).map((run, i) => (i % 2 ? <em key={i}>{run}</em> : run));
}

/* A case-study panel is the width of the reading container, so it
   has to say so — the tile's default `sizes` is the About journey's
   248px column, which would serve a thumbnail into a 896px frame. */
const tile = (t: Tile) => (
  <ImageTile
    label={t.label}
    ratio={t.ratio}
    src={t.src}
    bare={t.bare}
    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 90vw, 896px"
  />
);

/** 01, 02, 03 — the numbering on the steps and the callouts. */
const ordinal = (i: number) => String(i + 1).padStart(2, '0');

/** A point beside a screen: its number, title and line of explanation.
 *  The dot and its dashed leader are drawn in CSS, which is the only
 *  place that knows which side of the screen this one sits on. */
const point = (p: Card, i: number) => (
  /* order carries the reading sequence. Once the two sides collapse
     into one column on a phone, the DOM order is 1, 3, 2 — the left
     column first — and this is what puts it back to 1, 2, 3. */
  <div className="case-point" style={{ order: i }} key={i}>
    <h3 className="t-heading-section case-point__title">
      <span className="case-point__num" aria-hidden />
      {i + 1}. {p.title}
    </h3>
    {p.body && <p className="t-body-lg case-point__body">{p.body}</p>}
  </div>
);

function renderBlock(block: Block, key: number) {
  switch (block.kind) {
    case 'hero':
      return (
        <header className="case-hero" key={key}>
          <p className="t-body-xl case-hero__eyebrow">{block.eyebrow}</p>
          <h1 className="t-display-case case-hero__title">{italic(block.heading)}</h1>
          <div className="case-hero__stage">
            <Reveal
              className="case-hero__mockups"
              data-count={block.mockups.length}
              stagger={0.08}
            >
              {block.mockups.map((m, i) => (
                <div className="case-hero__mockup" key={i}>
                  {tile(m)}
                </div>
              ))}
            </Reveal>
            {/* Floating figures, left and right of the picture. A
                bracketed value is a number that is not in yet. */}
            {block.chips
              ?.filter((c) => !isTodo(c.value))
              .map((c, i) => (
                <GlassSurface
                  variant="card"
                  className="case-hero__chip"
                  /* Alternating sides, and the drop down the picture
                     the frame gives each one. */
                  data-side={i % 2 ? 'right' : 'left'}
                  style={{ top: `${25 + i * 32}%` }}
                  key={c.label}
                >
                  <p className="t-label-value case-hero__chip-value">{c.value}</p>
                  <p className="t-body-default case-hero__chip-label">{c.label}</p>
                </GlassSurface>
              ))}
          </div>

          {/* Scroll cue, bottom left of the first screen. The picture
              now makes the band taller than the window, so this is
              pinned to the fold rather than to the end of the band —
              a cue you have to scroll to reach is not a cue.

              The same double chevron and the same bob as "Explore my
              work" on the home page. Decorative: it tells a screen
              reader nothing the page does not already say. */}
          <p className="case-hero__cue" aria-hidden="true">
            <span className="case-hero__cue-inner t-label-overline">
              <CaretDoubleDown size={16} className="btn__bob" />
              Scroll down
            </span>
          </p>
        </header>
      );

    case 'lede':
      return (
        <Reveal key={key}>
          <p className="t-title-project case-lede">{italic(block.text)}</p>
        </Reveal>
      );

    case 'meta': {
      /* A bracketed value is copy that is not written yet. The whole
         pair goes, rather than print the placeholder. */
      const items = block.items.filter((i) => !isTodo(i.value));
      if (!items.length) return null;
      return (
        <Reveal key={key} select=".case-meta__item" stagger={0.06}>
          <dl className="case-meta">
            {items.map((item) => (
              <div
                className="case-meta__item"
                data-meta={item.label.toLowerCase()}
                key={item.label}
              >
                <dt className="t-label-overline case-meta__label">{item.label}</dt>
                <dd className="t-label-meta case-meta__value">
                  {item.value}
                  {item.note && !isTodo(item.note) && (
                    <span className="t-body-default case-meta__note">{item.note}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      );
    }

    case 'section':
      return (
        <Reveal as="section" id={sectionId(block)} className="case-section" key={key}>
          <div className="case-section__head">
            {block.eyebrow && (
              <p className="t-label-eyebrow case-section__eyebrow">{block.eyebrow}</p>
            )}
            <h2 className="t-title-project case-section__title">{italic(block.heading)}</h2>
          </div>
          {block.body && (
            <div className="case-section__body">
              {block.body.map((p, i) => (
                <p className="t-body-lg" key={i}>
                  {italic(p)}
                </p>
              ))}
            </div>
          )}
        </Reveal>
      );

    case 'tiles':
      return (
        <Reveal
          className="case-tiles"
          data-count={block.items.length}
          stagger={0.1}
          select=".case-tiles__item"
          key={key}
        >
          {block.items.map((t, i) => {
            const note = block.notes?.[i];
            return (
              <div className="case-tiles__item" key={i}>
                <div className="case-tiles__media">{tile(t)}</div>
                {note && (
                  <div className="case-tiles__note">
                    <p className="t-label-overline case-tiles__note-label">{note.label}</p>
                    <p className="t-heading-section case-tiles__note-text">{note.text}</p>
                  </div>
                )}
              </div>
            );
          })}
        </Reveal>
      );

    case 'cards':
      return (
        <Reveal
          className={`case-cards case-cards--${block.layout}`}
          data-count={block.items.length}
          stagger={0.1}
          /* The callout cards are display: contents, so they have no box
             of their own to fade — their halves are what moves. */
          select={
            block.layout === 'callouts'
              ? '.case-card__text, .case-card__media'
              : '.case-card'
          }
          key={key}
        >
          {block.items.map((card, i) => (
            <article className="case-card" key={i}>
              {card.tile && <div className="case-card__media">{tile(card.tile)}</div>}
              <div className="case-card__text">
                {block.layout === 'steps' && (
                  <p className="t-label-overline case-card__num">{ordinal(i)}</p>
                )}
                {card.tag && <p className="t-label-overline case-card__tag">{card.tag}</p>}
                <h3
                  className={`case-card__title ${
                    block.layout === 'steps' ? 't-heading-section' : 't-title-card'
                  }`}
                >
                  {italic(card.title)}
                </h3>
                {card.body && <p className="t-body-lg case-card__body">{card.body}</p>}
              </div>
            </article>
          ))}
        </Reveal>
      );

    case 'showcase': {
      /* flank: 1 and 3 to the left of the screen, 2 to its right —
         the reading order the Figma frame uses. Otherwise they stack
         down the right. */
      const flank = block.side === 'flank';
      const left = flank ? block.points.filter((_, i) => i % 2 === 0) : [];
      const right = flank ? block.points.filter((_, i) => i % 2 === 1) : block.points;
      const index = (p: Card) => block.points.indexOf(p);

      return (
        <Reveal
          className="case-showcase"
          select=".case-showcase__stage, .case-point"
          stagger={0.08}
          data-flank={flank || undefined}
          key={key}
        >
          {flank && <div className="case-showcase__side case-showcase__side--left">
            {left.map((p) => point(p, index(p)))}
          </div>}

          <div className="case-showcase__stage">
            {block.before && (
              <>
                <figure className="case-showcase__before">
                  {tile(block.before)}
                  {block.before.caption && (
                    <figcaption className="t-body-default case-showcase__caption">
                      {block.before.caption}
                    </figcaption>
                  )}
                </figure>
                <span className="case-showcase__arrow" aria-hidden>
                  <ArrowRight size={20} weight="bold" />
                </span>
              </>
            )}
            <div className="case-showcase__screen">{tile(block.tile)}</div>
          </div>

          <div className="case-showcase__side case-showcase__side--right">
            {right.map((p) => point(p, index(p)))}
          </div>
        </Reveal>
      );
    }

    case 'stats': {
      const items = block.items.filter((s) => !isTodo(s.value));
      if (!items.length) return null;
      return (
        /* The count is what is left after the unwritten ones are
           dropped, so a two-stat row fills the width instead of
           holding a column open for copy that is not there. */
        <Reveal className="case-stats" data-count={items.length} stagger={0.1} key={key}>
          {items.map((s) => (
            <div
              className={`case-stat ${s.highlight ? 'case-stat--highlight' : ''}`.trim()}
              key={s.label}
            >
              <p className="t-stat-large case-stat__value">{s.value}</p>
              <p className="t-body-default case-stat__label">{s.label}</p>
            </div>
          ))}
        </Reveal>
      );
    }

    case 'statement':
      return (
        <Reveal key={key}>
          <p className="t-display-subsection case-statement">{italic(block.text)}</p>
        </Reveal>
      );

    case 'figure':
      return (
        <Reveal className="case-figure" data-count={block.items.length} stagger={0.1} key={key}>
          {block.items.map((t, i) => (
            <figure className="case-figure__item" key={i}>
              {tile(t)}
              {t.caption && (
                <figcaption className="t-label-value case-figure__caption">{t.caption}</figcaption>
              )}
            </figure>
          ))}
        </Reveal>
      );
  }
}

/**
 * Bands. A `section` block carrying a tone opens one, and every block
 * after it belongs to that band until the next `section` — which is how
 * the dark "Key insight" stretch in the Figma frame holds its heading,
 * its two cards and its closing statement on one background.
 *
 * The hero is the exception: it is a dark band of its own and closes
 * behind itself, because the lede and the meta row that follow it sit
 * on the page's own background.
 */
function toBands(blocks: Block[]) {
  const bands: { tone: Tone; blocks: Block[] }[] = [];
  const open = (tone: Tone) => bands.push({ tone, blocks: [] });

  for (const block of blocks) {
    if (block.kind === 'hero') {
      open('dark');
      bands.at(-1)!.blocks.push(block);
      open('plain');
      continue;
    }
    const tone = block.kind === 'section' ? block.tone ?? 'plain' : bands.at(-1)?.tone;
    if (!bands.length) open(tone ?? 'plain');
    else if (block.kind === 'section' && tone !== bands.at(-1)!.tone) open(tone ?? 'plain');
    bands.at(-1)!.blocks.push(block);
  }
  /* A hero with nothing after it leaves an empty band behind. */
  return bands.filter((b) => b.blocks.length);
}

export default function CaseStudy({ study }: { study: Case }) {
  let key = 0;
  return (
    <article
      className="case"
      /* The opening band's two glows. Inline because they belong to
         the project, not to the stylesheet — a new case study is a
         new file in content/cases and nothing else. */
      style={
        study.heroTint
          ? ({
              '--hero-warm': study.heroTint.warm,
              '--hero-cool': study.heroTint.cool,
              ...(study.heroTint.base ? { '--hero-base': study.heroTint.base } : {}),
            } as CSSProperties)
          : undefined
      }
    >
      {toBands(study.blocks).map((band, i) => (
        <div className={`case-band case-band--${band.tone}`} key={i}>
          <div className="wrap case-band__inner">
            {band.blocks.map((block) => renderBlock(block, key++))}
          </div>
        </div>
      ))}
    </article>
  );
}
