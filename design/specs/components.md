# Component measurements

Exact values from Figma, in px, at 1440 wide. x and y are measured from the top left of the page (or of the component). Fill, colour and border names are the tokens in DESIGN.md. "type" is the text style in DESIGN.md.

The progress indicator and More projects still have old colours here. Use DESIGN.md colours for them.

## Navbar

- **Navbar Pill** | x0 y0 431×57 | row gap 24 | padding 0 8 0 14 | radius full | fill glass/nav | border 1 border/default | effect Liquid Glass/navbar
  - **Icon Button** | x15 y11.5 34×34 | row gap 0 | radius full
    - **Icon/sun** | x22 y18.5 20×20
  - **Nav Link** | x73 y15.8 35×25.5 | column gap 4
    - **Label** | x73 y15.8 35×20 | color text/primary | type Label/Nav | text "Work"
    - **Underline** | x73 y39.8 35×1.5 | fill accent/default
  - **Nav Link** | x132 y15.8 41×25.5 | column gap 4
    - **Label** | x132 y15.8 41×20 | color text/secondary | type Label/Nav | text "About"
    - **Underline** | x132 y39.8 41×1.5 | opacity 0% | fill text/primary
  - **Resume** | x197 y15.8 71×25.5 | row gap 2
    - **Nav Link** | x197 y15.8 53×25.5 | column gap 4
      - **Label** | x197 y15.8 53×20 | color text/secondary | type Label/Nav | text "Resume"
      - **Underline** | x197 y39.8 53×1.5 | opacity 0% | fill text/primary
    - **Icon/arrow-up-right** | x252 y15.8 16×16
  - **Button** | x292 y8.5 130×40 | row gap 8 | padding 0 20 0 20 | radius full | fill strong/default | border 1 border/strong | effect Glass/highlight
    - **Label** | x313 y21.5 88×14 | color on/strong | type Button/md | text "Get in Touch"

## Button, accent, lg

- **Button** | x0 y0 153×48 | row gap 8 | padding 0 28 0 28 | radius full | fill accent/default | border 1 border/strong | effect Glass/highlight
  - **Label** | x29 y16.5 95×15 | color on/accent | type Button/lg | text "See my work"

## Button, outline, lg

- **Button** | x0 y0 117×48 | row gap 8 | padding 0 28 0 28 | radius full | border 1 border/strong
  - **Label** | x29 y16.5 59×15 | color text/primary | type Button/lg | text "Resume"

## Button, outline, md

- **Button** | x0 y0 137×40 | row gap 8 | padding 0 20 0 20 | radius full | border 1 border/strong
  - **Label** | x21 y13 95×14 | color text/primary | type Button/md | text "All Projects →"

## Status pill

- **Status Pill** | x0 y0 248×44 | row gap 8 | padding 0 18 0 18 | radius full | fill glass/bg | border 1 border/strong | effect Glass/highlight
  - **Dot** | x19 y18 8×8 | fill accent/default
  - **Label** | x35 y10 194×24 | color text/secondary | type Label/Pill | text "Open to product design roles"

## Featured project card

- **Project Card / Featured** | x0 y0 960×720 | column gap 0 | radius 24 | border 1 border/strong | effect Glass/highlight
  - **Thumbnail** | x0 y0 960×720 | fill image
  - **Shade** | x0 y0 960×720 | fill gradient
  - **Content** | x1 y522 958×197 | row gap 24 | padding 40 40 40 40
    - **Text** | x41 y562 657×117 | column gap 8
      - **Meta** | x41 y562 233×25 | color on-image/text-2 | type Label/Meta | text "Livinginsider | Create/Edit Post"
      - **Title** | x41 y595 657×84 | color on-image/text | type Title/Project | text "Making a complex listing flow manageable, backed by a shared design system."
    - **Arrow** | x875 y635 44×44 | row gap 0 | radius full | fill glass/arrow | effect Liquid Glass/arrow
      - **Icon/arrow-up-right** | x887 y647 20×20

## Project card, default

- **Project Card / Grid** | x0 y0 352×440 | column gap 0 | radius 24
  - **Thumbnail** | x0 y0 352×440 | fill surface/2
  - **Shade** | x0 y0 352×440 | fill gradient
  - **Content** | x0 y345 352×95 | row gap 8 | padding 20 24 20 24
    - **Text** | x24 y365 268×55 | column gap 4
      - **Title** | x24 y365 268×32 | color on-image/text | type Title/Card | text "Create/Edit Post"
      - **Client** | x24 y401 86×19 | color on-image/text-2 | type Label/Overline | text "Livinginsider"
    - **Arrow** | x292 y384 36×36 | row gap 0 | radius full | fill glass/arrow | effect Liquid Glass/arrow
      - **Icon/arrow-up-right** | x300 y392 20×20

