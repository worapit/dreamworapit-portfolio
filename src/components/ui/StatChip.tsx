export type StatChipProps = {
  /** The number, exactly as written in Figma. Never invent one. */
  value: string;
  label: string;
  /** 'lg' is the result row. 'sm' floats over a case study hero. */
  size?: 'lg' | 'sm';
  className?: string;
};

export default function StatChip({
  value,
  label,
  size = 'lg',
  className = '',
}: StatChipProps) {
  return (
    <div className={`stat-chip stat-chip--${size} ${className}`.trim()}>
      <span className={`stat-chip__value ${size === 'lg' ? 't-stat-large' : 't-stat-small'}`}>
        {value}
      </span>
      <span className="stat-chip__label t-body-default">{label}</span>
    </div>
  );
}
