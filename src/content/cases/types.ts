/**
 * A case study is data, not markup. Each page is a list of blocks the
 * renderer knows how to draw, so a new project is a new file in this
 * folder and nothing else.
 *
 * Emphasis inside a heading or a sentence is written with *asterisks*
 * and comes out italic in the serif, which is how the Figma frames mark
 * it.
 *
 * Any value written in [square brackets] is unfinished copy. The
 * renderer drops the whole row, card or stat rather than print the
 * placeholder — the missing pieces are listed in CONTENT-TODO.md.
 */

export type Tone = 'plain' | 'tint' | 'dark';

export type Tile = {
  /** Alt text once there is a picture; the slot name until then. */
  label: string;
  caption?: string;
  /** CSS aspect-ratio, e.g. '4 / 3'. */
  ratio?: string;
  src?: string;
  /** A cut-out on a transparent background — phones with nothing
   *  behind them. Drawn with no card, no border and no crop, so the
   *  band's own colour shows through. */
  bare?: boolean;
};

/**
 * One card. Which fields are drawn, and how, is the `cards` block's
 * layout to decide — a problem callout, a user group and a numbered
 * step are all this shape.
 */
export type Card = {
  /** Small label above the title: 'Problem 01', 'Group 01'. */
  tag?: string;
  title: string;
  body?: string;
  tile?: Tile;
};

export type Block =
  /** The dark opening band: eyebrow, serif heading, a row of mockups,
   *  and any number of small figures floating beside them. */
  | {
      kind: 'hero';
      eyebrow: string;
      heading: string;
      mockups: Tile[];
      /** White pills that sit left and right of the picture, odd ones
       *  on the left and even on the right, top to bottom. A bracketed
       *  value drops the whole chip. */
      chips?: { value: string; label: string }[];
    }
  /** The one-sentence summary under the hero. */
  | { kind: 'lede'; text: string }
  /** Role / team / timeline / platform, between two rules. */
  /** `note` is a quieter second line under the value — the duration
   *  under a timeline's year. Bracketed notes are dropped like any
   *  other unfinished text. */
  | { kind: 'meta'; items: { label: string; value: string; note?: string }[] }
  /** Eyebrow and serif heading left, paragraphs right. Opens a band. */
  | {
      kind: 'section';
      eyebrow?: string;
      heading: string;
      body?: string[];
      tone?: Tone;
      /**
       * What the index rail down the right calls this section.
       * Omitted it uses the eyebrow, or the heading. `false` keeps
       * the section off the rail entirely — which is how a run of
       * numbered sections becomes one bar: the first names the run,
       * the rest opt out.
       */
      rail?: string | false;
    }
  /** One rounded panel split into columns by hairlines, a note at the
      foot of each. The "who this is for" row. */
  | { kind: 'tiles'; items: Tile[]; notes?: { label: string; text: string }[] }
  /** `callouts` flanks two screenshots with numbered notes, `groups` is
      the bordered two-up on the dark band, `steps` numbers them 01–04
      under a picture each. */
  | { kind: 'cards'; layout: 'callouts' | 'groups' | 'steps'; items: Card[] }
  /**
   * A screen held in a panel with its points called out around it.
   * `before` puts the old screen beside it with an arrow between.
   * `flank` splits the points either side, the default stacks them on
   * the right.
   */
  | { kind: 'showcase'; tile: Tile; before?: Tile; points: Card[]; side?: 'flank' | 'right' }
  /** Big number cards. */
  | { kind: 'stats'; items: { value: string; label: string; highlight?: boolean }[] }
  /** A large serif statement, centred. */
  | { kind: 'statement'; text: string }
  /** Tiles at full width, captioned underneath. */
  | { kind: 'figure'; items: Tile[] };

export type CaseStudy = {
  slug: string;
  /** Browser tab and search result. */
  title: string;
  description: string;
  /**
   * The opening band's colour, so every project opens on the same
   * gradient in its own palette: `warm` rises from the top right,
   * `cool` from the bottom left, and `base` is what they sit on.
   *
   * `base` matters as much as the glows. Left out it is the site's
   * navy, which reads as blue however warm the glows are — a project
   * whose colour is not blue has to say so here.
   *
   * Pick all three dark. White sits on this band.
   */
  heroTint?: { warm: string; cool: string; base?: string };
  blocks: Block[];
};

/** Unfinished copy the renderer must not print. */
export const isTodo = (value: string) => value.trim().startsWith('[');

/** Strips the *emphasis* marks, leaving the words. */
export const plain = (text: string) => text.replace(/\*/g, '');

/** The anchor a section block is given, derived from its own words so
 *  it stays stable as long as the heading does. */
export const sectionId = (block: Extract<Block, { kind: 'section' }>) =>
  'sec-' +
  plain(block.eyebrow ?? block.heading)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Every section on the page, for the index rail down the right —
 *  minus the ones that opted out with `rail: false`. */
export const sectionsOf = (study: CaseStudy) =>
  study.blocks
    .filter((b): b is Extract<Block, { kind: 'section' }> => b.kind === 'section')
    .filter((b) => b.rail !== false)
    .map((b) => ({ id: sectionId(b), label: plain(b.rail || b.eyebrow || b.heading) }));
