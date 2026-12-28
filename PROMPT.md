# Portfolio website prompt

Build my portfolio website for production. I am a UX/UI designer, and recruiters for product design roles are the main readers. Use DESIGN.md in this folder as the source of truth for colours, water, type, spacing and icons.

## MAIN COLOURS  
Navy #0D1A33 for text and dark areas.  
Dusk Blue #8FB4E3 for the water only.  
Dusk Rose #B8325F in light theme and #F7A1BC in dark theme, as the only accent.  
Home, Work and About in Figma already use the new colours, water and glass, linked to tokens. The case study frames still show my old grey and indigo colours. Take layout, text and spacing from the frames, but take every colour from DESIGN.md. If they disagree, DESIGN.md wins.  
The look I want is in Home, Work and About. For dark theme, see the frame "Dusk Rose" (node 2109:9361).

## SOURCES  
Figma: https://www.figma.com/design/r3s1zrG9UcjIY30dhEh9Ge/Portfolio  
Use page "Portfolio" and only the frames listed under PAGES AND FIGMA FRAMES. The "Case Studies" section also holds older versions, so go by node number. Ignore "Archieve" and the colour and glass idea boards.  
Live site: https://0nlydreamknw.vercel.app/ This is my current version. Keep its moving water background and change only the water colours.  
If this folder already has the code of that site, improve it and reuse its water component. Do not start again from zero. If the folder is empty, ask me for the code first.  
My Figma connector limit is used up, so use the pictures in the design folder. Each page is cut into numbered parts from top to bottom, for example design/home/01.png. If a part is unclear, ask me. Do not guess the layout.

## PAGES AND FIGMA FRAMES  
/ : Home (node 2028:4616)  
/work : Work (node 2028:4780)  
/about : About (node 2028:4933)  
/work/credit-package : English (node 2064:5284), with a Thai version at /th/work/credit-package (node 2060:4659)  
/work/create-edit-post (node 2083:5346)  
/work/design-system (node 2083:5046)  
/work/scoreobe (node 2085:6435)  
/work/ai-search (node 2065:3825), draft only  
Resume in the menu opens my existing file, public/worapit-resume.pdf, in a new tab.  
AI Search and Property Detail are "Coming soon" cards: show the badge, no arrow and no link.  
SDQueue has a card on Work but no case study page here. Ask me where it should link.

## TECH  
Keep the current stack of this project: Next.js (App Router), JavaScript (.jsx), Tailwind CSS 4 and GSAP. Do not move it to TypeScript. Put the DESIGN.md tokens in src/styles/tokens, replacing the old values. Reuse src/components/identity/WaterBackground.jsx. Replace @heroicons/react with @phosphor-icons/react. No UI kit and no CMS. If the current code uses something different, tell me before you change it. Keep the text of each case study in its own content file, so I can edit words without touching components.

## HOW TO USE THE COLOURS
- Most of each page is near-white (light) or navy (dark). Rose covers 10% or less.
- Use rose for: the one main button on a screen, links, the active menu item, the status dot, and one emphasised word or name in a heading.
- Use navy (light) or near-white (dark) for "Get in Touch" and all normal text.
- Never put rose or any warm colour in the water.
- Light water stays almost white. The blue shows only in its soft shadows.
- Do not use Dusk Blue for text on a light background. It is too pale to read.
- Replace old indigo, orange, red and gold in the frames, such as PROBLEM labels, number dots and result boxes, with navy, rose or Dusk Blue. Do not recolour my product screenshots.

## WATER BACKGROUND
- One WaterBackground sits behind the whole page on Home, Work and About, fixed while the content scrolls.
- Page sections have no solid background on these three pages, so the water shows through.
- Never put water inside the contact card. That card is white with a soft glow of Dusk Blue and light rose in its corners.
- Case study pages use plain bg-default behind the text.

## LIQUID GLASS  
Use glass only on these five things, as in the "Main Design" frames. Recipes are in DESIGN.md.
1. Navbar: glass bar on every page, floating over the content.
2. Arrow button on project cards. Keep the dark shade and the title as they are. Do not make the title bar glass.
3. Coming soon cards (AI Search, Property Detail): frosted cover over the whole card, with badge and title on top, no arrow and no link.
4. Contact card: only its status pill and button are glass, over the soft glow. The card itself is not see-through.
5. About, "And on my days off": the name sits on the picture as a dark glass label at the bottom left.  
Do not use glass on body text, result numbers, the timeline or product screenshots.

