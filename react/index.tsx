import { forwardRef, type ComponentPropsWithoutRef } from 'react';

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'default';
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'secondary', size = 'default', className = '', type = 'button', ...props }, ref,
) {
  return <button ref={ref} type={type} className={`mila-btn mila-btn-${variant} ${size === 'small' ? 'mila-btn-sm' : ''} ${className}`.trim()} {...props} />;
});

export const Input = forwardRef<HTMLInputElement, ComponentPropsWithoutRef<'input'>>(function Input(
  { className = '', ...props }, ref,
) {
  return <input ref={ref} className={`mila-input ${className}`.trim()} {...props} />;
});

export const Textarea = forwardRef<HTMLTextAreaElement, ComponentPropsWithoutRef<'textarea'>>(function Textarea(
  { className = '', ...props }, ref,
) {
  return <textarea ref={ref} className={`mila-textarea ${className}`.trim()} {...props} />;
});

export const Select = forwardRef<HTMLSelectElement, ComponentPropsWithoutRef<'select'>>(function Select(
  { className = '', ...props }, ref,
) {
  return <select ref={ref} className={`mila-select ${className}`.trim()} {...props} />;
});

type BadgeProps = ComponentPropsWithoutRef<'span'> & { variant?: 'default' | 'accent' | 'ok' | 'warn' };
export function Badge({ variant = 'default', className = '', ...props }: BadgeProps) {
  return <span className={`mila-badge ${variant === 'default' ? '' : `mila-badge-${variant}`} ${className}`.trim()} {...props} />;
}

type BannerProps = ComponentPropsWithoutRef<'div'> & { variant?: 'default' | 'ok' | 'warn' | 'err' };
export function Banner({ variant = 'default', className = '', ...props }: BannerProps) {
  return <div className={`mila-banner ${variant === 'default' ? '' : `mila-banner-${variant}`} ${className}`.trim()} {...props} />;
}
