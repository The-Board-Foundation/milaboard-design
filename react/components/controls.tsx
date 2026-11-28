import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { mergeRefs } from '../utils/composeRefs';

export type CheckboxProps = Omit<ComponentPropsWithoutRef<'input'>, 'type'> & {
  label?: ReactNode;
  indeterminate?: boolean;
  onCheckedChange?: (checked: boolean) => void;
};

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, indeterminate = false, onCheckedChange, onChange, className = '', ...props },
  ref,
) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  const input = (
    <input
      ref={mergeRefs(ref, inputRef)}
      type="checkbox"
      className={`mila-checkbox ${label ? '' : className}`.trim()}
      onChange={(event) => {
        onChange?.(event);
        onCheckedChange?.(event.currentTarget.checked);
      }}
      {...props}
    />
  );

  if (!label) return input;
  return (
    <label className={`mila-checkbox-label ${className}`.trim()}>
      {input}
      <span>{label}</span>
    </label>
  );
});

export type ToggleIndicatorProps = {
  checked: boolean;
  size?: 'sm' | 'md';
  variant?: 'accent' | 'success';
  className?: string;
};

export function ToggleIndicator({
  checked,
  size = 'md',
  variant = 'accent',
  className = '',
}: ToggleIndicatorProps) {
  return (
    <span
      aria-hidden="true"
      data-checked={checked ? 'true' : 'false'}
      data-variant={variant}
      className={`mila-switch-track mila-switch-${size} ${className}`.trim()}
    >
      <span className="mila-switch-knob" />
    </span>
  );
}

export type SwitchProps = Omit<ComponentPropsWithoutRef<'button'>, 'onChange' | 'role'> & {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  size?: 'sm' | 'md';
  variant?: 'accent' | 'success';
  label?: ReactNode;
  ariaLabel?: string;
  ariaLabelledBy?: string;
};

export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  {
    checked,
    defaultChecked = false,
    onCheckedChange,
    size = 'md',
    variant = 'accent',
    label,
    ariaLabel,
    ariaLabelledBy,
    disabled = false,
    className = '',
    onClick,
    id,
    ...props
  },
  ref,
) {
  const autoId = useId();
  const labelId = `${autoId}-label`;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const currentChecked = isControlled ? checked : internalChecked;

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || disabled) return;
    const next = !currentChecked;
    if (!isControlled) setInternalChecked(next);
    onCheckedChange?.(next);
  };

  const control = (
    <button
      ref={ref}
      id={id}
      type="button"
      role="switch"
      aria-checked={currentChecked}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy || (label ? labelId : undefined)}
      disabled={disabled}
      onClick={toggle}
      className={`mila-switch mila-switch-${size} ${label ? '' : className}`.trim()}
      {...props}
    >
      <ToggleIndicator checked={currentChecked} size={size} variant={variant} />
    </button>
  );

  if (!label) return control;

  return (
    <div className={`mila-switch-row ${className}`.trim()}>
      {control}
      <label id={labelId} htmlFor={id} className="mila-switch-label" onClick={id ? undefined : () => {
        if (disabled) return;
        const next = !currentChecked;
        if (!isControlled) setInternalChecked(next);
        onCheckedChange?.(next);
      }}>
        {label}
      </label>
    </div>
  );
});

interface TabsContextValue {
  activeValue: string;
  setActiveValue: (value: string) => void;
  orientation: 'horizontal' | 'vertical';
  baseId: string;
}

const TabsContext = createContext<TabsContextValue | null>(null);

export type TabsProps = ComponentPropsWithoutRef<'div'> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: 'horizontal' | 'vertical';
};

