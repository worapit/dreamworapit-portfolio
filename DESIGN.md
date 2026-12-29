# DESIGN.md  
w0 portfolio design system. Type, spacing and icons come from the Figma file. Colours are the new Dusk Rose set and replace the old indigo colours.

## STYLE  
Calm, clear and warm. Near-white water in light theme, deep navy water in dark theme. Large light serif headings, small clean sans text, soft glass navigation, one rose accent. One or two words in a heading are often in italic for emphasis: keep the exact words from Figma.

## BRAND COLOURS  
Navy #0D1A33: text, dark areas  
Dusk Blue #8FB4E3: water, soft tints  
Dusk Rose #B8325F: accent in light theme  
Dusk Rose Light #F7A1BC: accent in dark theme

## FIGMA TOKENS  
Figma file: Portfolio (Copy), frame "Design System / Colour".  
Colour variables: "Dusk Rose / Primitives" (the shades), "Dusk Rose / Light" and "Dusk Rose / Dark" (colours by job). Each colour by job has its CSS name, for example accent/default is var(--accent-default). Use the same names in code.  
Light and Dark are two collections with the same names, because my Figma plan has one mode per collection. In code, make them one set of CSS variables with two themes.  
Spacing and radius: "w0 / Layout".  
The "w0 / Semantic" collections are old names that now point to Dusk Rose. Do not use them in code.

## SHADES  
Low numbers are light, high numbers are dark. Components use the semantic colours below, not these directly.

### navy (text, backgrounds and surfaces)
- navy-25: #F7F9FD
- navy-50: #F2F6FC
- navy-100: #EAF0F9
- navy-200: #DCE6F4
- navy-300: #B9C7DE
- navy-400: #9DADC9
- navy-500: #7485A6
- navy-600: #566381
- navy-700: #3D4A66
- navy-800: #22365C
- navy-850: #1A2B4D
- navy-900: #13223F
- navy-950: #0D1A33 (main colour)

### blue (water, glow and tints)
- blue-50: #F3F7FD
- blue-100: #E4EDFA
- blue-200: #CDDEF5
- blue-300: #AECAED
- blue-400: #8FB4E3 (main colour)
- blue-500: #6E9AD3
- blue-600: #4F7DBA
- blue-700: #3B6299
- blue-800: #2E4C78
- blue-900: #223857
- blue-950: #162538

### rose (accent, hover, pressed and tag background)
- rose-50: #FDF4F7
- rose-100: #F9E9EF
- rose-200: #FBD0DD
- rose-300: #F9B6CB
- rose-400: #F7A1BC (main colour)
- rose-500: #F28FB0
- rose-600: #D65A85
- rose-700: #B8325F (main colour)
- rose-800: #9F2950
- rose-900: #872243
- rose-950: #4A1226

### green (success messages only)
- green-300: #9BE8CB
- green-700: #1B7058

### amber (warning messages only)
- amber-300: #FFD966
- amber-700: #7A5900

### red (error messages only)
- red-300: #FFB4AB
- red-700: #B3261E

### white
- white: #FFFFFF

