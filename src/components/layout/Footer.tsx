import SocialLinks from '@/components/ui/SocialLinks';

export default function Footer() {
  return (
    <footer className="footer">
      <span className="footer__copy t-body-sm">© 2026 w0rapit</span>

      <div className="footer__social">
        <SocialLinks />
      </div>
    </footer>
  );
}
