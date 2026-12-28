import type { ElementType, ComponentPropsWithoutRef, ReactNode } from 'react';

export type GlassVariant =
  | 'bg'
  | 'navbar'
  | 'arrow'
  | 'cover'
  | 'card'
  | 'control'
  | 'label';

type GlassSurfaceProps<T extends ElementType> = {
  /** Which DESIGN.md recipe to use. */
  variant: GlassVariant;
  /** Render as a different element — 'nav', 'button', 'span'… */
  as?: T;
  className?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className' | 'children'>;

/**
 * The only way glass gets applied in this project.
 *
 * Every recipe already carries the 1px top-left edge light and the
 * saturate(1.2) base version, and degrades to a solid surface when the
 * browser has no backdrop-filter or the visitor has asked for less
 * transparency — see glass.css.
 *
 * Do not nest one of these inside another: DESIGN.md caps the page at
 * about 8 blurred pieces, and a blur inside a blur costs double for no
 * visible gain.
 */
export default function GlassSurface<T extends ElementType = 'div'>({
  variant,
  as,
  className = '',
  children,
  ...rest
}: GlassSurfaceProps<T>) {
  const Tag = (as || 'div') as ElementType;
  return (
    <Tag className={`glass glass--${variant} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
