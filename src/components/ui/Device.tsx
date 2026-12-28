import type { ReactNode } from 'react';

type DeviceProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Navy bezel around a screen. No Figma measurements exist for these, so
 * the proportions are read off the case study pictures — flagged for
 * review rather than guessed silently.
 *
 * Decorative frame only: whatever goes inside carries the alt text.
 */
export function DevicePhone({ children, className = '' }: DeviceProps) {
  return (
    <div className={`device-phone ${className}`.trim()}>
      <div className="device-phone__screen">{children}</div>
    </div>
  );
}

export function DeviceLaptop({ children, className = '' }: DeviceProps) {
  return (
    <div className={`device-laptop ${className}`.trim()}>
      <div className="device-laptop__screen">{children}</div>
    </div>
  );
}
