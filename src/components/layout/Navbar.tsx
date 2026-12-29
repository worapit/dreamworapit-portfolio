'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { List, Moon, Sun, X } from '@phosphor-icons/react';
import GlassSurface from '@/components/ui/GlassSurface';
import IconButton from '@/components/ui/IconButton';
import NavLink from '@/components/layout/NavLink';
import Logo from '@/components/layout/Logo';
import Button from '@/components/ui/Button';
import { useTheme } from '@/hooks/useTheme';

const LINKS = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
] as const;


export default function Navbar() {
  const pathname = usePathname();
  const { isDark, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const close = () => setOpen(false);


  return (
    <header className="nav">
      <div className="nav__inner">
        <Link href="/" className="nav__logo" aria-label="w0rapit — home">
          <Logo />
        </Link>

        <GlassSurface variant="navbar" as="nav" className="nav__pill" aria-label="Main">
          <IconButton
            label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            size="sm"
            onClick={toggle}
            pressed={isDark}
          >
            {isDark ? <Moon size={20} /> : <Sun size={20} />}
          </IconButton>

          <div className="nav__links">
            {LINKS.map(({ label, href }) => (
              <NavLink key={href} href={href} active={isActive(href)}>
                {label}
              </NavLink>
            ))}
            <Button href="/#contact" variant="strong" size="md">
              Get in Touch
            </Button>
          </div>

          <IconButton
            label={open ? 'Close menu' : 'Open menu'}
            size="sm"
            className="nav__menu-btn"
            onClick={() => setOpen((v) => !v)}
            expanded={open}
            controls="nav-menu"
          >
            {open ? <X size={20} /> : <List size={20} />}
          </IconButton>
        </GlassSurface>
      </div>

      {open && (
        <div id="nav-menu" className="nav__sheet">
          {LINKS.map(({ label, href }) => (
            <NavLink key={href} href={href} active={isActive(href)} onClick={close}>
              {label}
            </NavLink>
          ))}
          <Button href="/#contact" variant="strong" size="md">
            Get in Touch
          </Button>
        </div>
      )}
    </header>
  );
}
