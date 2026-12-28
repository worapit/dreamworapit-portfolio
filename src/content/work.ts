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
 * SDQueue has an arrow in the Figma frame, but you told me you have no
 * URL for it yet and asked for no arrow and no link — so it ships with
 * neither. Give me a URL and it becomes a normal card.
 */
export const WORK_PROJECTS: ProjectCardProps[] = [
  { title: 'Create/Edit Post', client: 'Livinginsider', href: '/work/create-edit-post' },
  { title: 'Design System', client: 'Livinginsider', href: '/work/design-system' },
  { title: 'Credit & Package', client: 'Livinginsider', href: '/work/credit-package' },
  { title: 'SDQueue', client: 'Student Development Unit, CMU' },
  { title: 'AI Search', client: 'Livinginsider', comingSoon: true },
  { title: 'Property Detail', client: 'Livinginsider', comingSoon: true },
];

export const CONTACT = {
  status: 'Available for Freelance • Collaborations',
  action: 'Contact Me',
} as const;
