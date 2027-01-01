# CONTENT-TODO

Unfinished text found in the Figma exports in [design/](design/).

Two things are hidden on the live site until you fill them in:
1. Anything in `[square brackets]`.
2. **Anything in a gold/orange box** — confirmed 2026-12-28 to mean "not
   verified yet", not just an old colour.

Status: **read-only list, nothing built yet.**

---

## 1. Blocks hidden on the live site (bracketed text)

### Create/Edit Post — `/work/create-edit-post`
| Where | Text in Figma | Why hidden |
|---|---|---|
| Meta bar, MY ROLE | "UX/UI Designer" | gold |
| Meta bar, TEAM | `[Who you worked with]` | gold + brackets |
| Result, 3rd stat | `[Metric]` — caption "Time to post, before and after" | gold + brackets |

Meta bar will show **Timeline and Tools only** until you confirm the two above.

### Design System — `/work/design-system`
| Where | Text in Figma | Why hidden |
|---|---|---|
| Meta bar, MY ROLE | "UX/UI Designer" | gold |
| Meta bar, TEAM | `[Who you worked with]` | gold + brackets |
| Result, 3rd stat | `[Metric]` — caption "Handoff time, before and after" | gold + brackets |

Meta bar will show **Timeline and Tools only** until you confirm the two above.

### ScoreOBE+ — `/work/scoreobe`
| Where | Text in Figma | Why hidden |
|---|---|---|
| Meta bar, MY ROLE | "UX/UI Designer, Frontend, Graphic" | gold |
| Meta bar, TEAM | "UX/UI, Frontend, Fullstack" | gold |
| Result, 3rd stat | "88%" — caption "found the interface intuitive" | gold |

Meta bar will show **Timeline and Tools only**. The result row will show
**two stats** (803 survey responses, 89% overall satisfaction) instead of three.

### Credit & Package — `/work/credit-package` (EN and TH)
No bracketed text. Clean.

### AI Search — `/work/ai-search` (development only)
This page is mostly unfinished. Whole page stays out of production.

| Section | Text in Figma |
|---|---|
| Meta bar | `[Who you worked with]`, `[Year]`, `[Web / Mobile]` |
| 2.3 Problems | `หลักฐาน: [ข้อมูลที่รองรับ เช่น search log, การสัมภาษณ์ผู้ใช้, feedback จาก CS]` |
| 2.4 Opportunity card | `ตัวอย่างประกอบเท่านั้น [เปลี่ยนเป็นตัวอย่างจริง]` |
| 2.5 Business goals | `[ตรวจสอบ]`, `[เป้าหมายธุรกิจอื่นที่ทีมตั้งไว้]` |
| Research & strategy, intro | `[Your research methods: interviews, search logs, competitor review, stakeholder sessions. Keep it to one or two lines.]` |
| Insight 01, 02, 03 | `[What you learned]` + `[The evidence behind it]` (×3) |
| Design principles | `[Make it easy to start without the right keywords]`, `[Explain why each result matches]`, `[Easy to refine, undo or switch back to filters]` |
| Three directions | `[what didn't work]` (×2), `[Why this one won]` |
| Key decision 01, 02, 03 | `[What you designed]`, `[Why: link to an insight]`, `[Trade-off you accepted]` (×3) |
| AI limitation states | `[How waiting is shown, so it never feels stuck]`, `[How low confidence is shown, and what users can do]`, `[What happens when nothing fits: suggestions or filters]`, `[How users correct the AI or go back to filters]` |
| Final experience, intro | `[One line on the final flow: ask, see an answer with reasons, refine, open a listing.]` |
| Feedback & iteration | `[Who gave feedback: Senior Designer, PM, users in testing. What you changed because of it.]`, `"[What the feedback said]"` (×2), `[What you changed and why]` (×2) |
| Outcome & next steps | `[What is built, what is being tested]`, `[Metric]`, `[Next step]`, `[What you'd explore next]` |

---

## 2. Text that looks wrong — I have not changed any of it

| Where | What I see |
|---|---|
| ~~About, 2026 block~~ | ~~repeated sentence, and "detil"~~ — **resolved 2026-12-29: you sent new copy for all four entries** |
| ~~About, Now block~~ | ~~"learnign"~~ — **resolved 2026-12-29** |
| ~~About~~ | ~~Timeline mixes Thai and English~~ — **resolved 2026-12-29: all four entries are English now** |
| Credit & Package TH, The Challenge | The paragraph opens with `จากข้อมูลของทีมพัฒนา` and ends with the same line again |
| Credit & Package TH, hero | Headline is in **English**, with no italic and no full stop. The EN frame has italic on "the right package" and a full stop |
| Credit & Package TH, section labels | TH says `Design Decision 01 / 02`, EN says `SOLUTION 01 / 02` for the same sections |
| Home, hero | Headline ends in a comma: "into products that feel natural," |
| Home, 2nd card | Design System card uses the AI Search sentence: "Exploring how people search and get help through AI." |
| Footer, all pages | "© 2026 w**O**rapit" with a capital letter O, but the logo is "w0" with a zero |
| ScoreOBE+ | Hero says "for 800+ users", stats say "803 student survey responses" and "89% overall satisfaction" |
| Work page | SDQueue card has an arrow, so it looks clickable, but there is no case study page for it |
| ~~Contact card vs hero~~ | ~~Two different status lines~~ — **resolved 2026-12-29: both now read "Open to new opportunity"** |

