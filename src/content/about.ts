/**
 * Every word on /about. Edit here, not in the component.
 * Text is exactly as it appears in design/specs/about.md — including
 * the two typos ("detil", "learnign") and the repeated sentence in
 * 2026, which are logged in CONTENT-TODO.md awaiting your decision.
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
  /** Placeholder label for the picture above it. */
  tile: string;
  /** Leading English run, if the entry starts in English. */
  lead?: string;
  /** Thai run — rendered with lang="th" so it gets the Thai font. */
  thai?: string;
  /** Trailing English run. */
  trail?: string;
  /** Figma staggers the 1st and 3rd columns down by 64px. */
  offset: boolean;
};

export const JOURNEY: JourneyEntry[] = [
  {
    year: '2024',
    tile: 'Mockup: first product',
    thai:
      'ร่วมสร้างและออกแบบ on ScoreOBE+ ที่มีการขาย pitching และทำงาน freelance ให้กับ ระบบ SDQueue ของทางมหาลัย',
    offset: true,
  },
  {
    year: '2025',
    tile: 'Mockup: research moment',
    lead: 'Graduated with first-class honours',
    thai: 'สาขาวิศวกรรมคอมพิวเตอร์ มหาวิทยาลัยเชียงใหม่',
    offset: false,
  },
  {
    year: '2026',
    tile: 'Photo: graduation',
    trail:
      'Designing PropTech products at Livinginsider, focused on workflows, create post property detil design systems and AI-assisted design. Currently designing PropTech products at Livinginsider.',
    offset: true,
  },
  {
    year: 'Now',
    tile: 'Mockup: current work',
    trail:
      'Designing PropTech products and use AI Playground for learnign to improve the workflow',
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
