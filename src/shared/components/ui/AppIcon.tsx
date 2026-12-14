import type { LucideIcon } from 'lucide-react';

export const ICON_STROKE_WIDTH = 1.75;

interface AppIconProps {
  icon: LucideIcon;
  size?: number;
  className?: string;
}

/** Ícono Lucide delineado uniforme (`stroke-width: 1.75`, `currentColor`, decorativo). */
export function AppIcon({ icon: Icon, size = 16, className }: AppIconProps) {
  return (
    <Icon
      size={size}
      strokeWidth={ICON_STROKE_WIDTH}
      color="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    />
  );
}
