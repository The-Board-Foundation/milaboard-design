import {
  forwardRef,
  useCallback,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react';
import { mergeRefs } from '../utils/composeRefs';
import { getContrastForeground } from '../utils/colorContrast';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'link' | 'danger';
export type ButtonSize = 'small' | 'default';

export type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'secondary', size = 'default', fullWidth = false, className = '', type = 'button', ...props },
  ref,
) {
  const classes = variant === 'link'
    ? ['mila-btn-link', fullWidth ? 'mila-btn-full' : '', className]
    : ['mila-btn', `mila-btn-${variant}`, size === 'small' ? 'mila-btn-sm' : '', fullWidth ? 'mila-btn-full' : '', className];

  return <button ref={ref} type={type} className={classes.filter(Boolean).join(' ')} {...props} />;
});

export type InputProps = ComponentPropsWithoutRef<'input'>;

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className = '', ...props },
  ref,
) {
  return <input ref={ref} className={`mila-input ${className}`.trim()} {...props} />;
});

export type PasswordInputProps = Omit<ComponentPropsWithoutRef<'input'>, 'type'> & {
  showLabel?: string;
  hideLabel?: string;
  defaultVisible?: boolean;
};

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput(
  {
    showLabel = 'Show password',
    hideLabel = 'Hide password',
    defaultVisible = false,
    className = '',
    disabled,
    ...props
  },
  ref,
) {
  const [visible, setVisible] = useState(defaultVisible);

  return (
    <div className="mila-password-wrap">
      <input
        ref={ref}
        type={visible ? 'text' : 'password'}
        disabled={disabled}
        className={`mila-input mila-password-input ${className}`.trim()}
        {...props}
      />
      <button
        type="button"
        className="mila-password-toggle"
        aria-label={visible ? hideLabel : showLabel}
        aria-pressed={visible}
        disabled={disabled}
        onClick={() => setVisible(current => !current)}
      >
        {visible ? (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
            <path d="M1 1l22 22" />
            <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
          </svg>
        ) : (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        )}
      </button>
    </div>
  );
});

export type TextareaProps = ComponentPropsWithoutRef<'textarea'> & {
  autoResize?: boolean;
  onContentHeightChange?: (height: number) => void;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { autoResize = false, onContentHeightChange, className = '', onChange, value, rows, style, ...props },
  ref,
) {
  const innerRef = useRef<HTMLTextAreaElement | null>(null);

  const resize = useCallback(() => {
    const element = innerRef.current;
    if (!element || !autoResize) return;
    element.style.height = 'auto';
    element.style.height = `${element.scrollHeight}px`;
  }, [autoResize]);

  useLayoutEffect(() => {
    resize();
  }, [resize, value]);

  return (
    <textarea
      ref={mergeRefs(ref, innerRef)}
      rows={rows ?? (autoResize ? 1 : undefined)}
      value={value}
      style={autoResize ? { resize: 'none', overflow: 'hidden', ...style } : style}
      className={`mila-textarea ${className}`.trim()}
      onChange={(event) => {
        onChange?.(event);
        if (!autoResize) return;
        event.currentTarget.style.height = 'auto';
        const nextHeight = event.currentTarget.scrollHeight;
        event.currentTarget.style.height = `${nextHeight}px`;
        onContentHeightChange?.(nextHeight);
      }}
      {...props}
    />
  );
});

export const AutoResizingTextarea = forwardRef<HTMLTextAreaElement, Omit<TextareaProps, 'autoResize'>>(
  function AutoResizingTextarea(props, ref) {
    return <Textarea ref={ref} autoResize {...props} />;
  },
);

export type SelectProps = ComponentPropsWithoutRef<'select'>;

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className = '', ...props },
  ref,
) {
  return <select ref={ref} className={`mila-select ${className}`.trim()} {...props} />;
});

export type FieldProps = {
  label: ReactNode;
  htmlFor?: string;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  className?: string;
  children: ReactNode;
};

export function Field({
  label,
  htmlFor,
  hint,
  error,
  required = false,
  className = '',
  children,
}: FieldProps) {
  const autoId = useId();
  const labelRow = (
    <span className="mila-field-label-row">
      <span>{label}</span>
      {required && <span className="mila-field-required" aria-hidden="true">*</span>}
    </span>
  );

  if (htmlFor) {
    return (
      <div className={`mila-field ${className}`.trim()}>
        <label htmlFor={htmlFor} className="mila-field-label-row">
          <span>{label}</span>
          {required && <span className="mila-field-required" aria-hidden="true">*</span>}
        </label>
        {children}
        {hint && <p id={`${autoId}-hint`} className="mila-hint">{hint}</p>}
        {error && <p id={`${autoId}-error`} role="alert" className="mila-field-error">{error}</p>}
      </div>
    );
  }

  return (
    <label className={`mila-field ${className}`.trim()}>
      {labelRow}
      {children}
      {hint && <span className="mila-hint">{hint}</span>}
      {error && <span role="alert" className="mila-field-error">{error}</span>}
    </label>
  );
}

