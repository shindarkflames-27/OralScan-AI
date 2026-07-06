import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'accent';

const variants: Record<BadgeVariant, string> = {
  default: 'bg-white/5 text-neutral-300 border-white/10',
  success: 'bg-success-600/15 text-success-500 border-success-600/30',
  warning: 'bg-warning/15 text-warning border-warning/30',
  danger: 'bg-accent/15 text-accent-400 border-accent/30',
  info: 'bg-info/15 text-info border-info/30',
  accent: 'bg-accent/20 text-accent-300 border-accent/40',
};

export function Badge({
  className,
  variant = 'default',
  ...props
}: HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border',
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
