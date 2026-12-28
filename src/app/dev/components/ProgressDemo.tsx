'use client';

import ProgressIndicator from '@/components/showcase/ProgressIndicator';

const SECTIONS = [
  { id: 'demo-overview', label: 'Overview' },
  { id: 'demo-challenge', label: 'The challenge' },
  { id: 'demo-insight', label: 'Key insight' },
  { id: 'demo-solution', label: 'Solution' },
  { id: 'demo-outcome', label: 'Outcome' },
];

/** Five stand-in sections so the indicator has something to track. */
export default function ProgressDemo() {
  return (
    <>
      <ProgressIndicator sections={SECTIONS} />
      <div>
        {SECTIONS.map(({ id, label }, i) => (
          <div
            key={id}
            id={id}
            className={i === 2 ? 'dev-on-dark' : undefined}
            style={{ minHeight: '60svh', paddingBlock: 'var(--space-24)' }}
          >
            <h3 className={`t-heading-case ${i === 2 ? '' : ''}`}
                style={i === 2 ? { color: 'var(--on-image-text)' } : undefined}>
              {label}
            </h3>
            <p className="dev-note t-body-default">
              {i === 2
                ? 'A navy band. The faint bars switch to translucent white here so they stay visible, and the current bar stays rose.'
                : 'Stand-in section.'}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
