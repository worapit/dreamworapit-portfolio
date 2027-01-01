import type { CaseStudy } from './types';

/**
 * Copy is transcribed from the Figma frames as written. The two labels
 * on the Solution 01 annotation were cut off at the edge of the
 * exported image and are left out rather than guessed — see
 * CONTENT-TODO.md.
 */
export const CREDIT_PACKAGE: CaseStudy = {
  slug: 'credit-package',
  title: 'Credit & Package',
  description:
    'Designing a credit purchase experience that fits each user group, helping users understand the value of each package and decide to post more easily.',
  /* The ScoreOBE+ hero you sent, sampled on a 7 × 7 grid: slate blue
     in the bottom-left corner, sand across the top right, over a
     grey that is neither. Note the contrast — see CONTENT-TODO.md. */
  heroTint: { warm: '#9B8976', cool: '#58647D', base: '#8A8C92' },
  blocks: [
    {
      kind: 'hero',
      eyebrow: 'Livinginsider — Monetization UX',
      heading: 'Helping users choose *the right package* before publishing.',
      mockups: [
        { label: 'Package 1', ratio: '9 / 16' },
        { label: 'Package 2, the recommended one', ratio: '9 / 16' },
        { label: 'Package 3', ratio: '9 / 16' },
      ],
    },
    {
      kind: 'lede',
      text: 'Designing a credit purchase experience that *fits each user group*, helping users understand the value of each package and decide to post more easily.',
    },
    {
      kind: 'meta',
      // Four, so the row reads as two lines of two.
      items: [
        { label: 'My role', value: 'UX/UI Designer' },
        { label: 'Team', value: 'Senior UX/UI Designer\nDevelopers' },
        { label: 'Timeline', value: '2025', note: '5 days' },
        { label: 'Status', value: 'In production' },
      ],
    },
    {
      kind: 'section',
      eyebrow: 'Overview',
      heading: 'How this project *started*.',
      body: [
        "Livinginsider uses a credit system for posting listings, and it is one of the business’s key sources of revenue. This project started with one question: how can we help new users understand the value of credits, and make buying them an easier decision?",
      ],
    },
    {
      kind: 'tiles',
      items: [
        { label: 'Credit and package overview', ratio: '4 / 3' },
        { label: 'Credit and package overview', ratio: '4 / 3' },
        { label: 'Credit and package overview', ratio: '4 / 3' },
      ],
      notes: [
        {
          label: 'Target flow',
          text: "Users who want to publish a listing but don’t have enough credits",
        },
        { label: 'Primary focus', text: 'New users who have never bought credits' },
        {
          label: 'Secondary users',
          text: 'Existing users who run out of credits while publishing',
        },
      ],
    },
    {
      kind: 'section',
      eyebrow: 'The challenge',
      tone: 'tint',
      heading: "Why don’t new users *want to pay*?",
      body: [
        'Data from the development team showed that some new users left the listing flow at the point where they had to buy credits before publishing.',
        'With other platforms letting people post for free, it raised a question: why should users choose to pay us?',
        "So our goal wasn’t just to get more people buying credits. It was to help users understand what they’re paying for, and why posting on Livinginsider is worth the money.",
      ],
    },
    {
      kind: 'cards',
      layout: 'callouts',
      items: [
        {
          tag: 'Problem 01',
          title: 'Saw the price, *then left*.',
          body: 'Some new users left the flow when they found out they had to pay before publishing.',
          tile: { label: 'The old screen', ratio: '9 / 16' },
        },
        {
          tag: 'Problem 02',
          title: 'Unclear *costs*.',
          body: "The old screen didn’t clearly show how long a listing lasts or how auto-renewal works.",
          tile: { label: 'The old screen', ratio: '9 / 16' },
        },
      ],
    },
    {
      kind: 'section',
      eyebrow: 'Key insight',
      heading: 'Different users, *different value*.',
      tone: 'dark',
      body: [
        "The problem isn’t just the price of credits. Each user group sees the value of credits differently, so recommending the same package to everyone doesn’t work.",
      ],
    },
    {
      kind: 'cards',
      layout: 'groups',
      items: [
        {
          tag: 'Group 01',
          title: 'Owner',
          body: "Has only a few properties, and some may post just once. So they’re not sure buying credits is worth it when other platforms let them post for free.",
          tile: { label: 'A first-time poster', ratio: '4 / 3' },
        },
        {
          tag: 'Group 02',
          title: 'Agent',
          body: 'Has many properties and posts regularly, so they see the value of credits they can use many times, and want to compare which package fits their workload.',
          tile: { label: 'A regular agent', ratio: '4 / 3' },
        },
      ],
    },
    {
      kind: 'statement',
      text: "The problem isn’t just the price of credits. Each user group *sees the value of credits differently*, so recommending the same package to everyone doesn’t work.",
    },
    {
      kind: 'section',
      eyebrow: 'Solution 01',
      heading: 'The *right package* for each user group.',
      body: [
        'Instead of showing everyone the same default package, I tailored the recommendation to how each group uses the platform, while still letting users compare and choose a different package themselves.',
      ],
    },
    {
      kind: 'showcase',
      side: 'flank',
      tile: { label: 'The package selection screen', ratio: '9 / 16' },
      points: [
        {
          title: 'Compare at a glance',
          body: 'Agents want to compare which package fits their workload, so they need to see the difference in price and benefits right away.',
        },
        {
          title: 'Recommendations by user type',
          body: "Each group sees value differently, so the system recommends a starting package for Owners or Agents, but still lets users choose freely so they don’t feel pushed.",
        },
        {
          title: 'Less hesitation on the first purchase',
          body: "Owners aren’t sure credits are worth it yet. A first-purchase offer helps reduce hesitation before their first listing.",
        },
      ],
    },
    {
      kind: 'section',
      eyebrow: 'Solution 02',
      heading: 'Key information, *before they buy*.',
      body: [
        "From Problem 02, users didn’t know the renewal cost or expiry date. So the information was reordered around what users need to know before deciding: cost, expiry date, and renewal terms. This helps them clearly understand what they’re buying.",
      ],
    },
    {
      kind: 'showcase',
      before: {
        label: 'The old screen',
        caption: 'Old order: credits left \u2192 price \u2192 auto-renew',
        ratio: '9 / 16',
      },
      tile: { label: 'The reordered screen', ratio: '9 / 16' },
      points: [
        { title: 'Price first', body: 'Users see the cost before anything else.' },
        { title: 'Expiry date', body: 'How long the listing will stay live.' },
        { title: 'Credits left', body: 'Then whether they have enough credits.' },
        { title: 'Auto-renew', body: 'Offered only once users have enough credits.' },
      ],
    },
    {
      kind: 'section',
      eyebrow: 'Outcome & reflection',
      /* Was "What we shipped, and what I learned." — the frame's own
         words, changed on your say-so so no case study leads with
         "what I learned" any more. The body below is untouched; it
         still opens on that phrase. See CONTENT-TODO.md. */
      heading: 'What we shipped, *and what it changed*.',
      body: [
        'The new credit purchase and package selection flow helps users understand the differences between packages, the costs, and the terms before they decide.',
        "What I learned: designing for business goals doesn’t always mean pushing users to spend more. It means understanding how each group sees value, then helping them decide with confidence.",
      ],
    },
    { kind: 'figure', items: [{ label: 'The final experience', ratio: '16 / 9' }] },
  ],
};
