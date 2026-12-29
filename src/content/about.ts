/**
 * Every word on /about. Edit here, not in the component.
 *
 * The journey copy is the version you sent on 2026-12-29 — all four
 * entries in English, which retires the old Thai runs and the two
 * typos ("detil", "learnign") that were logged in CONTENT-TODO.md.
 */

export const ABOUT_PAGE = {
  eyebrow: 'About me',
  heading: 'Somewhere between logic and creativity.',
  intro:
    "Hi, I'm Worapitcha, but you can call me Dream! I'm a UX/UI Designer based in Thailand",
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
  /** Placeholder label for the picture above it. */
  tile: string;
  /** Figma staggers the 1st and 3rd columns down by 64px. */
  offset: boolean;
};

export const JOURNEY: JourneyEntry[] = [
  {
    year: '2024',
    body: 'Designed and developed **SDQueue**, an **end-to-end digital queuing system** for Chiang Mai University, as a freelance project during my university studies.',
    tile: 'SDQueue',
    offset: true,
  },
  {
    year: '2025',
    body: 'Graduated with **First-Class Honours in Computer Engineering** from Chiang Mai University and began my design career at **Livinginsider**.',
    tile: 'Graduation',
    offset: false,
  },
  {
    year: '2026',
    body: 'Designed PropTech experiences at Livinginsider, focusing on **property listing creation and editing**, scaling design systems, and designing AI-powered features, alongside freelance work for **Puff & Pi Thai Catering**.',
    tile: 'Livinginsider product work',
    offset: true,
  },
  {
    year: 'Now',
    body: 'Continuing as a **UX/UI Designer at Livinginsider**, making property discovery more intuitive while exploring **how AI can enhance my design workflow**.',
    tile: 'AI design workflow',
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