export function Tabs({
  value,
  defaultValue = '',
  onValueChange,
  orientation = 'horizontal',
  className = '',
  children,
  ...props
}: TabsProps) {
  const baseId = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = value !== undefined;
  const activeValue = isControlled ? value : internalValue;

  const setActiveValue = useCallback((next: string) => {
    if (!isControlled) setInternalValue(next);
    onValueChange?.(next);
  }, [isControlled, onValueChange]);

  return (
    <TabsContext.Provider value={{ activeValue, setActiveValue, orientation, baseId }}>
      <div data-orientation={orientation} className={className} {...props}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export type TabListProps = ComponentPropsWithoutRef<'div'>;

export function TabList({ className = '', onKeyDown, ...props }: TabListProps) {
  const context = useContext(TabsContext);
  const orientation = context?.orientation ?? 'horizontal';
  const listRef = useRef<HTMLDivElement | null>(null);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const tabs = Array.from(listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)') || []);
    if (!tabs.length) return;
    const active = document.activeElement instanceof HTMLButtonElement ? document.activeElement : null;
    const currentIndex = active ? tabs.indexOf(active) : -1;
    const nextKey = orientation === 'vertical' ? 'ArrowDown' : 'ArrowRight';
    const prevKey = orientation === 'vertical' ? 'ArrowUp' : 'ArrowLeft';

    let nextIndex: number | undefined;
    if (event.key === nextKey) nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % tabs.length;
    else if (event.key === prevKey) nextIndex = currentIndex < 0 ? tabs.length - 1 : (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabs.length - 1;

    if (nextIndex !== undefined) {
      event.preventDefault();
      tabs[nextIndex]?.focus();
      tabs[nextIndex]?.click();
    }
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-orientation={orientation}
      onKeyDown={handleKeyDown}
      className={`${orientation === 'vertical' ? 'mila-tabs-vertical' : 'mila-tabs'} ${className}`.trim()}
      {...props}
    />
  );
}

export type TabProps = ComponentPropsWithoutRef<'button'> & {
  value: string;
};

export function Tab({ value, className = '', onClick, ...props }: TabProps) {
  const context = useContext(TabsContext);
  const orientation = context?.orientation ?? 'horizontal';
  const selected = context ? context.activeValue === value : false;
  const tabId = context ? `${context.baseId}-tab-${value}` : undefined;
  const panelId = context ? `${context.baseId}-panel-${value}` : undefined;

  return (
    <button
      id={tabId}
      type="button"
      role="tab"
      aria-selected={selected}
      aria-controls={panelId}
      tabIndex={selected ? 0 : -1}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) context?.setActiveValue(value);
      }}
      className={`${orientation === 'vertical' ? 'mila-tab-vertical' : 'mila-tab'} ${className}`.trim()}
      {...props}
    />
  );
}

export type TabPanelProps = ComponentPropsWithoutRef<'div'> & {
  value: string;
  keepMounted?: boolean;
};

export function TabPanel({ value, keepMounted = false, className = '', children, ...props }: TabPanelProps) {
  const context = useContext(TabsContext);
  const selected = context ? context.activeValue === value : true;
  if (!selected && !keepMounted) return null;

  return (
    <div
      id={context ? `${context.baseId}-panel-${value}` : undefined}
      role="tabpanel"
      aria-labelledby={context ? `${context.baseId}-tab-${value}` : undefined}
      hidden={!selected}
      className={className}
      {...props}
    >
      {children}
    </div>
  );
}

export interface SegmentedOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export type SegmentedControlProps = {
  options: readonly SegmentedOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  ariaLabel?: string;
  fullWidth?: boolean;
  className?: string;
};

