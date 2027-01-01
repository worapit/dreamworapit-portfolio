/* The rest of a div's props come too: the hero floats these chips,
   and the side and the drop down the picture belong to whoever is
   placing them, not to the chip. */
export type StatChipProps = React.ComponentProps<'div'> & {
  /** The number, exactly as written in Figma. Never invent one. */
  value: string;
  label: string;
  /** 'lg' is the result row. 'sm' floats over a case study hero. */
  size?: 'lg' | 'sm';
};

export default function StatChip({
  value,
  label,
  size = 'lg',
  className = '',
  ...rest
}: StatChipProps) {
  return (
    <div className={`stat-chip stat-chip--${size} ${className}`.trim()} {...rest}>
      <span className={`stat-chip__value ${size === 'lg' ? 't-stat-large' : 't-stat-small'}`}>
        {value}
      </span>
      <span className="stat-chip__label t-body-default">{label}</span>
    </div>
  );
}
