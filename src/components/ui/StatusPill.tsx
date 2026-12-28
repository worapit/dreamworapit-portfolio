import GlassSurface from '@/components/ui/GlassSurface';

export type StatusPillProps = {
  children: React.ReactNode;
  /**
   * 'bg' is the hero pill sitting over the water.
   * 'control' is the one inside the contact card, which has no blur
   * because the card beneath it is already opaque.
   */
  surface?: 'bg' | 'control';
  className?: string;
};

export default function StatusPill({
  children,
  surface = 'bg',
  className = '',
}: StatusPillProps) {
  return (
    <GlassSurface
      variant={surface === 'control' ? 'control' : 'bg'}
      className={`status-pill t-label-pill ${className}`.trim()}
    >
      <span className="status-pill__dot" aria-hidden />
      {children}
    </GlassSurface>
  );
}
