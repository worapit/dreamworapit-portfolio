/**
 * Every word on /about. Edit here, not in the component.
 *
 * The journey copy is the version you sent on 2026-12-29 — all four
 * entries in English, which retires the old Thai runs and the two
 * typos ("detil", "learnign") that were logged in CONTENT-TODO.md.
 */

export const ABOUT_PAGE = {
  eyebrow: 'About me',
  /* One style the whole way across. "logic" and "creativity" were
     the accent italic for a day; they now match "and" — same ink,
     same upright serif — so nothing in the line is picked out.
     /work's heading still has its accent word, so the
     .t-display-page em rule stays in type.css for that one. */
  heading: 'Somewhere between logic and creativity.',
  /* **double asterisks** render semibold — see emphasise() in about/page.tsx. */
  intro:
    "Hello, I'm **Dream Worapitcha**, a **UX/UI Designer** based in Thailand with a background in **Computer Engineering**. I currently design **PropTech experiences at Livinginsider**.",
  journeyLabel: 'My journey',
  offDutyLabel: 'And on my days off',
} as const;

export type JourneyEntry = {
  /** The year shown on the page. */
  year: string;
  /**
   * The paragraph. Text wrapped in **double asterisks** is the part
   * that carries the point — it renders semibold in the primary ink
   * so the column can be skimmed. Keep it to a few runs per entry,
   * or nothing stands out.
   */
  body: string;
  /**
   * With `src` set this is the photo's alt text; without it, the
   * label printed inside the grey placeholder.
   */
  tile: string;
  /** A real file under /public. Entries without one stay placeholders. */
  src?: string;
  /** Figma staggers the 1st and 3rd columns down by 64px. */
  offset: boolean;
};

export const JOURNEY: JourneyEntry[] = [
  {
    year: '2024',
    body: 'Designed and developed **SDQueue**, an **end-to-end digital queuing system** for Chiang Mai University, as a **freelance project** during my university studies.',
    /* Alt text, not a slot name — this one has a real picture. */
    tile: 'SDQueue on a tablet: the counter dashboard, its broadcast-notification panel, and the alerts students receive',
    src: '/images/journey-2024.jpg',
    offset: true,
  },
  {
    year: '2025',
    body: 'Graduated with **First-Class Honours in Computer Engineering** from Chiang Mai University and began my design career at **Livinginsider**.',
    /* Alt text, not a slot name — this one has a real picture. */
    tile: 'A Chiang Mai University degree certificate on graduation day',
    src: '/images/journey-2025.jpg',
    offset: false,
  },
  {
    year: '2026',
    body: 'Designed PropTech experiences at Livinginsider, focusing on **property listing creation and editing**, **scaling design systems**, and designing **AI-powered features**.',
    /* Alt text now, not a slot name — this one has a real picture.
       Describes only what is visibly in the frame; rewrite it if you
       would rather it said something else. */
    tile: 'Beside the Livinginsider NEXT 9.0 stand',
    src: '/images/journey-2026.jpg',
    offset: true,
  },
  {
    year: 'Now',
    body: 'Continuing as a **UX/UI Designer at Livinginsider**, making property discovery more intuitive while exploring **AI-enhanced design workflows**.',
    /* Alt text, not a slot name — this one has a real picture. It
       names what is on the screen and nothing else; the listings and
       prices in the shot are the product's, not claims of yours. */
    tile: 'The Livii assistant on screen at Livinginsider NEXT 9.0',
    src: '/images/journey-now.jpg',
    offset: false,
  },
];

export type OffDutyTile = { tile: string; caption: string };

export const OFF_DUTY: OffDutyTile[] = [
  { tile: 'Journal', caption: 'AI Playground' },
  { tile: 'Artwork', caption: 'Vibe coding' },
  { tile: 'Movie reviews', caption: 'Podcast' },
  { tile: 'Videos', caption: 'Videos' },
];
