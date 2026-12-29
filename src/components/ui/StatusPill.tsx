import GlassSurface from '@/components/ui/GlassSurface';

export type StatusPillProps = {
  children: React.ReactNode;
  /**
   * 'bg' is the glass pill over the water.
   * 'control' is the one inside the contact card, which has no blur
   * because the card beneath it is already opaque.
   * 'bare' drops the chrome entirely: no fill, no border, no padding,
   * just the dot and the text.
   */
  surface?: 'bg' | 'control' | 'bare';
  className?: string;
};

export default function StatusPill({
  children,
  surface = 'bg',
  className = '',
}: StatusPillProps) {
  const dot = <span className="status-pill__dot" aria-hidden />;

  if (surface === 'bare') {
    return (
      <span className={`status-pill status-pill--bare t-label-pill ${className}`.trim()}>
        {dot}
        {children}
      </span>
    );
  }

  return (
    <GlassSurface
      variant={surface === 'control' ? 'control' : 'bg'}
      className={`status-pill t-label-pill ${className}`.trim()}
    >
      {dot}
      {children}
    </GlassSurface>
  );
}
