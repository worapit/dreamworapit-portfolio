import type { CaseStudy } from './types';

/**
 * Copy transcribed from the SDQueue+ frames as written, in the order
 * the frames run. Nothing is paraphrased and no number is added —
 * 4.9 / 5, 537 and 40 days are the frames' own.
 *
 * The frames write the section label into the heading ("Overview: one
 * queue, two sides"). Split here into eyebrow + heading so the page
 * keeps the same shape as Credit & Package and the index rail down the
 * right has a short label to show. Same words, one less colon.
 *
 * The two-up rows are both squares on purpose: the main export is
 * 1.067 and the detail is 1.006, and left as they were the pair
 * lined up at the top and missed by 20px at the bottom.
 *
 * The pictures are the ones already published on the older portfolio
 * (w0rapit.vercel.app/projects/sdqueue), pulled into
 * /public/work/sdqueue. Each ratio below is the file's own, so
 * nothing is cropped. They carry real student IDs — see
 * CONTENT-TODO.md before this goes anywhere public.
 */
export const SDQUEUE: CaseStudy = {
  slug: 'sdqueue',
  title: 'SDQueue+',
  description:
    'A queue system for the Engineering Student Development Unit at Chiang Mai University. Students follow their queue live, and staff run the whole service from one place.',
  /* Sampled off the older portfolio's own SDQueue hero on a 7 × 7
     grid: dark plum in the bottom-left corner, gold across the top
     right, mauve everywhere between. `base` is the important one —
     left on the site's navy, the same two glows still read as a
     blue page with a warm corner. */
  heroTint: { warm: '#A48B61', cool: '#2A2338', base: '#6B5D66' },
  blocks: [
    {
      kind: 'hero',
      eyebrow: 'SDQueue+ — Chiang Mai University · Live Product',
      heading: 'Turning a paper queue into *real-time updates* students can follow',
      /* One file, not three: the export is already the three phones
         arranged, cut out on transparency, so it is drawn bare and
         the band's gradient runs behind it. */
      mockups: [
        {
          label:
            'Three phones showing queue management, the sign-in screen and a student\u2019s live ticket',
          ratio: '753 / 880',
          src: '/work/sdqueue/hero.png',
          bare: true,
        },
      ],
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
      eyebrow: 'Overview',
      heading: 'One queue, *two sides*',
      body: [
        'SDQueue+ replaces the paper-based queue at the Student Development Unit with a real-time platform for both students and staff.',
      ],
    },
    {
      kind: 'figure',
      items: [
        {
          label: 'The staff console and the student app side by side across desktop and mobile',
          ratio: '16 / 7',
          src: '/work/sdqueue/overview.jpg',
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
      eyebrow: 'The challenge',
      tone: 'tint',
      heading: 'A queue *that left everyone guessing*',
      body: [
        'We found four problems. Two were about staff time, and two were about information that nobody could see.',
      ],
    },
    {
      kind: 'cards',
      layout: 'steps',
      items: [
        { title: 'Managing by hand', body: 'Staff called students one by one.' },
        { title: 'Scholarship season', body: 'Each student had to be told separately.' },
        { title: 'Waiting without knowing', body: 'No position, and no waiting time.' },
        { title: 'No feedback', body: 'No clear view of what to improve.' },
      ],
    },

    {
      kind: 'section',
      heading: 'How I *got there*',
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
      kind: 'section',
      eyebrow: '01 · Queue management',
      /* The four numbered solutions are one stop on the rail, not
         four. This one names the run; the other three opt out. */
      rail: 'The solution',
      heading: 'Run the queue *from one screen*',
      body: ['Topics, positions and counters, all live.'],
    },
    {
      kind: 'figure',
      items: [
        {
          label: 'Queue management: counters, service topics and the queue in progress',
          ratio: '1 / 1',
          src: '/work/sdqueue/queue-main.png',
        },
        {
          label: 'The same queue on a tablet and a phone',
          ratio: '1 / 1',
          src: '/work/sdqueue/queue-tablet.png',
        },
      ],
    },

    {
      kind: 'section',
      eyebrow: '02 · Notifications',
      rail: false,
      heading: 'Live updates, *right on the phone*',
      body: ['Students hear about their queue in real time.'],
    },
    {
      kind: 'figure',
      items: [
        {
          label: 'Setting up and scheduling a reminder notification',
          ratio: '1 / 1',
          src: '/work/sdqueue/notify-main.png',
        },
        {
          label: 'A queue update arriving on the lock screen',
          ratio: '1 / 1',
          src: '/work/sdqueue/notify-mobile.png',
        },
      ],
    },

    {
      kind: 'section',
      eyebrow: '03 · Queue position tracker',
      tone: 'tint',
      rail: false,
      heading: 'See *how many people are ahead*',
      body: ['Ask for a service, wait anywhere, then rate it.'],
    },
    {
      kind: 'figure',
      items: [
        {
          label: 'Take a number, watch the queue move, then rate the service',
          ratio: '5 / 2',
          src: '/work/sdqueue/tracker.png',
        },
      ],
    },

    {
      kind: 'section',
      eyebrow: '04 · Feedback dashboard',
      rail: false,
      heading: 'Ratings show *what to improve*',
      body: ['Scores and comments, together in one place.'],
    },
    {
      kind: 'figure',
      items: [
        {
          label: 'The feedback dashboard beside the rating screen students fill in',
          ratio: '1 / 1',
          src: '/work/sdqueue/feedback-main.png',
        },
        {
          label: 'Feedback on a phone and the staff queue on a tablet',
          ratio: '1 / 1',
          src: '/work/sdqueue/feedback-devices.png',
        },
      ],
    },

    {
      kind: 'section',
      tone: 'dark',
      heading: 'See it *in motion*',
      body: ['A short video of the final prototype.'],
    },
    { kind: 'figure', items: [{ label: 'A short video of the final prototype', ratio: '16 / 9' }] },

    {
      kind: 'section',
      eyebrow: 'The result',
      heading: '4.9 out of 5 *from real users*',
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
      layout: 'groups',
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
