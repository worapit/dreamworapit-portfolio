import {
  EnvelopeSimple,
  InstagramLogo,
  LinkedinLogo,
} from '@phosphor-icons/react/dist/ssr';
import IconButton from '@/components/ui/IconButton';

/* TODO(content): real handles and address — question 9 on your list.
   Nothing here is published until you confirm them. */
const SOCIAL = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/worapit', Icon: LinkedinLogo },
  { label: 'Instagram', href: 'https://instagram.com/', Icon: InstagramLogo },
  { label: 'Email', href: 'mailto:worapit.m@gmail.com', Icon: EnvelopeSimple },
] as const;

export default function Footer() {
  return (
    <footer className="footer">
      <span className="footer__copy t-body-sm">© 2026 w0rapit</span>
      <div className="footer__social">
        {SOCIAL.map(({ label, href, Icon }) => (
          <IconButton
            key={label}
            label={label}
            href={href}
            external={!href.startsWith('mailto:')}
            bordered
          >
            <Icon weight="fill" size={20} />
          </IconButton>
        ))}
      </div>
    </footer>
  );
}