export type BadgeVariant = 'default' | 'accent' | 'ok' | 'warn' | 'err';

export type BadgeProps = ComponentPropsWithoutRef<'span'> & {
  variant?: BadgeVariant;
};

export function Badge({ variant = 'default', className = '', ...props }: BadgeProps) {
  return <span className={`mila-badge ${variant === 'default' ? '' : `mila-badge-${variant}`} ${className}`.trim()} {...props} />;
}

export type BannerVariant = 'default' | 'ok' | 'warn' | 'err' | 'bar';

export type BannerProps = ComponentPropsWithoutRef<'div'> & {
  variant?: BannerVariant;
  actions?: ReactNode;
};

export function Banner({ variant = 'default', actions, className = '', children, ...props }: BannerProps) {
  return (
    <div
      className={`mila-banner ${variant === 'default' ? '' : `mila-banner-${variant}`} ${className}`.trim()}
      {...props}
    >
      {actions ? (
        <>
          <span>{children}</span>
          <div className="mila-banner-actions">{actions}</div>
        </>
      ) : children}
    </div>
  );
}

export type DividerProps = ComponentPropsWithoutRef<'div'> & {
  label?: ReactNode;
  orientation?: 'horizontal' | 'vertical';
};

export function Divider({ label, orientation = 'horizontal', className = '', ...props }: DividerProps) {
  if (orientation === 'vertical') {
    return <div role="separator" aria-orientation="vertical" className={`mila-divider-vertical ${className}`.trim()} {...props} />;
  }
  if (label !== undefined && label !== null && label !== '') {
    return <div role="separator" className={`mila-divider-label ${className}`.trim()} {...props}>{label}</div>;
  }
  return <div role="separator" className={`mila-divider ${className}`.trim()} {...props} />;
}

export type SpinnerSize = 'sm' | 'md' | 'lg';

export type SpinnerProps = ComponentPropsWithoutRef<'span'> & {
  size?: SpinnerSize;
  label?: string;
};

export function Spinner({ size = 'md', label, className = '', ...props }: SpinnerProps) {
  return (
    <span
      role={label ? 'status' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`mila-spinner mila-spinner-${size} ${className}`.trim()}
      {...props}
    >
      <svg className="mila-spinner-svg" viewBox="0 0 24 24" aria-hidden="true">
        <circle className="mila-spinner-track" cx="12" cy="12" r="9.5" />
        <circle className="mila-spinner-arc" cx="12" cy="12" r="9.5" />
      </svg>
    </span>
  );
}

export type KbdProps = ComponentPropsWithoutRef<'kbd'> & {
  variant?: 'default' | 'subtle';
};

export function Kbd({ variant = 'default', className = '', ...props }: KbdProps) {
  return (
    <kbd className={`mila-kbd ${variant === 'subtle' ? 'mila-kbd-subtle' : ''} ${className}`.trim()} {...props} />
  );
}

export type ShortcutHintProps = ComponentPropsWithoutRef<'span'> & {
  keys: readonly string[];
  variant?: 'default' | 'subtle';
};

export function ShortcutHint({ keys, variant = 'default', className = '', ...props }: ShortcutHintProps) {
  return (
    <span className={`mila-shortcut-hint ${className}`.trim()} aria-hidden="true" {...props}>
      {keys.map((key, index) => (
        key === 'or'
          ? <span key={`or-${index}`} className="mila-shortcut-or">or</span>
          : <Kbd key={`${key}-${index}`} variant={variant}>{key}</Kbd>
      ))}
    </span>
  );
}

export type ChipProps = {
  children: ReactNode;
  color?: string;
  textColor?: string;
  highlighted?: boolean;
  onClick?: () => void;
  onRemove?: () => void;
  removeLabel?: string;
  className?: string;
};

export function Chip({
  children,
  color,
  textColor,
  highlighted = false,
  onClick,
  onRemove,
  removeLabel = 'Remove',
  className = '',
}: ChipProps) {
  const resolvedTextColor = textColor || (color ? getContrastForeground(color) : undefined);
  const style = color ? { backgroundColor: color, color: resolvedTextColor } : undefined;
  const classes = `mila-chip ${highlighted ? 'mila-chip-highlighted' : ''} ${className}`.trim();

  if (onClick && !onRemove) {
    return (
      <button type="button" className={classes} style={style} onClick={onClick}>
        {children}
      </button>
    );
  }

  return (
    <span className={classes} style={style}>
      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          style={{ border: 0, background: 'transparent', color: 'inherit', font: 'inherit', padding: 0, cursor: 'pointer' }}
        >
          {children}
        </button>
      ) : (
        <span>{children}</span>
      )}
      {onRemove && (
        <button type="button" className="mila-chip-remove" aria-label={removeLabel} onClick={onRemove}>
          <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M2 2l8 8M10 2l-8 8" />
          </svg>
        </button>
      )}
    </span>
  );
}
