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