## SEMANTIC COLOURS (light / dark)  
The shade name is in brackets. A value with no shade name is used only here.  
bg-default: #F7F9FD (navy/25) / #0D1A33 (navy/950)  
surface-1: #FFFFFF (white) / #13223F (navy/900)  
surface-2: #EAF0F9 (navy/100) / #1A2B4D (navy/850)  
surface-3: #DCE6F4 (navy/200) / #22365C (navy/800)  
band-dark (dark sections in case studies): #0D1A33 (navy/950) / #091226  
text-primary: #0D1A33 (navy/950) / #F2F6FC (navy/50)  
text-secondary: #3D4A66 (navy/700) / #B9C7DE (navy/300)  
text-tertiary: #566381 (navy/600) / #9DADC9 (navy/400)  
text-disabled: #A9B4C8 / #55678A (never for text people need)  
accent-default: #B8325F (rose/700) / #F7A1BC (rose/400)  
accent-hover: #9F2950 (rose/800) / #F9B6CB (rose/300)  
accent-active: #872243 (rose/900) / #F28FB0 (rose/500)  
on-accent: #FFFFFF (white) / #0D1A33 (navy/950)  
accent-soft (tag background): #F9E9EF (rose/100) / #3A2A47  
strong-default ("Get in Touch"): #0D1A33 (navy/950) / #F2F6FC (navy/50)  
strong-hover: #1A2B4D (navy/850) / #DCE6F4 (navy/200)  
on-strong: #FFFFFF (white) / #0D1A33 (navy/950)  
border-subtle: #0D1A33 8% / #F2F6FC 8%  
border-default: #0D1A33 12% / #F2F6FC 12%  
border-strong: #0D1A33 20% / #F2F6FC 20%  
focus-ring: #B8325F (rose/700) / #F7A1BC (rose/400), 2 px with a 2 px gap  
glass-bg: #FFFFFF 60% / #FFFFFF 8%  
glass-nav: #FFFFFF 72% / #0D1A33 72%  
overlay-scrim: #0D1A33 48% / #050B18 78%  
status-success: #1B7058 (green/700) / #9BE8CB (green/300)  
status-warning: #7A5900 (amber/700) / #FFD966 (amber/300)  
status-error: #B3261E (red/700) / #FFB4AB (red/300), always with an icon and text, because it is close to rose  
glass-arrow: #FFFFFF 22% in both  
glass-cover: #0D1A33 66% in both  
glass-card: #FFFFFF 72% / #13223F 72%  
glass-control: #FFFFFF 60% / #FFFFFF 10%  
glass-label: #0D1A33 60% in both  
glow-blue: #8FB4E3 (blue/400) in both  
glow-rose: #F7A1BC (rose/400) / #B8325F (rose/700)  
on-image-shade: #0D1A33 from 0% to 80% in both  
water-tint: #8FB4E3 (blue/400) in both  
On image cards (both themes): on-image-text #FFFFFF, on-image-text-2 #FFFFFF 80%, on-image-badge #0D1A33 70%, bottom shade #0D1A33 from 0% to 80%
  
The names thumb-*, action-primary-* and status-available in the old Figma variables are replaced by the names above.

## WATER BACKGROUND  
Same WebGL water as the live site: thin moving lines of light under the surface, slow and calm.  
Keep the pattern, the speed (time x 0.5) and the mouse rings (strength 0.72, fading out within 4.5 seconds). Change only these shader values:  
Light: base (0.990, 0.995, 1.000), sky (0.560, 0.706, 0.890), skyMix 0.03, causticFloor (0.935, 0.957, 0.982), sparkle (0.05, 0.05, 0.05)  
Dark: base (0.051, 0.102, 0.200), sky (0.300, 0.450, 0.680), skyMix 0.12, causticFloor (0.68, 0.70, 0.74), sparkle (0.24, 0.32, 0.42)  
causticFloor and sparkle are single numbers in the old code. Make them vec3.  
Light must look almost white, with blue only in the soft shadows.  
Pause it when it is off screen or the tab is hidden, and lower the quality on weak devices. For prefers-reduced-motion or no WebGL, show plain bg-default.  
Use one full-page layer on Home, Work and About, fixed behind the content. Never inside the contact card. Case study pages use bg-default.

## LIQUID GLASS (light / dark)  
navbar: #FFFFFF 72% / #0D1A33 72%, blur 10 px, shadow glass-nav, full radius  
arrow button: #FFFFFF 22% in both, blur 4 px, 44 px circle on Home and 36 px on Work, white icon  
coming soon cover: #0D1A33 66% in both, blur 28 px, same radius as the card, white text  
contact card: not see-through. Gradient surface-2, surface-1, surface-2, shadow lift. Three large blurred lights, clipped to the card: glow-blue 45% top left, glow-rose 30% bottom right, glow-blue 26% bottom centre. They stay still.  
pill and button on the contact card: #FFFFFF 60% / #FFFFFF 10%, no second blur  
picture label (About): #0D1A33 60% in both, blur 8 px, padding 8 and 14, radius 18, white text, 12 px from the bottom left
  
Edge light: a 1 px inner highlight, brighter at the top left (white 60% light, white 18% dark).  
Base version for all browsers: backdrop-filter blur with saturate(1.2), plus the edge light.  
Extra: bending of the picture at the edges, with an SVG displacement filter, only where the browser supports it. Test Safari and Firefox. The base version must look finished on its own.  
If backdrop-filter is missing, or the person asks for less transparency (prefers-reduced-transparency), use solid surface-1, or solid navy for the dark pieces.  
Do not put a blurred layer inside another blurred layer. Keep to about 8 blurred pieces on screen, for smooth scrolling on phones.