## Project card, coming soon

- **Project Card / Grid** | x0 y0 352×440 | column gap 0 | radius 24
  - **Thumbnail** | x0 y0 352×440 | fill surface/2
  - **Frosted veil** | x0 y0 352×440 | radius 24 | fill glass/cover | effect Liquid Glass/cover
  - **Tag** | x12 y12 111×28 | row gap 0 | padding 0 12 0 12 | radius full | fill on-image/badge
    - **Label** | x24 y16.5 87×19 | color on-image/text | type Label/Overline | text "Coming soon"
  - **Content** | x0 y345 352×95 | row gap 8 | padding 20 24 20 24
    - **Text** | x24 y365 304×55 | column gap 4
      - **Title** | x24 y365 304×32 | color on-image/text | type Title/Card | text "AI Search"
      - **Client** | x24 y401 86×19 | color on-image/text-2 | type Label/Overline | text "Livinginsider"

## Contact card

- **Contact Card / Glass** | x0 y0 1120×516 | column gap 40 | padding 107 64 107 64 | radius 24 | fill gradient | border 1 border/default | effect Shadow/lift
  - **Colour light** | x-80 y-120 460×360 | opacity 45% | fill glow/blue
  - **Colour light** | x700 y276 480×340 | opacity 30% | fill glow/rose
  - **Colour light** | x470.4 y258 360×260 | opacity 26% | fill glow/blue
  - **Status Pill** | x404 y108 312×44 | row gap 8 | padding 0 18 0 18 | radius full | fill glass/control | border 1 border/strong
    - **Dot** | x423 y126 8×8 | fill accent/default
    - **Label** | x439 y118 258×24 | color text/secondary | type Label/Pill | text "Available for Freelance • Collaborations"
  - **Heading** | x296 y192 528×128 | color text/primary | type Display/Section | text "Let’s build something / meaningful together."
  - **Button** | x487 y360 146×48 | row gap 8 | padding 0 28 0 28 | radius full | fill glass/control | border 1 border/strong
    - **Label** | x516 y376.5 88×15 | color text/primary | type Button/lg | text "Contact Me"

## Picture tile with glass label

- **Journal** | x0 y0 268×200 | column gap 8
  - **Image Tile** | x0 y0 268×200 | column gap 16 | radius 16 | fill surface/2 | border 1 border/default
    - **Icon/image** | x124 y72.5 20×20
    - **Label** | x106.5 y108.5 55×19 | color text/tertiary | type Label/Overline | text "Journal"
  - **Glass label** | x12 y152 121×36 | row gap 0 | padding 8 14 8 14 | radius full | fill glass/label | effect Liquid Glass/label
    - **Label/Value** | x26 y160 93×20 | color on-image/text | type Label/Value | text "AI Playground"

## Footer

- **Footer** | x0 y0 1120×40 | row gap 0
  - **Copyright** | x0 y9.5 104×21 | color text/tertiary | type Body/Small | text "© 2026 w0rapit"
  - **Social** | x984 y0 136×40 | row gap 8
    - **Icon Button** | x984 y0 40×40 | row gap 0 | radius full | fill glass/bg | border 1 border/strong | effect Glass/highlight
      - **Icon/linkedin** | x994 y10 20×20
    - **Icon Button** | x1032 y0 40×40 | row gap 0 | radius full | fill glass/bg | border 1 border/strong | effect Glass/highlight
      - **Icon/instagram** | x1042 y10 20×20
    - **Icon Button** | x1080 y0 40×40 | row gap 0 | radius full | fill glass/bg | border 1 border/strong | effect Glass/highlight
      - **Icon/mail** | x1090 y10 20×20

## Progress indicator

- **Progress Indicator** | x0 y0 40×236 | column gap 16
  - **Progress Item** | x0 y0 40×20
    - **Bar** | x0 y8.5 40×3 | radius 2 | fill text/primary
  - **Progress Item** | x0 y36 40×20
    - **Bar** | x16 y44.5 24×3 | radius 2 | fill border/default
  - **Progress Item** | x0 y72 40×20
    - **Bar** | x16 y80.5 24×3 | radius 2 | fill border/default
  - **Progress Item** | x0 y108 40×20
    - **Bar** | x16 y116.5 24×3 | radius 2 | fill border/default
  - **Progress Item** | x0 y144 40×20
    - **Bar** | x16 y152.5 24×3 | radius 2 | fill border/default
  - **Progress Item** | x0 y180 40×20
    - **Bar** | x16 y188.5 24×3 | radius 2 | fill border/default
  - **Progress Item** | x0 y216 40×20
    - **Bar** | x16 y224.5 24×3 | radius 2 | fill border/default

## More projects

