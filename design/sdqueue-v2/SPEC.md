# SDQueue+ page: exact sizes

From the Figma frame "Case Study / SDQueue+ v2", which is 1120 px wide. Widths here are made smaller to fit the 896 px reading container (1120 x 0.8 = 896). Text is not shrunk by the same amount, so it stays easy to read. If this file and the Figma page disagree on a size, follow this file.

## Why it did not match before

| Design | What the code does now |
|---|---|
| Text and a small picture beside one big picture | A heading row, then two equal pictures under it |
| Plain navy hero, phones cut off by the bottom edge, two number chips | Gold and purple glow, smaller phones, no chips |
| Tracker is one blue band across the full page | A picture inside the container |
| Blue picture backgrounds | Orange picture backgrounds |
| Problem cards with icons | Plain numbered text |

## Page order and sizes (desktop)

Space above and below each band: 72. Gap between a heading and its content: 32. The three split sections have no space of their own: use 72 above and below each one.

| # | Section | Background | Layout |
|---|---|---|---|
| 1 | Hero | band-dark, no glow | Centred. Title 56/66, max 900 wide, 2 lines. Never break "real-time". Picture area 896 x 460, phones 540 wide, cut off at the bottom. Chips: left edge at 38% from the top, right edge at 62% |
| 2 | Intro | bg-default | Sentence 30/40 serif, full 896. Facts: 4 equal columns, 1 px line above, 40 below the sentence |
| 3 | Overview | bg-default | Heading row, picture 896 x 391 (radius 20), then 2 cards, gap 16 |
| 4 | Challenge | surface-2 | Heading row, then 4 cards of 212, gap 16, padding 22, radius 20. Icon 40 on the left, number on the right, 28 under them |
| 5 | Process | bg-default | Heading row, then 4 columns, gap 16, 1 px border-strong line on top, 20 under the line |
| 6 | 01 Queue management | bg-default | **Split**, text left |
| 7 | 02 Notifications | bg-default | **Split**, text right |
| 8 | 03 Tracker | #B9D0F0 | **Tracker**, full page width |
| 9 | 04 Feedback | bg-default | **Split**, text left |
| 10 | Video | band-dark | Heading row, 896 x 504 (radius 24), rose play button 80 |
| 11 | Result | surface-2 | Heading row, 3 number cards, gap 16, padding 28, radius 24. Then 3 quotes with no card, gap 32 |
| 12 | Learned | bg-default | Heading, then 3 columns, gap 32 |

**Heading row:** two columns, 1.15fr and 1fr, gap 40. Heading 36/43 serif, -2%. Body 16/27, text-secondary. Keep the line breaks: the italic part starts on line 2.

## The new layouts

### split
- Grid: 280 and 592, gap 24. Total height 557.
- Text column: label (rose, 14/24 bold, uppercase, 7%), heading 34/41, one line of body, gap 12. Starts at the top.
- Small picture 280 x 269, radius 20. **Its bottom lines up with the bottom of the big picture.**
- Big picture 592 x 557, radius 24.
- `flip: true` puts the big picture on the left.
- Phone order: text, big picture, small picture.

### problems
- Cards with an icon and a number. Phosphor Regular, 40 px, accent-default: ListNumbers, GraduationCap, HourglassMedium, ChatCircleSlash.
- 4 columns from 900 px, 2 from 600 px, 1 on phones.

### tracker
- Full page width, outside the reading container. The text stays centred inside it.
- Background #B9D0F0 is the same as the top of the picture, so no line shows between them.
- 72 above the text, label, heading 48/58, one line, 32 below, then the picture at full width (1440 x 582).
- In dark theme keep this blue and keep the text navy #0D1A33.

### video
- YouTube id `H5uF318sybs`. Show a cover and the play button. Load the player from youtube-nocookie.com only after a click.
- Cover: https://i.ytimg.com/vi/H5uF318sybs/maxresdefault.jpg (save it into public/work/sdqueue). The reference page shows a plain blue box here.

Suggested types for `src/content/cases/types.ts`:

```ts
| { kind: 'split'; eyebrow: string; heading: string; body: string; main: Tile; small: Tile; flip?: boolean }
| { kind: 'problems'; items: { icon: 'queue' | 'scholarship' | 'waiting' | 'feedback'; title: string; body: string }[] }
| { kind: 'tracker'; eyebrow: string; heading: string; body: string; tile: Tile }
| { kind: 'video'; youtubeId: string; label: string; cover?: string }
```

`split` and `tracker` carry their own heading, so give them an id and add them to `sectionsOf()`. If not, the progress bar on the right will miss them.

Headings need a line break. If `italic()` does not support one yet, let `\n` in a heading become `<br />`.

## Other changes

- **Hero:** remove `heroTint` for SDQueue, and use plain band-dark with no glow on this page. Add the two chips with the existing `StatChip size="sm"`. The hero height follows its content here, not 100svh.
- **Number cards:** surface-1 background, number 48/56. At 64 px, "40 days" is too tight for the card.
- **Quotes:** 22/28 serif medium, no card and no border.

## Pictures

Copy `images/*` to `public/work/sdqueue/`. `hero.png` is the same file you already have.

| Where | Big | Small |
|---|---|---|
| Overview | overview-blue.jpg | |
| 01 Queue management | queue-main-blue.jpg | queue-tablet-blue.jpg |
| 02 Notifications | notify-main-blue.jpg | notify-mobile-blue.jpg |
| 03 Tracker | tracker-blue.jpg | |
| 04 Feedback | feedback-main-blue.jpg | feedback-form-blue.jpg |

## Before this page goes public

The screens show student names and ID numbers. Ask the owner if they are real. If they are, the pictures need to be blurred or exported again with sample data.
