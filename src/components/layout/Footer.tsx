import {
  EnvelopeSimple,
  InstagramLogo,
  LinkedinLogo,
} from '@phosphor-icons/react/dist/ssr';
import IconButton from '@/components/ui/IconButton';

/* TODO(content): real handles and address — question 9 on your list.
   Nothing here is published until you confirm them. */
const SOCIAL = [
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/worapit',
    Icon: LinkedinLogo,
    /* Brand marks are solid. An outlined company logo reads as a
       drawing of a logo rather than the logo itself. Everything that
       is not a brand stays Regular weight, per DESIGN.md → ICONS. */
    brand: true,
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/',
    Icon: InstagramLogo,
    brand: true,
  },
  {
    label: 'Email',
    href: 'mailto:worapit.m@gmail.com',
    Icon: EnvelopeSimple,
    brand: false,
  },
] as const;

export default function Footer() {
  return (
    <footer className="footer">
      <span className="footer__copy t-body-sm">© 2026 w0rapit</span>
      <div className="footer__social">
        {SOCIAL.map(({ label, href, Icon, brand }) => (
          <IconButton
            key={label}
            label={label}
            href={href}
            external={!href.startsWith('mailto:')}
            bordered
          >
            <Icon size={20} weight={brand ? 'fill' : 'regular'} />
          </IconButton>
        ))}
      </div>
    </footer>
  );
}
