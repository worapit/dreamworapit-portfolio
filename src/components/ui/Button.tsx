import Link from 'next/link';
import type { ReactNode } from 'react';

export type ButtonVariant = 'accent' | 'strong' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg';

type Common = {
  /** Only ONE accent button per screen. Everything else is strong or outline. */
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type AsButton = Common & {
  href?: undefined;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
};

type AsLink = Common & {
  href: string;
  /** Opens in a new tab and announces that to screen readers. */
  external?: boolean;
};

export type ButtonProps = AsButton | AsLink;

const classesFor = (
  variant: ButtonVariant,
  size: ButtonSize,
  className: string
) => `btn btn--${variant} btn--${size} ${className}`.trim();

export default function Button(props: ButtonProps) {
  const { variant = 'strong', size = 'md', className = '', children } = props;
  const cls = classesFor(variant, size, className);

  if ('href' in props && props.href !== undefined) {
    if (props.external) {
      return (
        <a className={cls} href={props.href} target="_blank" rel="noopener noreferrer">
          {children}
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      );
    }
    /* A link to a place on this page is not a navigation, and routing
       it as one breaks it: the App Router compares the URL it is
       asked for with the one it is on, finds them equal the second
       time you press "Explore my work", and does nothing. A plain
       anchor re-runs the browser's own scroll-to-fragment every
       time, which is the behaviour being asked for. */
    if (props.href.startsWith('#')) {
      return (
        <a className={cls} href={props.href}>
          {children}
        </a>
      );
    }

    return (
      <Link className={cls} href={props.href}>
        {children}
      </Link>
    );
  }

  const { onClick, type = 'button', disabled } = props;
  return (
    <button className={cls} type={type} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
