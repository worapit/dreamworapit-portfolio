# Prompt for Claude Code

Copy everything in the box.

```
Rebuild /work/sdqueue so it matches my design. Keep the 896 px reading container (--w-reading).

Everything is in the folder design/sdqueue-v2:
- reference/index.html and sdqueue.css: the exact layout, already working at 896 px. Open it in a browser and read the CSS.
- reference/desktop-1440.png and phone-390.png: how it must look.
- SPEC.md: every size, and which file to change.
- images/: the pictures to use.

First, commit my current work so I can go back.

Then follow SPEC.md. The main job is the layouts that CaseStudy.tsx does not have yet: "split", "problems", "tracker" and "video". Add them as new block kinds. Do not force this design into the old "section + figure" blocks. That is why it looked wrong before.

Rules:
- Use my existing tokens, text classes, icons and Reveal. The reference CSS shows sizes. Do not copy its fonts or :root values.
- Use the text in the reference word for word.
- Do not change how the Credit & Package and Design System pages look.
- Keep the site's navbar, progress bar, More Projects, contact card and footer.

When it is built, take a full-page screenshot at 1440 px and at 390 px with Playwright. Put each one next to my reference picture, list every difference you see, fix them, and check again. Also check the dark theme. Run npm run build. Show me the screenshots before you commit. Do not push.
```

## If something still looks wrong

Point at one section, not the whole page. For example:

```
The "split" section 01 does not match reference/desktop-1440.png. The big picture must be 592 x 557 on the right, and the small one 280 x 269 must line up with its bottom edge. Fix only this section.
```
