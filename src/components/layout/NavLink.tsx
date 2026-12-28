import Link from 'next/link';
import type { ReactNode } from 'react';

export type NavLinkProps = {
  href: string;
  children: ReactNode;
  active?: boolean;
  external?: boolean;
  onClick?: () => void;
  className?: string;
};

/**
 * Label with a 1.5px underline 4px beneath it. The underline is always
 * in the DOM and only changes opacity, so nothing shifts between
 * states. Active keeps text-primary and turns the underline rose — the
 * colour is never the only signal.
 */
export default function NavLink({
  href,
  children,
  active = false,
  external = false,
  onClick,
  className = '',
}: NavLinkProps) {
  const cls = `nav__link t-label-nav ${className}`.trim();

  if (external) {
    return (
      <a
        className={cls}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      className={cls}
      href={href}
      aria-current={active ? 'page' : undefined}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}
