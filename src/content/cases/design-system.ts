import type { CaseStudy } from './types';

/**
 * Copy is transcribed from the Figma frames as written. Three values in
 * the meta row and one stat were still placeholders in the design; they
 * stay in [brackets] here so the renderer drops them, and they are
 * listed in CONTENT-TODO.md. The timeline is the one you gave directly:
 * 2025 to 2026.
 */
export const DESIGN_SYSTEM: CaseStudy = {
  slug: 'design-system',
  title: 'Design System',
  description:
    "Building a scalable design system to make product development faster and more consistent across Livinginsider’s web and mobile surfaces.",
  /* Blue and green, as you asked — Create/Edit Post has since moved
     to the pixelParade palette, so these two no longer match. Say
     the word and this one follows it. */
  heroTint: { warm: '#2F5744', cool: '#24465E' },
  blocks: [
    {
      kind: 'hero',
      eyebrow: 'Livinginsider — Design Systems',
      heading:
        'Building a scalable design system to make product development *faster and more consistent*',
      mockups: [
        { label: 'Color', ratio: '4 / 3' },
        { label: 'Typography', ratio: '4 / 3' },
        { label: 'Components', ratio: '4 / 3' },
        { label: 'Patterns', ratio: '4 / 3' },
        { label: 'Pages', ratio: '4 / 3' },
      ],
    },
    {
      kind: 'lede',
      text: "As Livinginsider’s product surfaces grew, every new feature was *re-solving the same foundational UI problems*.",
    },
    {
      kind: 'meta',
      // The same four facts, in the same order, as every other case
      // study: role, team, timeline, status. Platform is gone — it
      // was never on Credit & Package and the row is a format now.
      items: [
        { label: 'My role', value: 'UX/UI Designer' },
        { label: 'Team', value: '[Who you worked with]' },
        { label: 'Timeline', value: '2025–2026', note: '[How long]' },
        { label: 'Status', value: 'In development' },
      ],
    },
    {
      kind: 'section',
      eyebrow: 'Overview',
      heading: 'One system for *every surface*',
      body: [
        "As Livinginsider’s product surfaces grew across MyStock and other internal tools, this project consolidated recurring patterns into a single, scalable design system shared across web and mobile.",
      ],
    },
    { kind: 'figure', items: [{ label: 'Design system overview', ratio: '16 / 9' }] },
    {
      kind: 'section',
      eyebrow: 'The challenge',
      heading: 'No *shared language*',
      body: [
        'Design and engineering were duplicating effort because there was no shared language for components, spacing, or interaction patterns.',
      ],
    },
    { kind: 'figure', items: [{ label: 'One-off UI before the system', ratio: '16 / 9' }] },
    {
      kind: 'tiles',
      items: [
        { label: 'UI audit', ratio: '4 / 3' },
        { label: 'Inconsistent patterns', ratio: '4 / 3' },
      ],
    },
    {
      kind: 'section',
      eyebrow: 'Process',
      heading: 'How I *got there*',
    },
    {
      kind: 'cards',
      layout: 'steps',
      items: [
        {
          title: 'Audited',
          body: 'Audited existing product surfaces to identify recurring UI patterns and inconsistencies.',
          tile: { label: 'The audit', ratio: '4 / 3' },
        },
        {
          title: 'Defined',
          body: "Defined core design tokens — color, spacing, typography — as the system’s foundation.",
          tile: { label: 'The tokens', ratio: '4 / 3' },
        },
        {
          title: 'Built',
          body: 'Built a component library in Figma paired with documented usage guidelines.',
          tile: { label: 'The component library', ratio: '4 / 3' },
        },
        {
          title: 'Partnered',
          body: 'Partnered with engineering to align component behaviour with implementation in Storybook.',
          tile: { label: 'Storybook', ratio: '4 / 3' },
        },
      ],
    },
    {
      kind: 'section',
      heading: 'From *tokens to components*',
      tone: 'dark',
    },
    {
      kind: 'figure',
      items: [
        { label: 'The tokens', caption: 'Tokens', ratio: '4 / 3' },
        { label: 'The components', caption: 'Components', ratio: '4 / 3' },
        { label: 'Storybook', caption: 'Storybook', ratio: '4 / 3' },
      ],
    },
    {
      kind: 'section',
      eyebrow: 'The result',
      heading: 'A *shared foundation*',
      body: [
        'Product teams now build on a shared, documented component library instead of one-off styling, reducing design-to-dev handoff time and giving every new feature a consistent foundation.',
      ],
    },
    {
      kind: 'stats',
      items: [
        { value: '40+', label: 'components in the library' },
        { value: '1 library', label: 'shared and documented' },
        { value: '[Metric]', label: 'Handoff time, before and after', highlight: true },
      ],
    },
    { kind: 'figure', items: [{ label: 'Design system overview', ratio: '16 / 9' }] },
    {
      kind: 'figure',
      items: [
        { label: 'Components in use', ratio: '4 / 3' },
        { label: 'Documentation', ratio: '4 / 3' },
      ],
    },
  ],
};