## ICONS  
Phosphor Icons, Regular weight. Checked against the official files. Do not mix in other icon sets.  
Sun, ArrowUpRight, Image, CaretDown, LinkedinLogo, InstagramLogo, EnvelopeSimple  
Add for production: Moon, List, X, CaretLeft, CaretRight, all in Regular.  
Size 20 px, or 16 px for the small caret. Use currentColor.

## FONTS  
Source Serif 4: Regular, Medium and Italic, for headings and big numbers.  
DM Sans: Regular, Medium, SemiBold and Bold, for everything else.  
DM Sans has no Thai letters. Use IBM Plex Sans Thai for Thai text (my suggestion, not a Figma style).

## TYPE (size / line height, letter spacing)  
Display Hero: Source Serif 4 Medium 88/104, -2%  
Display Page: Source Serif 4 Regular 64/74, -2%  
Display Section: Source Serif 4 Regular 64/64, -2.5%  
Display Case: Source Serif 4 Regular 56/66, -2%  
Display Subsection: Source Serif 4 Regular 44/53, -2%  
Title Project: Source Serif 4 Regular 32/42, -1%  
Title Card: Source Serif 4 Medium 26/32, -1.5%  
Stat Large: Source Serif 4 Regular 64/70, -2%  
Stat Small: DM Sans Bold 20/24  
Heading Case: DM Sans Bold 32/37, -2%  
Heading Section: DM Sans Bold 20/22  
Body XLarge: DM Sans Regular 18/32  
Body Large: DM Sans Regular 16/27  
Body Default: DM Sans Regular 14/24  
Body Small: DM Sans Regular 14/21  
Label Name: DM Sans Medium 18/31, 8%, uppercase  
Label Section: DM Sans Bold 18/30, 6%, uppercase  
Label Lead: DM Sans Medium 16/27, 1%  
Label Meta: DM Sans SemiBold 15/25, 2%  
Label Project: DM Sans Medium 15/25  
Label Eyebrow: DM Sans Bold 14/24, 7%, uppercase  
Label Nav: DM Sans Medium 14/20  
Label Pill: DM Sans Medium 14/24  
Label Value: DM Sans SemiBold 14/20  
Label Overline: DM Sans SemiBold 11/19, 6%, uppercase  
Button lg 15/15, md 14/14, sm 13/13: DM Sans SemiBold, 2%
  
Display Home: Source Serif 4 Medium 70, with Display Home Italic for the name. Take line height and letter spacing from the Home frame.  
On the web, use 16 px for long reading text and at least 12 px for Label Overline (my suggestion).

## SPACING AND SIZE (px)  
Space: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80  
Page gutter 48, page margin 80, section gap 120  
Radius: xs 4, sm 6, md 8, lg 12, xl 16, 2xl 20, 3xl 24, full 9999  
Button height: sm 32, md 40, lg 48. Button side padding: 14, 20, 28  
Navbar height 64  
Case study content is 1120 px wide inside the 1440 px frame

## SHADOWS (navy = #0D1A33, blue = #8FB4E3)  
xs: 0 1px 2px navy 5%  
nav: 0 1px 3px navy 6%  
sm: 0 1px 3px navy 7%, 0 2px 8px navy 4%  
card: 0 1px 3px navy 5%, 0 4px 16px navy 4%  
lift: 0 4px 16px navy 8%, 0 16px 48px navy 5%  
glow-s: 0 0 20px blue 18%  
glow-m: 0 0 32px blue 26%  
glass-highlight: inset 0 1px 0 white 45% (light), white 12% (dark)  
glass-nav: 0 4px 20px navy 6%, 0 0 20px blue 16%, glass-highlight, with 10 px background blur  
In dark theme, separate cards with surface colours and borders, not shadows.

## RULES  
Use semantic tokens in components, never raw hex values.  
Only one accent button on a screen. Other buttons are strong or outline.  
Links in body text are rose and underlined, so colour is not the only sign.  
Use the text styles above. Some mockup labels in Figma were scaled to odd sizes, such as 6.8 or 12.6 px: do not copy those.
