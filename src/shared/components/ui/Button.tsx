import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { LoaderCircle, type LucideIcon } from 'lucide-react';

import { cx } from '../../lib/cx';
import { AppIcon } from './AppIcon';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: LucideIcon;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'secondary',
    size = 'md',
    loading = false,
    icon,
    disabled,
    className,
    type = 'button',
    children,
    ...rest
  },
  ref,
) {
  const iconSize = size === 'lg' ? 20 : 16;
  return (
    <button
      ref={ref}
      type={type}
      className={cx('cv-btn', className)}
      data-variant={variant}
      data-size={size}
      data-loading={loading ? 'true' : undefined}
      aria-busy={loading || undefined}
      disabled={disabled === true || loading}
      {...rest}
    >
      {loading ? (
        <AppIcon icon={LoaderCircle} size={iconSize} className="cv-spin" />
      ) : (
        icon && <AppIcon icon={icon} size={iconSize} />
      )}
      {children}
    </button>
  );
});

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  label: string;
  icon: LucideIcon;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, icon, className, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx('cv-icon-btn', className)}
      aria-label={label}
      title={label}
      {...rest}
    >
      <AppIcon icon={icon} size={20} />
    </button>
  );
});
