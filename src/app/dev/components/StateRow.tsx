import type { ReactNode } from 'react';

/**
 * Shows one component in all five states at once.
 *
 * hover / active / focus cannot be triggered in a static page, so the
 * demo adds .is-hover / .is-active / .is-focus. Those classes are
 * declared alongside the real :hover / :active / :focus-visible rules
 * in components.css — one set of declarations, two ways in, so the
 * demo can never drift from the live behaviour.
 */
export const STATES = ['default', 'hover', 'focus', 'active', 'disabled'] as const;
export type State = (typeof STATES)[number];

export function stateClass(s: State) {
  return s === 'default' || s === 'disabled' ? '' : `is-${s}`;
}

export default function StateRow({
  render,
}: {
  render: (s: State, cls: string) => ReactNode;
}) {
  return (
    <div className="dev-states">
      {STATES.map((s) => (
        <span key={s} className="dev-state">
          {render(s, stateClass(s))}
          <span className="dev-state__name t-label-overline">{s}</span>
        </span>
      ))}
    </div>
  );
}

/** Renders its children twice, once per theme. */
export function ThemePair({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="dev-pair">
      <div className="dev-panel" data-theme="light">
        <span className="dev-panel__name t-label-overline">Light</span>
        {children}
      </div>
      <div className="dev-panel" data-theme="dark">
        <span className="dev-panel__name t-label-overline">Dark</span>
        {children}
      </div>
    </div>
  );
}
