import Button from '@/components/ui/Button';
import IconButton from '@/components/ui/IconButton';

/* The same three the jump nav under the contact card carries on
   phones — this one is the desktop half of that pair. */
const PAGES = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
] as const;

/* Brand marks, drawn here rather than pulled from a new icon package
   for two glyphs. Phosphor has no Gmail at all and its LinkedIn is
   monochrome, and the point of this row is the brand colour.
   Both are aria-hidden: the IconButton around them carries the name. */
function LinkedInMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden focusable="false">
      <path
        fill="#0A66C2"
        d="M20.45 2H3.55A1.53 1.53 0 0 0 2 3.51v16.98A1.53 1.53 0 0 0 3.55 22h16.9A1.53 1.53 0 0 0 22 20.49V3.51A1.53 1.53 0 0 0 20.45 2ZM8.08 18.74H5.15V9.3h2.93v9.44ZM6.61 8a1.7 1.7 0 1 1 1.7-1.7 1.7 1.7 0 0 1-1.7 1.7Zm12.24 10.74h-2.93v-4.59c0-1.09-.02-2.5-1.52-2.5s-1.76 1.19-1.76 2.42v4.67H9.71V9.3h2.81v1.29h.04a3.08 3.08 0 0 1 2.77-1.52c2.97 0 3.52 1.95 3.52 4.49v5.18Z"
      />
    </svg>
  );
}

/* Gmail's envelope body is not a shape — it is whatever sits behind
   the mark, which is why .footer__social keeps a white disc in both
   themes. */
function GmailMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden focusable="false">
      <path fill="#4CAF50" d="M45 16.2 40 18.95l-5 4.75V40h7a3 3 0 0 0 3-3V16.2Z" />
      <path fill="#1E88E5" d="M3 16.2l3.61 1.71L13 23.7V40H6a3 3 0 0 1-3-3V16.2Z" />
      <path fill="#E53935" d="M35 11.2 24 19.45 13 11.2l-1 5.8 1 6.7 11 8.25 11-8.25 1-6.7Z" />
      <path fill="#C62828" d="M3 12.3v3.9l10 7.5V11.2L9.88 8.86A4.3 4.3 0 0 0 3 12.3Z" />
      <path fill="#FBC02D" d="M45 12.3v3.9l-10 7.5V11.2l3.12-2.34A4.3 4.3 0 0 1 45 12.3Z" />
    </svg>
  );
}

/* TODO(content): real handles and address — question 9 on your list.
   Nothing here is published until you confirm them. */
const SOCIAL = [
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/worapit',
    Mark: LinkedInMark,
  },
  {
    label: 'Email',
    href: 'mailto:worapit.m@gmail.com',
    Mark: GmailMark,
  },
] as const;

export default function Footer() {
  return (
    <footer className="footer">
      <span className="footer__copy t-body-sm">© 2026 w0rapit</span>

      <nav className="footer__nav" aria-label="Pages">
        {PAGES.map(({ href, label }) => (
          <Button key={href} variant="outline" size="md" href={href}>
            {label}
          </Button>
        ))}
      </nav>

      <div className="footer__social">
        {SOCIAL.map(({ label, href, Mark }) => (
          <IconButton
            key={label}
            label={label}
            href={href}
            external={!href.startsWith('mailto:')}
            bordered
          >
            <Mark />
          </IconButton>
        ))}
      </div>
    </footer>
  );
}
