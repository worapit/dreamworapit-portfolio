import type { Metadata } from 'next';
import { Source_Serif_4, DM_Sans, IBM_Plex_Sans_Thai } from 'next/font/google';
import '@/styles/globals.css';
import { THEME_INIT_SCRIPT } from '@/hooks/useTheme';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ContactModalHost from '@/components/layout/ContactModalHost';
import SiteIntro, { INTRO_INIT_SCRIPT } from '@/components/identity/SiteIntro';
import BubbleCursor from '@/components/identity/BubbleCursor';
import PageFade from '@/components/motion/PageFade';

/* ── Fonts ──
   Self-hosted by next/font, so there is no layout shift and no request
   to Google at runtime. The variable goes on <html>, not <body>: a
   custom property that references another custom property resolves
   against the element that declares it, so --font-sans on :root can
   only see --font-dm-sans if that is declared on :root too. */
const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-source-serif',
  display: 'swap',
  weight: ['400', '500'],
  style: ['normal', 'italic'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

/* DM Sans has no Thai glyphs. Anything marked lang="th" uses this. */
const ibmPlexThai = IBM_Plex_Sans_Thai({
  subsets: ['thai', 'latin'],
  variable: '--font-ibm-plex-thai',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'w0rapit — UX/UI Designer',
  description:
    'Worapit M. turns complex workflows into products that feel natural. PropTech, education and design systems.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sourceSerif.variable} ${dmSans.variable} ${ibmPlexThai.variable}`}
    >
      <head>
        {/*
          Sets data-theme before first paint, so there is no flash of the
          wrong theme. Must be inline and parser-blocking. The logic is
          shared with useTheme so the two can never disagree: a stored
          choice wins, otherwise follow the system setting.
          suppressHydrationWarning above is required because this runs
          before React hydrates and the server cannot know the result.
        */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {/*
          Same reason, one tab later: marks <html> before first paint
          if the opening has already run this session, so a second page
          never shows the overlay even for a frame.
        */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_INIT_SCRIPT }} />
      </head>
      <body>
        {/* First in the body so it is painted with the first frame,
            before anything it covers. */}
        <SiteIntro />
        <a href="#main" className="skip-link t-label-nav">
          Skip to main content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1}>
          <PageFade>{children}</PageFade>
        </main>
        <div className="wrap">
          <Footer />
        </div>
        {/* Mounted at layout level so the modal's position:fixed
            resolves against the viewport, not a transformed ancestor. */}
        <ContactModalHost />
        {/* Decides for itself whether this device should have one. */}
        <BubbleCursor />
      </body>
    </html>
  );
}
