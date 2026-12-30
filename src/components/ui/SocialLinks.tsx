import IconButton from '@/components/ui/IconButton';

/* The brand marks, drawn here rather than pulled from an icon package
   for two glyphs: Phosphor has no Gmail at all, and its LinkedIn is
   monochrome, which is the one thing this row is not.

   Both are aria-hidden; the IconButton around them carries the name.

   This file is the only place either mark, either address, or the
   button's look is written down. The footer and the contact dialog
   both render <SocialLinks />, so a change here lands in both and
   they cannot drift apart. */

/* The round mark, not the rounded square: the "in" sits in a solid
   LinkedIn-blue circle, which the white disc behind it then rings.

   Two numbers, deliberately independent. The circle is 32 inside the
   40px button, so 4 of disc shows all round. The "in" is 16: the
   glyph is 13.7 of the 24 viewBox, which at 32 would render 18.3px,
   so the group is scaled 0.876 about its own centre to bring it to
   16 exactly. Change either without touching the other. */
function LinkedInMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden focusable="false">
      <circle cx="12" cy="12" r="12" fill="#0A66C2" />
      <g transform="translate(12 11.67) scale(.876) translate(-12 -11.67)">
        <path
          fill="#fff"
          d="M8.08 18.74H5.15V9.3h2.93v9.44ZM6.61 8a1.7 1.7 0 1 1 1.7-1.7 1.7 1.7 0 0 1-1.7 1.7Zm12.24 10.74h-2.93v-4.59c0-1.09-.02-2.5-1.52-2.5s-1.76 1.19-1.76 2.42v4.67H9.71V9.3h2.81v1.29h.04a3.08 3.08 0 0 1 2.77-1.52c2.97 0 3.52 1.95 3.52 4.49v5.18Z"
        />
      </g>
    </svg>
  );
}

/* Built to match LinkedInMark: same 32px circle, same 16px mark
   sitting in it, so the two buttons read as a pair. The disc is a
   faint grey rather than a brand colour — Gmail has no single one,
   and a loud fill next to LinkedIn's blue would make this the louder
   of the two.

   The envelope is drawn in a 48 viewBox and spans x 3-45, y 8.6-40,
   so the group is scaled 0.2857 (42 units down to 12 of the 24 box =
   16px) and offset to put its centre on the circle's. */
function GmailMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden focusable="false">
      <circle cx="12" cy="12" r="12" fill="#EDEFF3" />
      <g transform="translate(5.143 5.057) scale(.2857)">
        <path fill="#4CAF50" d="M45 16.2 40 18.95l-5 4.75V40h7a3 3 0 0 0 3-3V16.2Z" />
        <path fill="#1E88E5" d="M3 16.2l3.61 1.71L13 23.7V40H6a3 3 0 0 1-3-3V16.2Z" />
        <path fill="#E53935" d="M35 11.2 24 19.45 13 11.2l-1 5.8 1 6.7 11 8.25 11-8.25 1-6.7Z" />
        <path fill="#C62828" d="M3 12.3v3.9l10 7.5V11.2L9.88 8.86A4.3 4.3 0 0 0 3 12.3Z" />
        <path fill="#FBC02D" d="M45 12.3v3.9l-10 7.5V11.2l3.12-2.34A4.3 4.3 0 0 1 45 12.3Z" />
      </g>
    </svg>
  );
}

/** Both confirmed by you on 2026-12-30 — no longer placeholders. */
export const SOCIAL = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/worapitm',
    Mark: LinkedInMark,
  },
  {
    label: 'Email',
    href: 'mailto:worapit.m@gmail.com',
    Mark: GmailMark,
  },
] as const;

/**
 * The social buttons, with no row around them — a fragment, so each
 * caller supplies its own container and can put other things in it
 * (the dialog puts a Resume button on the same line).
 */
export default function SocialLinks() {
  return (
    <>
      {SOCIAL.map(({ label, href, Mark }) => (
        <IconButton
          key={label}
          label={label}
          href={href}
          external={!href.startsWith('mailto:')}
          bordered
          className="social-btn"
        >
          <Mark />
        </IconButton>
      ))}
    </>
  );
}