---

## 3. Shortest path to a complete site

Fill these in and the hidden blocks switch on, no code change needed — the words
live in `src/content/<project>.ts`.

1. **MY ROLE and TEAM** for Create/Edit Post, Design System, ScoreOBE+ (6 values).
   These unhide three meta bars at once.
2. **The three `[Metric]` stats** — or tell me to drop that third stat card and
   show two, which also looks fine.
3. **ScoreOBE+ 88%** — confirm you may publish it, or it stays off.
4. **SDQueue URL** — the card links out, waiting on the address.
5. **Resume — 5 bullets to write** in `src/app/resume-print/page.jsx`. The
   lorem ipsum is gone; what is left is five bracketed slots, each sized for
   two lines so nothing reflows when you write over them:
   - Livinginsider bullets 4, 5 and 6. Six is the listing slot — what the
     listing experience looked like before, what you changed, for whom.
   - Both THAI Catering bullets

   Livinginsider carries the most bullets now that Selected Project is gone
   (ScoreOBE+ came off the resume on 2026-12-30), so these are the slots
   doing the most work on the page.
6. **Resume — THAI Catering dates.** The entry reads `[dates]`.
7. **Home — the SDQueue card's one-liner.** ScoreOBE+ was swapped out for
   SDQueue on request, but Figma only gives the name, never a sentence. The
   other three cards each carry one, so this card shows a bracketed slot until
   you send yours. The anchor id and the progress indicator follow the href,
   so nothing else needs touching.
8. **Design System case study — three meta values and a stat.** The Figma
   frame ships these as placeholders, so the renderer drops each one rather
   than print the brackets. Fill them in `src/content/cases/design-system.ts`
   and they appear:
   - `TEAM` — `[Who you worked with]`
   - `PLATFORM` — `[Web / Mobile]`. Credit & Package says "Web and mobile";
     say the word and I will match it rather than leave the row out.
   - The third result stat — `[Metric]`, labelled "Handoff time, before and
     after". Two stats show in the meantime and the row still balances.

   `TIMELINE` is already filled: the frame said `[Year]`, you said 2025 to
   2026, so it reads **2025–2026**.
9. **Credit & Package — two labels cut off in the export.** The Solution 01
   frame has a side note and a flow caption that run past the right edge of
   the image you sent, so I have only their beginnings and have left both
   out rather than invent the endings:
   - `SHOW THE BENEFITS OF CREDITS BEFORE…`
   - `Not enough credits → tap Publish → see what cr…`

   Send the full two lines, or a re-export with the right edge included.
10. **Credit & Package — the year does not match the card.** The frame's
   `TIMELINE` reads **5 days · 2025**; the work card's badge reads **2026**,
   which is what you asked for. The page shows 2025 because that is what the
   design says. Tell me which is right and I will make both agree.
11. **GitHub profile URL — inferred, not confirmed.** You asked for a GitHub
   button and did not give the address, so I took the account from this
   repo's own git remote (`github.com/worapit/dreamworapit-portfolio`) and
   linked **https://github.com/worapit**. That is where the code lives, but
   it is not necessarily the account you want recruiters sent to. Confirm
   it, or give me the handle you'd rather use — it is one string in
   `src/components/ui/SocialLinks.tsx`.
12. **SDQueue+ — every picture is still a slot.** The page is built and the
   copy is transcribed word for word from the frames you sent, but none of
   the screens are exported yet, so all ten panels draw as labelled
   placeholders. They are named after what belongs in each, in
   `src/content/cases/sdqueue.ts`:
   - Hero, three phones — "Queue management, staff side", "Sign in to
     SDQueue", "Ticket queue, student side"
   - Overview — "The staff console and the student app, side by side"
   - 01 — "Queue management, counters and service topics"
   - 02 — "Setting up a reminder notification" and "A queue update on the
     lock screen"
   - 03 — "Take a number, watch the queue, rate the service"
   - 04 — "The feedback dashboard and the rating screen"
   - "A short video of the final prototype" — this one is a video in the
     frame, and right now it is a still slot with no play control. Say
     whether you want a real `<video>` there and I will build it.

   **Before you export these:** several screens show real student IDs
   (`640610611`, `660617678`, `650612341`, `670612601` and others) next to
   real names. Blur or replace them before they go on a public site.