- **More Projects** | x0 y0 1440×834 | column gap 40 | padding 80 0 80 0 | fill bg/default
  - **Heading** | x0 y80 1280×106 | column gap 13 | padding 0 0 16 160
    - **Eyebrow** | x160 y80 127×24 | color text/secondary | type Label/Eyebrow | text "More Projects"
    - **Title** | x160 y117 1120×53 | color text/primary | type Display/Subsection | text "Explore more of my work."
  - **Card track** | x0 y226 1440×440 | row gap 32 | padding 0 0 0 160
    - **Project Card / Grid** | x160 y226 352×440 | column gap 0 | radius 24
      - **Thumbnail** | x160 y226 352×440 | fill surface/2
      - **Shade** | x160 y226 352×440 | fill gradient
      - **Content** | x160 y571 352×95 | row gap 8 | padding 20 24 20 24
        - **Text** | x184 y591 268×55 | column gap 4
          - **Title** | x184 y591 268×32 | color thumb/on-primary | type Title/Card | text "Create/Edit Post"
          - **Client** | x184 y627 136×19 | color thumb/on-secondary | type Label/Overline | text "Complex Workflows"
        - **Arrow** | x452 y610 36×36 | row gap 0 | radius full | fill thumb/control
          - **Icon/arrow-up-right** | x460 y618 20×20
    - **Project Card / Grid** | x544 y226 352×440 | column gap 0 | radius 24
      - **Thumbnail** | x544 y226 352×440 | fill surface/2
      - **Shade** | x544 y226 352×440 | fill gradient
      - **Content** | x544 y571 352×95 | row gap 8 | padding 20 24 20 24
        - **Text** | x568 y591 268×55 | column gap 4
          - **Title** | x568 y591 268×32 | color thumb/on-primary | type Title/Card | text "Property Detail"
          - **Client** | x568 y627 75×19 | color thumb/on-secondary | type Label/Overline | text "Product UX"
        - **Arrow** | x836 y610 36×36 | row gap 0 | radius full | fill thumb/control
          - **Icon/arrow-up-right** | x844 y618 20×20
    - **Project Card / Grid** | x928 y226 352×440 | column gap 0 | radius 24
      - **Thumbnail** | x928 y226 352×440 | fill surface/2
      - **Shade** | x928 y226 352×440 | fill gradient
      - **Content** | x928 y571 352×95 | row gap 8 | padding 20 24 20 24
        - **Text** | x952 y591 268×55 | column gap 4
          - **Title** | x952 y591 268×32 | color thumb/on-primary | type Title/Card | text "AI Search"
          - **Client** | x952 y627 31×19 | color thumb/on-secondary | type Label/Overline | text "AI UX"
        - **Arrow** | x1220 y610 36×36 | row gap 0 | radius full | fill thumb/control
          - **Icon/arrow-up-right** | x1228 y618 20×20
    - **Project Card / Grid** | x1312 y226 352×440 | column gap 0 | radius 24
      - **Thumbnail** | x1312 y226 352×440 | fill surface/2
      - **Shade** | x1312 y226 352×440 | fill gradient
      - **Content** | x1312 y571 352×95 | row gap 8 | padding 20 24 20 24
        - **Text** | x1336 y591 268×55 | column gap 4
          - **Title** | x1336 y591 268×32 | color thumb/on-primary | type Title/Card | text "AI Assistant & Content"
          - **Client** | x1336 y627 27×19 | color thumb/on-secondary | type Label/Overline | text "AI UI"
        - **Arrow** | x1604 y610 36×36 | row gap 0 | radius full | fill thumb/control
          - **Icon/arrow-up-right** | x1612 y618 20×20
  - **Arrows** | x0 y706 1440×48 | row gap 12 | padding 0 160 0 0
    - **Previous project** | x1172 y706 48×48 | row gap 0 | radius full | fill glass/bg | border 1 border/accent | effect Glass/highlight
      - **Chevron** | x1186 y720 20×20
        - **Vector** | x1191.6 y723.1 7.5×13.8 | fill text/secondary
    - **Next project** | x1232 y706 48×48 | row gap 0 | radius full | fill glass/bg | border 1 border/accent | effect Glass/highlight
      - **Chevron** | x1246 y720 20×20
        - **Vector** | x1252.9 y723.1 7.5×13.8 | fill text/secondary

## Glass effects

- Liquid Glass/navbar: blur 10, refraction 0.9, depth 24; drop_shadow 0 6 20
- Liquid Glass/arrow: blur 4, refraction 0.9, depth 14
- Liquid Glass/cover: blur 28, refraction 0.5, depth 30
- Liquid Glass/card: blur 30, refraction 0.6, depth 30; drop_shadow 0 10 36
- Liquid Glass/control: blur 8, refraction 0.8, depth 16; drop_shadow 0 3 10
- Liquid Glass/label: blur 8, refraction 0.8, depth 16
