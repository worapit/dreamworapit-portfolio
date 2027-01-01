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
  /** The dark opening band: eyebrow, serif heading, a row of mockups. */
  | { kind: 'hero'; eyebrow: string; heading: string; mockups: Tile[] }
  /** The one-sentence summary under the hero. */
  | { kind: 'lede'; text: string }
  /** Role / team / timeline / platform, between two rules. */
  | { kind: 'meta'; items: { label: string; value: string }[] }
  /** Eyebrow and serif heading left, paragraphs right. Opens a band. */
  | { kind: 'section'; eyebrow?: string; heading: string; body?: string[]; tone?: Tone }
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
  blocks: Block[];
};

/** Unfinished copy the renderer must not print. */
export const isTodo = (value: string) => value.trim().startsWith('[');