## BUILD THESE COMPONENTS ONCE AND REUSE THEM  
WaterBackground, GlassSurface (light, dark, frosted), Navbar, NavLink (default, active), Button (accent, strong, outline; sm, md, lg), IconButton, StatusPill, FeaturedProjectCard, ProjectCard (default, coming soon), ImageTile, DevicePhone, DeviceLaptop, StatChip, ProgressIndicator (case study side navigation), MoreProjects (carousel), ContactCard, Footer.  
Give every interactive component hover, focus-visible, active and disabled states.

## RESPONSIVE  
Figma only has 1440 px designs. Match them at 1440, then adapt:
- 1024 px and up: desktop layout, content 1120 px wide and centred.
- 768 to 1023 px: 40 px side padding, two-column cards.
- Below 768 px: 20 px side padding, one column, menu button in the navbar, progress indicator hidden, notes beside phone mockups move below the mockup.  
Scale large headings down with clamp(). There must be no sideways scrolling at 360 px.

## BEHAVIOUR
- Light and dark theme from the sun button. Follow the system setting first, then remember the choice. No flash of the wrong theme on load.
- The water moves slowly and makes a soft ring where the mouse moves, as on the live site. Text must stay easy to read over it.
- The progress indicator shows the current section and scrolls to it on click.
- The carousel works with buttons, swipe and keyboard.
- Other motion is small and calm: 150 to 250 ms fades and small lifts. Turn it off for prefers-reduced-motion.

## CONTENT RULES
- Use the words in Figma. Do not invent numbers, quotes, research, team names or results.
- Text in [square brackets] is not finished. Do not show it on the live site. Hide that block and add it to a list called CONTENT-TODO.md.
- AI Search has many unfinished blocks. Show its page in development only.
- Grey image boxes are placeholders. Use one ImageTile placeholder with the correct size and alt text, so I can replace each file later in /public/images.
- Do not fix my text by yourself. List anything that looks wrong and ask me.

## ASK ME ABOUT THESE BEFORE LAUNCH
1. Home headline ends with a comma: "into products that feel natural,"
2. The Design System card on Home uses the AI Search description.
3. My name: Worapit M., Worapitcha or Dream.
4. "Open to product design roles" at the top, but "Available for Freelance" in the contact card.
5. Repeated "Puff & Pi" and "THAI Catering" cards in More Projects.
6. "40+ components" and "12 agent interviews" appear in both AI Search and Create/Edit Post. Which project do they belong to?
7. Typos on About: "detil" and "learnign". About also mixes Thai and English.
8. Which Livinginsider screens and numbers I have permission to show in public.
9. My email address, LinkedIn and Instagram links, and the domain name.

## QUALITY
- WCAG 2.2 AA: contrast, keyboard use, visible focus, correct heading order, alt text, and lang="th" on Thai text. Check contrast on top of the brightest and darkest parts of the water, and on glass over light and dark pictures.
- Lighthouse 95 or higher on mobile for accessibility, best practices and SEO, and 90 or higher for performance with the water on.
- Images through next/image with fixed sizes, so the page does not jump.
- A title, description and social image for every page, plus sitemap, robots and a 404 page.
- No secrets in the code.

## HOW TO WORK  
Step 1. Read DESIGN.md, the current code and the frames. Send me a short plan and your questions, then wait for my OK.  
Step 2. Set up the tokens, fonts, both themes, WaterBackground and GlassSurface. Show me an empty page with the water, the navbar and the contact card in light and dark. Stop so I can check the colours and glass.  
Step 3. Build the components on a private /dev/components page. Stop so I can check them.  
Step 4. Build Home, Work and About. Stop so I can check them.  
Step 5. Build Credit & Package first, because it is the model for the other case studies. Stop so I can check it. Then build the others.  
Step 6. Take screenshots at 1440, 768 and 375 px in both themes. Compare layout with Figma and colour with DESIGN.md, and fix the differences.  
Step 7. Search the code for old colours and raw hex values outside the token file, and remove them. Run lint and the production build. Then show me how to deploy, but do not deploy without my OK.