13. **SDQueue+ — two small inconsistencies I did not silently fix.**
   - `STATUS` reads **In Production** on the SDQueue frame and **In
     production** on Credit & Package. Both are on the page as written. Say
     which casing you want and I will make them agree.
   - The work card's badge says **2024**; the frame's timeline says **Nov
     2024 – Mar 2025**. The card is probably meant to be the start year, but
     tell me if it should read 2025.
14. **SDQueue+ — three blocks borrowed a layout that is close, not exact.**
   No new components were built for this page, so three rows use the
   nearest thing the case-study renderer already has:
   - The four challenge cards are drawn as the numbered "steps" row. The
     frame gives them a white card, a border and an icon; ours has the
     number and the text, no box and no icon.
   - The three user quotes and the three "What I learned" items are drawn as
     bordered cards. The frame has neither border.

   All the words are right. Say the word and I will add a quote block and a
   bordered-card variant to match the frames properly.
15. **SDQueue+ — the pictures are in, and they carry real student IDs.**
   Twelve files were pulled from the older portfolio
   (`w0rapit.vercel.app/projects/sdqueue`) into `/public/work/sdqueue`.
   Ten are wired up; `queue-counter.png`, `notify-tablet.png` and
   `feedback-form.png` are downloaded but unused, ready if you want a
   third panel in any row.

   **Student IDs are legible in several of them** — 650610673 in the
   queue tables, and 640610611 / 660617678 / 650612341 / 670612601 in
   the hero. They are next to real names. They are already public on
   the old site, but this site is the one you are sending to
   recruiters. Blur or replace them.

   Still missing: the video for **See it in motion**. The old site has
   no video file, so that band is a labelled slot.
16. **Create/Edit Post — built, and entirely without pictures.** The
   frames draw their own UI rather than placing exports, and the older
   portfolio has no Create Post page to pull from, so all eight panels
   are labelled slots in `src/content/cases/create-edit-post.ts`.

   Three other things the frames say that the page does not:
   - **A fifth meta column**, `PLATFORM` · "Website and app". Dropped,
     because you asked every case study to carry the same four facts.
     Say the word and it comes back on all four pages.
   - **The three step names** in the 11 → 3 diagram are still
     `[Step 1 name]`, `[Step 2 name]`, `[Step 3 name]`. The whole
     diagram is one picture slot until you name them.
   - **The third result stat** is `[Metric]`, labelled "time to post,
     before and after". Two stats show meanwhile.

   One thing in the frame looks like a leftover: the big panel under
   **01 · Create post** is labelled `SCOREOBE+ OVERVIEW`, which is a
   different project. I named the slot for what belongs there rather
   than copy it.
17. **"What I learned" is gone, and one heading was reworded.** You
   asked for the section to come out: SDQueue+ lost its *What I
   learned* heading and the three cards under it. Credit & Package's
   closing heading read *"What we shipped, and what I learned."* and
   now reads *"What we shipped, and what it changed."* — the body
   below it is untouched and still opens with "What I learned:", so
   tell me if you want that sentence reworded too, or the old heading
   back.
18. **Hero gradients are now per-project.** Each case study sets its
   own pair in `heroTint`: SDQueue+ takes indigo and gold, sampled off
   its hero on the old site; Create/Edit Post and Design System share
   a blue and a green. Credit & Package keeps the original navy and
   warm grey. Two hex values per project, at the top of its file.
19. **SDQueue+ is rebuilt to the v2 kit, and it drops its hero
   gradient.** `design/sdqueue-v2/SPEC.md` asks for a plain navy hero
   with no glow, which is also what your reference picture shows, so
   the indigo-and-gold wash from item 18 is gone from this one page
   only. The other three keep theirs. Say the word and it comes back.

   Three other things the reference page has that this one does not:
   - **"What I learned"** — the reference still carries it, but you
     asked for it out in item 17, so it stays out. It is three short
     cards (*Managing my time*, *Using more than design*, *Designing
     for every screen*) if you want them back.
   - **Result numbers are 64px, not the spec's 48.** The spec shrinks
     them because "40 days" was too tight in the card; at 896 it fits
     on one line, and 64 is what the other three case studies use.
   - **The screens still show real student names and ID numbers**
     (650610673, 640610611, 660617678, 650612341, 670612601 among
     them), legible in the queue and feedback pictures. Item 15 again,
     and `SPEC.md` repeats the warning: blur them or re-export with
     sample data before this page is public.
20. **The "open to new opportunities" green follows your picture
   now.** Sampled off it: the pill runs #58BA86 to #64C887, and
   `--green-700` / `--green-300` are its midpoint, #5EC186. The pill's
   style did not change — still the dot and the words, no fill. The
   words take `--status-success-text`, now #2F794D: the same hue
   walked down until it clears AA (4.6:1 at worst). The picture's own
   green is 2.1:1 on the page background, so it can be the dot but
   not the text.
