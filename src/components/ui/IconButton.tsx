import Link from 'next/link';
import type { ReactNode } from 'react';

type Common = {
  /** Always required — the icon alone says nothing to a screen reader. */
  label: string;
  /** 'sm' is the 34px size used inside the navbar. */
  size?: 'sm' | 'md';
  /** Glass fill with a 1px border — the footer and carousel style. */
  bordered?: boolean;
  className?: string;
  children: ReactNode;
};

type AsButton = Common & {
  href?: undefined;
  onClick?: () => void;
  disabled?: boolean;
  pressed?: boolean;
  expanded?: boolean;
  controls?: string;
};

type AsLink = Common & { href: string; external?: boolean };

export type IconButtonProps = AsButton | AsLink;

export default function IconButton(props: IconButtonProps) {
  const { label, size = 'md', bordered = false, className = '', children } = props;
  const cls = [
    'icon-btn',
    size === 'sm' && 'icon-btn--sm',
    bordered && 'icon-btn--bordered',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if ('href' in props && props.href !== undefined) {
    const external = props.external
      ? { target: '_blank', rel: 'noopener noreferrer' }
      : {};
    const Tag = props.external ? 'a' : Link;
    return (
      <Tag className={cls} href={props.href} aria-label={label} {...external}>
        {children}
      </Tag>
    );
  }

  return (
    <button
      type="button"
      className={cls}
      aria-label={label}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-pressed={props.pressed}
      aria-expanded={props.expanded}
      aria-controls={props.controls}
    >
      {children}
    </button>
  );
}
