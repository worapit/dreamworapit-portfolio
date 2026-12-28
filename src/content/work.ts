import type { ProjectCardProps } from '@/components/showcase/ProjectCard';

/**
 * Every word on /work. Edit here, not in the component.
 * Text is exactly as it appears in design/specs/work.md.
 */

export const WORK_PAGE = {
  eyebrow: 'Work',
  /** "Problems" is italic in Figma; the rest is regular. */
  headingItalic: 'Problems',
  headingRest: " I've worked on.",
  intro: "A little collection of challenges, ideas, and things I've helped bring to life.",
  sectionLabel: 'Professional Work',
} as const;

/**
 * Six cards, three per row.
 *
 * SDQueue shows the arrow, matching the Figma frame, but has no href
 * yet so the card is not clickable. Add `href` here the moment you
 * have a URL and it becomes a normal card — nothing else to change.
 */
export const WORK_PROJECTS: ProjectCardProps[] = [
  { title: 'Create/Edit Post', client: 'Livinginsider', href: '/work/create-edit-post' },
  { title: 'Design System', client: 'Livinginsider', href: '/work/design-system' },
  { title: 'Credit & Package', client: 'Livinginsider', href: '/work/credit-package' },
  { title: 'SDQueue', client: 'Student Development Unit, CMU', showArrow: true },
  { title: 'AI Search', client: 'Livinginsider', comingSoon: true },
  { title: 'Property Detail', client: 'Livinginsider', comingSoon: true },
];

export const CONTACT = {
  status: 'Available for Freelance • Collaborations',
  action: 'Contact Me',
} as const;