export function SegmentedControl({
  options,
  value,
  defaultValue,
  onValueChange,
  ariaLabel = 'Options',
  fullWidth = false,
  className = '',
}: SegmentedControlProps) {
  const [internalValue, setInternalValue] = useState(() => defaultValue ?? options[0]?.value ?? '');
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;
  const groupRef = useRef<HTMLDivElement | null>(null);

  const select = (next: string) => {
    if (!isControlled) setInternalValue(next);
    onValueChange?.(next);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const buttons = Array.from(groupRef.current?.querySelectorAll<HTMLButtonElement>('[role="radio"]:not(:disabled)') || []);
    if (!buttons.length) return;
    const active = document.activeElement instanceof HTMLButtonElement ? document.activeElement : null;
    const index = active ? buttons.indexOf(active) : -1;

    let nextIndex: number | undefined;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = index < 0 ? 0 : (index + 1) % buttons.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = index < 0 ? buttons.length - 1 : (index - 1 + buttons.length) % buttons.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = buttons.length - 1;

    if (nextIndex !== undefined) {
      event.preventDefault();
      buttons[nextIndex]?.focus();
      buttons[nextIndex]?.click();
    }
  };

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className={`mila-segmented ${fullWidth ? 'mila-segmented-full' : ''} ${className}`.trim()}
    >
      {options.map(option => {
        const active = option.value === currentValue;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            data-active={active ? 'true' : 'false'}
            tabIndex={active ? 0 : -1}
            disabled={option.disabled}
            onClick={() => select(option.value)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export type SliderProps = {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  centerDetent?: number;
  disabled?: boolean;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  formatValueText?: (value: number) => string;
  className?: string;
};

function clampStep(raw: number, min: number, max: number, step: number): number {
  const safeStep = step > 0 ? step : 1;
  const clamped = Math.max(min, Math.min(max, raw));
  const stepped = min + Math.round((clamped - min) / safeStep) * safeStep;
  return Math.max(min, Math.min(max, Number(stepped.toFixed(6))));
}

export function Slider({
  value,
  defaultValue = 50,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  centerDetent,
  disabled = false,
  ariaLabel = 'Slider',
  ariaLabelledBy,
  formatValueText,
  className = '',
}: SliderProps) {
  const [internalValue, setInternalValue] = useState(() => clampStep(defaultValue, min, max, step));
  const isControlled = value !== undefined;
  const currentValue = clampStep(isControlled ? value : internalValue, min, max, step);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLButtonElement | null>(null);

  const commit = useCallback((next: number) => {
    const clamped = clampStep(next, min, max, step);
    if (!isControlled) setInternalValue(clamped);
    onValueChange?.(clamped);
  }, [isControlled, max, min, onValueChange, step]);

  const valueFromClientX = useCallback((clientX: number) => {
    const track = trackRef.current;
    if (!track || max <= min) return min;
    const rect = track.getBoundingClientRect();
    if (rect.width <= 0) return min;
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    return min + ratio * (max - min);
  }, [max, min]);

  const startPointerDrag = (event: PointerEvent<HTMLElement>) => {
    if (disabled || event.button !== 0) return;
    event.preventDefault();
    commit(valueFromClientX(event.clientX));
    thumbRef.current?.focus({ preventScroll: true });

    const onMove = (moveEvent: globalThis.PointerEvent) => {
      commit(valueFromClientX(moveEvent.clientX));
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const pageStep = step * 10;
    let next: number | undefined;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = currentValue + step;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = currentValue - step;
    else if (event.key === 'PageUp') next = currentValue + pageStep;
    else if (event.key === 'PageDown') next = currentValue - pageStep;
    else if (event.key === 'Home') next = min;
    else if (event.key === 'End') next = max;

    if (next !== undefined) {
      event.preventDefault();
      commit(next);
    }
  };

  const ratio = max > min ? ((currentValue - min) / (max - min)) * 100 : 0;
  const detentRatio = centerDetent !== undefined && max > min
    ? ((Math.max(min, Math.min(max, centerDetent)) - min) / (max - min)) * 100
    : null;

  return (
    <div
      data-disabled={disabled ? 'true' : undefined}
      onPointerDown={startPointerDrag}
      className={`mila-slider ${className}`.trim()}
    >
      <div ref={trackRef} className="mila-slider-track">
        {detentRatio !== null && (
          <span aria-hidden="true" className="mila-slider-detent" style={{ left: `${detentRatio}%` }} />
        )}
        <button
          ref={thumbRef}
          type="button"
          role="slider"
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-orientation="horizontal"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={currentValue}
          aria-valuetext={formatValueText ? formatValueText(currentValue) : String(currentValue)}
          disabled={disabled}
          onKeyDown={handleKeyDown}
          className="mila-slider-thumb"
          style={{ left: `${ratio}%` }}
        />
      </div>
    </div>
  );
}

export type CopyButtonProps = {
  text: string;
  copied?: boolean;
  onCopy?: () => void;
  onCopyError?: (error: Error) => void;
  label?: string;
  copiedLabel?: string;
  size?: 'small' | 'default';
  disabled?: boolean;
  className?: string;
};

export function CopyButton({
  text,
  copied: controlledCopied,
  onCopy,
  onCopyError,
  label = 'Copy',
  copiedLabel = 'Copied',
  size = 'default',
  disabled = false,
  className = '',
}: CopyButtonProps) {
  const [internalCopied, setInternalCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const copied = controlledCopied !== undefined ? controlledCopied : internalCopied;

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  const handleCopy = async () => {
    if (disabled || !text) return;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard access is not available.');
      await navigator.clipboard.writeText(text);
      if (controlledCopied === undefined) {
        setInternalCopied(true);
        if (timerRef.current !== null) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setInternalCopied(false), 1800);
      }
      onCopy?.();
    } catch (caught) {
      onCopyError?.(caught instanceof Error ? caught : new Error('Could not copy text.'));
    }
  };

  return (
    <button
      type="button"
      disabled={disabled || !text}
      data-copied={copied ? 'true' : 'false'}
      onClick={handleCopy}
      className={`mila-btn mila-copy-btn ${size === 'small' ? 'mila-btn-sm' : ''} ${className}`.trim()}
    >
      {copied ? (
        <>
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 8.5l3.2 3.2L13 5" />
          </svg>
          <span>{copiedLabel}</span>
        </>
      ) : (
        <span>{label}</span>
      )}
    </button>
  );
}

export type CopyFieldProps = {
  value: string;
  placeholder?: string;
  ariaLabel?: string;
  disabled?: boolean;
  label?: string;
  copiedLabel?: string;
  onCopy?: () => void;
  onCopyError?: (error: Error) => void;
  className?: string;
};

export function CopyField({
  value,
  placeholder,
  ariaLabel = 'Link to copy',
  disabled = false,
  label = 'Copy link',
  copiedLabel = 'Copied',
  onCopy,
  onCopyError,
  className = '',
}: CopyFieldProps) {
  return (
    <div className={`mila-copy-field ${className}`.trim()}>
      <input
        readOnly
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        aria-label={ariaLabel}
        onFocus={event => event.currentTarget.select()}
        className="mila-input"
      />
      <CopyButton
        text={value}
        disabled={disabled}
        label={label}
        copiedLabel={copiedLabel}
        onCopy={onCopy}
        onCopyError={onCopyError}
      />
    </div>
  );
}

export interface ColorPreset {
  name: string;
  value: string;
}

export const DEFAULT_COLOR_PRESETS: readonly ColorPreset[] = [
  { name: 'Cream', value: '#f6f1d1' },
  { name: 'Rose', value: '#f8d7da' },
  { name: 'Sky', value: '#d7e7fb' },
  { name: 'Mint', value: '#d8f1df' },
  { name: 'Lavender', value: '#e7defa' },
  { name: 'Coral', value: '#f4511c' },
  { name: 'Amber', value: '#f3b73f' },
  { name: 'Cobalt', value: '#5882f8' },
  { name: 'Emerald', value: '#35bd74' },
];

export type ColorPickerProps = {
  value?: string | null;
  onChange?: (value: string | null) => void;
  presets?: readonly ColorPreset[];
  suggestedColors?: readonly string[];
  allowDefault?: boolean;
  allowTransparent?: boolean;
  allowCustom?: boolean;
  mode?: 'fill' | 'accent';
  ariaLabel?: string;
  className?: string;
};

export function ColorPicker({
  value = null,
  onChange,
  presets = DEFAULT_COLOR_PRESETS,
  suggestedColors = [],
  allowDefault = true,
  allowTransparent = false,
  allowCustom = true,
  mode = 'fill',
  ariaLabel = 'Color choices',
  className = '',
}: ColorPickerProps) {
  const isAccent = mode === 'accent';
  const normalizedValue = value?.toLowerCase() ?? null;
  const customInputValue = value && /^#[0-9a-f]{6}$/i.test(value) ? value : '#f4511c';

  return (
    <div className={`mila-color-picker ${className}`.trim()}>
      <div className="mila-color-grid" role="group" aria-label={ariaLabel}>
        {allowDefault && (
          <button
            type="button"
            className="mila-color-swatch"
            aria-label={isAccent ? 'No accent color' : 'Default color'}
            title={isAccent ? 'No accent color' : 'Default color'}
            aria-pressed={value == null}
            onClick={() => onChange?.(null)}
          >
            {isAccent && <span aria-hidden="true" className="mila-color-swatch-slash" />}
          </button>
        )}
        {presets.map(preset => {
          const selected = normalizedValue === preset.value.toLowerCase();
          return (
            <button
              key={preset.value}
              type="button"
              className="mila-color-swatch"
              aria-label={preset.name}
              title={preset.name}
              aria-pressed={selected}
              style={isAccent ? undefined : { backgroundColor: preset.value }}
              onClick={() => onChange?.(preset.value)}
            >
              {isAccent && <span aria-hidden="true" className="mila-color-swatch-strip" style={{ backgroundColor: preset.value }} />}
            </button>
          );
        })}
        {!isAccent && allowTransparent && (
          <button
            type="button"
            className="mila-color-swatch"
            aria-label="Transparent"
            title="Transparent"
            aria-pressed={normalizedValue === 'transparent'}
            onClick={() => onChange?.('transparent')}
          >
            <span aria-hidden="true" className="mila-color-swatch-slash" />
          </button>
        )}
      </div>

      {suggestedColors.length > 0 && (
        <>
          <div className="mila-color-divider" />
          <div className="mila-color-grid" role="group" aria-label="Suggested colors">
            {suggestedColors.slice(0, 5).map((color, index) => {
              const selected = normalizedValue === color.toLowerCase();
              return (
                <button
                  key={`${color}-${index}`}
                  type="button"
                  className="mila-color-swatch"
                  aria-label={`Suggested color ${color}`}
                  title={color}
                  aria-pressed={selected}
                  style={isAccent ? undefined : { backgroundColor: color }}
                  onClick={() => onChange?.(color)}
                >
                  {isAccent && <span aria-hidden="true" className="mila-color-swatch-strip" style={{ backgroundColor: color }} />}
                </button>
              );
            })}
          </div>
        </>
      )}

      {allowCustom && (
        <label className="mila-color-custom">
          <span aria-hidden="true" className="mila-color-wheel" />
          <span>Custom color...</span>
          <input
            type="color"
            aria-label="Choose custom color"
            value={customInputValue}
            onChange={event => onChange?.(event.currentTarget.value)}
          />
        </label>
      )}
    </div>
  );
}
