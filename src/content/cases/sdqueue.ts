import type { CaseStudy } from './types';

/**
 * Copy transcribed from the SDQueue+ v2 frames as written, in the
 * order the frames run. Nothing is paraphrased and no number is
 * added — 4.9 / 5, 537 and 40 days are the frames' own.
 *
 * Built against design/sdqueue-v2 (PROMPT.md, SPEC.md and the
 * reference page), which is the layout this page had been missing:
 * text and a small picture beside one tall picture, problem cards
 * with icons, and a tracker band the full width of the page. The
 * reading container is still 896.
 *
 * No `heroTint`: this hero is plain navy with no glow, which is what
 * the frame draws. The gold-and-purple wash the page carried before
 * is gone with it.
 *
 * The pictures are the kit's own exports, in their blue version,
 * copied into /public/work/sdqueue. Each ratio below is the file's
 * own, so nothing is cropped. They carry real student names and ID
 * numbers — see CONTENT-TODO.md before this goes anywhere public.
 */
export const SDQUEUE: CaseStudy = {
  slug: 'sdqueue',
  title: 'SDQueue+',
  description:
    'A queue system for the Engineering Student Development Unit at Chiang Mai University. Students follow their queue live, and staff run the whole service from one place.',
  blocks: [
    {
      kind: 'hero',
      eyebrow: 'SDQueue+ — Chiang Mai University',
      /* Two lines, breaking where the frame breaks. A non-breaking
         hyphen (U+2011) in “real‑time” so the first line cannot
         split again at the dash. At 896 and 56px there is no
         two-line break the browser can find on its own — both
         halves would have to be under 34 characters and neither
         is — so the \n here is also what earns the title its own
         wider measure. See .case-hero__title[data-wrap]. */
      heading: 'Turning a paper queue into *real‑time\nupdates* queue system',
      /* One file, not three: the export is already the three phones
         arranged, cut out on transparency, so it is drawn bare and
         the navy runs behind it. */
      mockups: [
        {
          label:
            'Three phones showing queue management, the sign-in screen and a student’s live ticket',
          ratio: '753 / 880',
          src: '/work/sdqueue/hero.png',
          bare: true,
        },
      ],
      /* Cut off by the bottom of the screen, the way the frame draws
         it — the picture carries on below the fold. */
      crop: true,
      /* The two figures the frame floats either side of the phones.
         Both are repeated in the result section further down. */
      chips: [
        { value: '4.9 / 5', label: 'user satisfaction' },
        { value: '537', label: 'users took part' },
      ],
    },
    {
      kind: 'lede',
      text: 'A queue system for the Engineering Student Development Unit at Chiang Mai University. Students follow their queue live, and staff run the whole service *from one place*.',
    },
    {
      kind: 'meta',
      /* The same four facts, in the same order, as every other case
         study: role, team, timeline, status. */
      items: [
        { label: 'My role', value: 'UX/UI Designer\nFrontend Developer' },
        {
          label: 'Team',
          value: 'UX/UI Designer\nFrontend Developer\nFullstack Developer',
        },
        { label: 'Timeline', value: 'Nov 2024 – Mar 2025', note: '5 months' },
        { label: 'Status', value: 'In Production' },
      ],
    },

    {
      kind: 'section',
      heading: 'Overview: one queue,\n*two sides*',
      rail: 'Overview',
      body: [
        'SDQueue+ replaces the paper-based queue at the Student Development Unit with a real-time platform for both students and staff.',
      ],
    },
    {
      kind: 'figure',
      items: [
        {
          label: 'Staff screens, notifications and SDQueue+ on a tablet',
          ratio: '1120 / 489',
          src: '/work/sdqueue/overview-blue.jpg',
        },
      ],
    },
    {
      kind: 'cards',
      layout: 'groups',
      items: [
        {
          title: 'For students',
          body: 'Send a request and follow its status in real time.',
        },
        {
          title: 'For staff',
          body: 'Manage the workload and give each task to the right person.',
        },
      ],
    },

    {
      kind: 'section',
      tone: 'tint',
      heading: 'The challenge: a queue\n*that left everyone guessing*',
      rail: 'The challenge',
      body: [
        'We found four problems. Two were about staff time, and two were about information that nobody could see.',
      ],
    },
    {
      kind: 'problems',
      items: [
        { icon: 'queue', title: 'Managing by hand', body: 'Staff called students one by one.' },
        {
          icon: 'scholarship',
          title: 'Scholarship season',
          body: 'Each student had to be told separately.',
        },
        {
          icon: 'waiting',
          title: 'Waiting without knowing',
          body: 'No position, and no waiting time.',
        },
        { icon: 'feedback', title: 'No feedback', body: 'No clear view of what to improve.' },
      ],
    },

    {
      kind: 'section',
      heading: 'How I\n*got there*',
      rail: 'How I got there',
      body: [
        'Three goals guided the work: make it easier for students, help staff work faster, and cut repeated tasks and mistakes.',
      ],
    },
    {
      kind: 'cards',
      layout: 'steps',
      items: [
        { title: 'Interviewed', body: 'Staff and students, mainly scholarship students' },
        { title: 'Gathered needs', body: 'Agreed on what the system must do' },
        { title: 'Designed', body: 'Design system first, then reviews with leaders and staff' },
        { title: 'Test launched', body: 'Used for real, then improved' },
      ],
    },

    {
      kind: 'split',
      eyebrow: '01 · Queue management',
      /* The four numbered solutions are one stop on the rail, not
         four. This one names the run; the other three opt out. */
      rail: 'The solution',
      heading: 'Run the queue\n*from one screen*',
      body: 'Topics, positions and counters, all live.',
      main: {
        label: 'Staff queue screens',
        ratio: '744 / 700',
        src: '/work/sdqueue/queue-main-blue.jpg',
      },
      small: {
        label: 'Queue on a tablet and a phone',
        ratio: '352 / 338',
        src: '/work/sdqueue/queue-tablet-blue.jpg',
      },
    },

    {
      kind: 'split',
      eyebrow: '02 · Notifications',
      rail: false,
      flip: true,
      heading: 'Live updates,\n*right on the phone*',
      body: 'Students hear about their queue in real time.',
      main: {
        label: 'Notification screens',
        ratio: '744 / 700',
        src: '/work/sdqueue/notify-main-blue.jpg',
      },
      small: {
        label: 'A queue update on the lock screen',
        ratio: '352 / 338',
        src: '/work/sdqueue/notify-mobile-blue.jpg',
      },
    },

    {
      kind: 'tracker',
      eyebrow: '03 · Queue position tracker',
      rail: false,
      heading: 'See *how many people are ahead*',
      body: 'Ask for a service, wait anywhere, then rate it.',
      tile: {
        label: 'Three phones: ask for a service, see your queue, rate the service',
        ratio: '1440 / 582',
        src: '/work/sdqueue/tracker-blue.jpg',
      },
    },

    {
      kind: 'split',
      eyebrow: '04 · Feedback dashboard',
      rail: false,
      heading: 'Ratings show\n*what to improve*',
      body: 'Scores and comments, together in one place.',
      main: {
        label: 'Feedback dashboard and rating form',
        ratio: '744 / 700',
        src: '/work/sdqueue/feedback-main-blue.jpg',
      },
      small: {
        label: 'Rating form on a desktop screen',
        ratio: '352 / 338',
        src: '/work/sdqueue/feedback-form-blue.jpg',
      },
    },

    {
      kind: 'section',
      tone: 'dark',
      heading: 'See it\n*in motion*',
      rail: 'The prototype',
      body: ['A short video of the final prototype.'],
    },
    {
      kind: 'video',
      youtubeId: 'H5uF318sybs',
      label: 'The SDQueue+ prototype',
      cover: '/work/sdqueue/video-cover.jpg',
    },

    {
      kind: 'section',
      tone: 'tint',
      heading: 'The result: 4.9 out of 5\n*from real users*',
      rail: 'The result',
      body: [
        'We tested SDQueue+ in the real office. Students rated it, and we used what we learned to adjust the system.',
      ],
    },
    {
      kind: 'stats',
      items: [
        { value: '4.9 / 5', label: 'user satisfaction' },
        { value: '537', label: 'users took part' },
        { value: '40 days', label: 'test launch, Jan 20 – Feb 28, 2025' },
      ],
    },
    {
      kind: 'cards',
      layout: 'quotes',
      items: [
        {
          title:
            '“The website has a beautiful UI, is easy to use, and makes it easy to view the queue.”',
          body: 'SDQueue+ user',
        },
        {
          title:
            '“Fast and more convenient because there’s no need to enter a code in LINE to recheck the queue order.”',
          body: 'SDQueue+ user',
        },
        {
          title:
            '“The queue booking system is more convenient, with notifications both in the app and outside the room, allowing us to know our position more quickly.”',
          body: 'SDQueue+ user',
        },
      ],
    },
  ],
};
