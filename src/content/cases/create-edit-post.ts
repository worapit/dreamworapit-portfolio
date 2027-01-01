import type { CaseStudy } from './types';

/**
 * Copy transcribed from the Create Post V.4 frames as written.
 *
 * Two things the frames say that are not here, both in
 * CONTENT-TODO.md: a fifth meta column, PLATFORM · "Website and app",
 * dropped so every case study carries the same four facts; and the
 * three step names in the 11 → 3 diagram, which the frame still has
 * as [Step 1 name], [Step 2 name], [Step 3 name].
 *
 * No pictures. The frames draw their own UI rather than placing
 * exports, and the older portfolio has no Create Post page to pull
 * from, so every panel here is a labelled slot.
 */
export const CREATE_EDIT_POST: CaseStudy = {
  slug: 'create-edit-post',
  title: 'Create/Edit Post',
  description:
    'Livinginsider is one of Thailand’s leading property websites. I redesigned how people create and edit a listing, so the website and the app can work the same way.',
  /* The pixelParade hero you sent, sampled on a 7 × 5 grid: green
     out of the top right, rose out of the bottom left, over sand.
     `warm` and `cool` are positions rather than temperatures — top
     right and bottom left — which is why the green is in `warm`.

     This one is light. Note the contrast in CONTENT-TODO.md. */
  heroTint: { warm: '#729D8D', cool: '#CD98A4', base: '#AEA388' },
  blocks: [
    {
      kind: 'hero',
      eyebrow: 'Livinginsider — Create Post V.4 · In Progress',
      heading: 'Posting a property in *3 steps* instead of 11',
      mockups: [{ label: 'The three-step form, with its preview and the app beside it', ratio: '16 / 10' }],
    },
    {
      kind: 'lede',
      text: 'Livinginsider is one of Thailand’s leading property websites. I redesigned how people create and edit a listing, so the website and the app can *work the same way*.',
    },
    {
      kind: 'meta',
      items: [
        { label: 'My role', value: 'UX/UI Designer' },
        { label: 'Team', value: 'Senior UX/UI Designer' },
        { label: 'Timeline', value: 'Sep 2025 – Sep 2026' },
        { label: 'Status', value: 'In progress' },
      ],
    },

    {
      kind: 'section',
      eyebrow: 'The problem',
      tone: 'tint',
      heading: 'A long form *that was hard to go back to*',
      body: ['Slow for people, different on each platform, and hard to build on.'],
    },
    {
      kind: 'cards',
      layout: 'groups',
      items: [
        {
          title: '11 steps to post',
          body: 'Too many, and hard to go back.',
          tile: { label: 'Eleven stacked steps, the last one numbered 11', ratio: '4 / 3' },
        },
        {
          title: 'Two different products',
          body: 'Website and app did not match.',
          tile: { label: 'The website layout beside the app layout, unequal', ratio: '4 / 3' },
        },
        {
          title: 'No room for new needs',
          body: 'New features could not fit.',
          tile: { label: 'A form with a dashed slot where a new feature would go', ratio: '4 / 3' },
        },
      ],
    },

    {
      kind: 'section',
      heading: 'From 11 steps *to just 3*',
      body: ['Related information is grouped and put in a new order, ready for AI to help write.'],
    },
    {
      kind: 'figure',
      items: [
        {
          label: 'Eleven steps before, three after',
          caption: 'Before: 11 steps. Now: 3 steps.',
          ratio: '16 / 9',
        },
      ],
    },

    {
      kind: 'section',
      eyebrow: '01 · Create post',
      tone: 'tint',
      heading: 'Creating a listing: *fewer steps, more choice*',
      body: ['Every change below removes a step, a guess, or a limit.'],
    },
    { kind: 'figure', items: [{ label: 'The three-step create flow end to end', ratio: '16 / 9' }] },

    {
      kind: 'section',
      eyebrow: '02 · Edit post',
      heading: 'Editing a listing: *change a lot, save once*',
      body: ['Open any topics, change everything, press “Update listing” once.'],
    },
    {
      kind: 'cards',
      layout: 'groups',
      items: [
        {
          title: 'Edit many topics in one go',
          body: 'No need to save each part. One button updates the whole listing.',
          tile: { label: 'A list of topics, three marked Edited, one Update listing button', ratio: '4 / 3' },
        },
        {
          title: 'Change the listing type',
          body: 'Switch type even after publishing, for 50 credits.',
          tile: { label: 'Sell switching to Rent, at a cost of 50 more credits', ratio: '4 / 3' },
        },
        {
          title: 'Tools to grow a listing',
          body: 'Boost, Pin and Extend sit together in one place.',
          tile: { label: 'Boost, Pin and Extend side by side', ratio: '4 / 3' },
        },
        {
          title: 'Packages, credits and sharing',
          body: 'A section suggests a package or credits, and people can now share their listing.',
          tile: { label: 'A suggested package beside a share control', ratio: '4 / 3' },
        },
      ],
    },

    {
      kind: 'section',
      eyebrow: '03 · Image management',
      tone: 'dark',
      heading: 'Photos: sort many at once, *or one by one*',
      body: ['Group photos by category, select many, and add captions.'],
    },
    {
      kind: 'figure',
      items: [
        {
          label: 'Photos grouped into Bedroom and Kitchen, three selected, one open for editing',
          ratio: '16 / 9',
        },
      ],
    },
    {
      kind: 'cards',
      layout: 'groups',
      items: [
        {
          title: 'Group by category',
          body: 'Photos are sorted into groups, such as bedroom or kitchen.',
        },
        { title: 'Select many', body: 'Move or manage several photos at the same time.' },
        { title: 'Edit one', body: 'Change a single photo and add its caption.' },
      ],
    },

    {
      kind: 'section',
      eyebrow: '04 · Property detail album',
      heading: 'For buyers and renters: *find the right photo fast*',
      body: ['People go straight to the kind of photo they want.'],
    },
    {
      kind: 'figure',
      items: [
        {
          label: 'The album filtered to Bedroom, one photo large and the rest beside it',
          ratio: '16 / 9',
        },
      ],
    },

    {
      kind: 'section',
      tone: 'tint',
      heading: 'What made it hard, *and what I did*',
      body: ['Most of the work was in the details.'],
    },
    {
      kind: 'cards',
      layout: 'groups',
      items: [
        { title: 'Two platforms', body: 'Checked every flow and edge case on both.' },
        { title: 'New system', body: 'Updated my files with each new version.' },
        { title: 'Many reviews', body: 'Found missing cases with a senior designer.' },
        { title: 'Shared system', body: 'Looked after some components and tokens.' },
        { title: 'Clear handoff', body: 'Reorganised files so the team could start fast.' },
      ],
    },

    {
      kind: 'section',
      heading: 'Where it is *now*',
      body: [
        'The project is still in progress. I will add results from real users here when they are ready.',
      ],
    },
    {
      kind: 'stats',
      items: [
        { value: '11 → 3', label: 'steps to create a listing' },
        { value: '1 update', label: 'for many changes in Edit Post' },
        /* The frame's third card is still [Metric] in a yellow box.
           The row draws two until it is written. */
        { value: '[Metric]', label: 'time to post, before and after', highlight: true },
      ],
    },
  ],
};
