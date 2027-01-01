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

/** The four `problems` icons, by what they stand for rather than by
 *  the Phosphor name — the renderer owns that mapping. */
export type ProblemIcon = 'queue' | 'scholarship' | 'waiting' | 'feedback';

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
      /** true runs the picture off the bottom of the band instead of
       *  fitting it above the fold — the phones are cut by the edge
       *  of the screen, which is what makes you scroll. */
      crop?: boolean;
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
  /** `quotes` drops the card entirely: the words in the serif, the
      name under them, nothing drawn round either. */
  | { kind: 'cards'; layout: 'callouts' | 'groups' | 'steps' | 'quotes'; items: Card[] }
  /**
   * A screen held in a panel with its points called out around it.
   * `before` puts the old screen beside it with an arrow between.
   * `flank` splits the points either side, the default stacks them on
   * the right.
   */
  | { kind: 'showcase'; tile: Tile; before?: Tile; points: Card[]; side?: 'flank' | 'right' }
  /**
   * Text and a small picture on one side, one big picture on the
   * other, the two pictures sharing a bottom edge. The numbered
   * solutions run on this. `flip` puts the big picture on the left.
   */
  | {
      kind: 'split';
      eyebrow: string;
      heading: string;
      body?: string;
      main: Tile;
      small: Tile;
      flip?: boolean;
      rail?: string | false;
    }
  /** Four cards, each an icon over a number, a title and a line. */
  | { kind: 'problems'; items: { icon: ProblemIcon; title: string; body: string }[] }
  /**
   * A band of its own in the picture's own blue, the full width of
   * the page rather than the reading container. The heading sits
   * centred in the blue and the picture carries the same blue at its
   * top edge, so the two meet with no seam.
   */
  | {
      kind: 'tracker';
      eyebrow: string;
      heading: string;
      body?: string;
      tile: Tile;
      rail?: string | false;
    }
  /** A cover with a play button. The YouTube player is only fetched
   *  once you press it, and from the no-cookie domain. */
  | { kind: 'video'; youtubeId: string; label: string; cover?: string }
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

/** Every block that opens a section of the page: one that carries its
 *  own heading, and so its own anchor and its own bar on the rail. */
export type HeadedBlock = Extract<Block, { kind: 'section' | 'split' | 'tracker' }>;

const HEADED = ['section', 'split', 'tracker'];

const isHeaded = (b: Block): b is HeadedBlock => HEADED.includes(b.kind);

/** The anchor a section block is given, derived from its own words so
 *  it stays stable as long as the heading does. */
export const sectionId = (block: HeadedBlock) =>
  'sec-' +
  plain(block.eyebrow ?? block.heading)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Every section on the page, for the index rail down the right —
 *  minus the ones that opted out with `rail: false`. */
export const sectionsOf = (study: CaseStudy) =>
  study.blocks
    .filter(isHeaded)
    .filter((b) => b.rail !== false)
    .map((b) => ({ id: sectionId(b), label: plain(b.rail || b.eyebrow || b.heading) }));
