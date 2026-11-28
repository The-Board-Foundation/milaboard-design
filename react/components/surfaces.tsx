import {
  forwardRef,
  useCallback,
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type PointerEvent,
  type ReactNode,
  type SyntheticEvent,
} from 'react';
import { getContrastForeground } from '../utils/colorContrast';
import { Switch } from './controls';

export type CardProps = ComponentPropsWithoutRef<'div'> & {
  selected?: boolean;
  accentColor?: string;
  backgroundColor?: string;
  interactive?: boolean;
};

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { selected = false, accentColor, backgroundColor, interactive = false, className = '', style, children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      data-selected={selected ? 'true' : undefined}
      className={`mila-card ${interactive ? 'mila-card-interactive' : ''} ${className}`.trim()}
      style={{ ...(backgroundColor ? { backgroundColor } : undefined), ...style }}
      {...props}
    >
      {accentColor && <div className="mila-card-accent" style={{ backgroundColor: accentColor }} aria-hidden="true" />}
      {children}
    </div>
  );
});

export function CardHeader({ className = '', ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={`mila-card-header ${className}`.trim()} {...props} />;
}

export function CardBody({ className = '', ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={`mila-card-body ${className}`.trim()} {...props} />;
}

export function CardFooter({ className = '', ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={`mila-card-footer ${className}`.trim()} {...props} />;
}

export type ColorSwatchCardProps = {
  color: string;
  label?: string;
  caption?: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
};

export function ColorSwatchCard({
  color,
  label,
  caption,
  selected = false,
  onClick,
  className = '',
}: ColorSwatchCardProps) {
  const foreground = getContrastForeground(color);
  const displayValue = label || color.toUpperCase();
  const content = (
    <>
      <div className="mila-color-swatch-block" style={{ backgroundColor: color, color: foreground }}>
        <span className="mila-color-swatch-value">{displayValue}</span>
      </div>
      {caption !== undefined && <div className="mila-color-swatch-caption">{caption}</div>}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        data-selected={selected ? 'true' : undefined}
        className={`mila-color-swatch-card ${className}`.trim()}
        onClick={onClick}
      >
        {content}
      </button>
    );
  }

  return (
    <div data-selected={selected ? 'true' : undefined} className={`mila-color-swatch-card ${className}`.trim()}>
      {content}
    </div>
  );
}

export type SettingRowProps = {
  label: ReactNode;
  htmlFor?: string;
  description?: ReactNode;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
};

export function SettingRow({
  label,
  htmlFor,
  description,
  disabled = false,
  className = '',
  children,
}: SettingRowProps) {
  return (
    <div data-disabled={disabled ? 'true' : undefined} className={`mila-setting-row ${className}`.trim()}>
      <div>
        {htmlFor ? (
          <label htmlFor={htmlFor} className="mila-setting-label">{label}</label>
        ) : (
          <div className="mila-setting-label">{label}</div>
        )}
        {description && <div className="mila-setting-desc">{description}</div>}
      </div>
      <div className="mila-setting-control">{children}</div>
    </div>
  );
}

export type PreferenceRowProps = {
  title?: ReactNode;
  description: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  compact?: boolean;
  variant?: 'accent' | 'success';
  className?: string;
};

export function PreferenceRow({
  title,
  description,
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled = false,
  compact = false,
  variant = 'success',
  className = '',
}: PreferenceRowProps) {
  const titleId = useId();
  return (
    <div
      data-disabled={disabled ? 'true' : undefined}
      className={`mila-preference-row ${compact ? 'mila-preference-row-compact' : ''} ${className}`.trim()}
    >
      <div className="mila-preference-text">
        {title && <div id={titleId} className="mila-preference-title">{title}</div>}
        <div className="mila-preference-desc">{description}</div>
      </div>
      <Switch
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        variant={variant}
        ariaLabel={typeof title === 'string' ? title : typeof description === 'string' ? description : 'Preference'}
        ariaLabelledBy={title ? titleId : undefined}
      />
    </div>
  );
}

export type EmptyStateProps = {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  details?: string;
  detailsLabel?: string;
  actions?: ReactNode;
  className?: string;
};

export function EmptyState({
  icon,
  title,
  description,
  details,
  detailsLabel = 'Details',
  actions,
  className = '',
}: EmptyStateProps) {
  return (
    <section className={`mila-empty-state ${className}`.trim()}>
      {icon && <div className="mila-empty-state-icon" aria-hidden="true">{icon}</div>}
      <h2 className="mila-empty-state-title">{title}</h2>
      {description && <p className="mila-empty-state-desc">{description}</p>}
      {details && (
        <details className="mila-empty-state-details">
          <summary>{detailsLabel}</summary>
          <pre>{details}</pre>
        </details>
      )}
      {actions && <div className="mila-empty-state-actions">{actions}</div>}
    </section>
  );
}

export type TopBarProps = ComponentPropsWithoutRef<'header'> & {
  left?: ReactNode;
  right?: ReactNode;
  showBottomBorder?: boolean;
  ariaLabel?: string;
};

export function TopBar({
  left,
  right,
  showBottomBorder = true,
  ariaLabel = 'Workspace bar',
  className = '',
  children,
  ...props
}: TopBarProps) {
  return (
    <header
      aria-label={ariaLabel}
      className={`mila-topbar ${showBottomBorder ? 'mila-topbar-bordered' : ''} ${className}`.trim()}
      {...props}
    >
      {children ?? (
        <>
          <div className="mila-topbar-left">{left}</div>
          <div className="mila-topbar-right">{right}</div>
        </>
      )}
    </header>
  );
}

export type TopBarButtonProps = ComponentPropsWithoutRef<'button'> & {
  badgeCount?: number;
  active?: boolean;
  ariaLabel?: string;
};

export const TopBarButton = forwardRef<HTMLButtonElement, TopBarButtonProps>(function TopBarButton(
  { badgeCount = 0, active, ariaLabel, className = '', type = 'button', children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={ariaLabel}
      aria-expanded={active}
      className={`mila-topbar-btn ${className}`.trim()}
      {...props}
    >
      {children}
      {badgeCount > 0 && (
        <span className="mila-topbar-badge" aria-hidden="true">
          {badgeCount > 99 ? '99+' : badgeCount}
        </span>
      )}
    </button>
  );
});

export type CanvasScrollbarsProps = {
  transform: { x: number; y: number; scale: number };
  documentSize: { width: number; height: number } | null;
  documentOrigin?: { x: number; y: number };
  viewportSize: { width: number; height: number };
  interfaceScale?: number;
  onPanBy: (dx: number, dy: number) => void;
};

const MIN_THUMB_PX = 32;

function getAxisRange(offset: number, origin: number, content: number, viewport: number) {
  const low = Math.min(origin, offset);
  const high = Math.max(content, offset + viewport);
  return { low, span: Math.max(1, high - low) };
}

export function CanvasScrollbars({
  transform,
  documentSize,
  documentOrigin = { x: 0, y: 0 },
  viewportSize,
  interfaceScale = 1,
  onPanBy,
}: CanvasScrollbarsProps) {
  const dragRef = useRef<{ axis: 'x' | 'y'; lastPointer: number; ratio: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  const valid = Boolean(documentSize && viewportSize.width > 0 && viewportSize.height > 0);
  const zoom = interfaceScale > 0 ? transform.scale / interfaceScale : transform.scale;

  const metrics = (axis: 'x' | 'y') => {
    const viewport = axis === 'x' ? viewportSize.width : viewportSize.height;
    const content = (axis === 'x' ? documentSize?.width ?? 0 : documentSize?.height ?? 0) * zoom;
    const offset = axis === 'x' ? -transform.x : -transform.y;
    const { low, span } = getAxisRange(offset, (axis === 'x' ? documentOrigin.x : documentOrigin.y) * zoom, content, viewport);
    const thumb = Math.min(viewport, Math.max(MIN_THUMB_PX, (viewport * viewport) / span));
    const travel = Math.max(0, viewport - thumb);
    const position = travel * ((offset - low) / Math.max(1, span - viewport));
    return {
      viewport,
      span,
      thumb,
      position: Math.min(travel, Math.max(0, position)),
      needed: span - viewport > 1,
    };
  };

  const x = metrics('x');
  const y = metrics('y');

  const onThumbPointerDown = useCallback((axis: 'x' | 'y', event: PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const m = axis === 'x' ? x : y;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    dragRef.current = {
      axis,
      lastPointer: axis === 'x' ? event.clientX : event.clientY,
      ratio: (m.span - m.viewport) / Math.max(1, m.viewport - m.thumb),
    };
  }, [x, y]);

  const onThumbPointerMove = useCallback((event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const pointer = drag.axis === 'x' ? event.clientX : event.clientY;
    const delta = (pointer - drag.lastPointer) * drag.ratio;
    drag.lastPointer = pointer;
    onPanBy(drag.axis === 'x' ? delta : 0, drag.axis === 'y' ? delta : 0);
  }, [onPanBy]);

  const onThumbPointerUp = useCallback((event: PointerEvent<HTMLDivElement>) => {
    dragRef.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }, []);

  if (!valid) return null;

  const stopEvents = (event: SyntheticEvent) => event.stopPropagation();

  return (
    <>
      {x.needed && (
        <div
          className="mila-canvas-scrollbar mila-canvas-scrollbar-x"
          onPointerDown={stopEvents}
          onDoubleClick={stopEvents}
          onContextMenu={stopEvents}
        >
          <div
            className="mila-canvas-scrollbar-thumb"
            style={{ width: x.thumb, transform: `translateX(${x.position}px)`, cursor: dragging ? 'grabbing' : 'grab' }}
            onPointerDown={event => onThumbPointerDown('x', event)}
            onPointerMove={onThumbPointerMove}
            onPointerUp={onThumbPointerUp}
            onPointerCancel={onThumbPointerUp}
          />
        </div>
      )}
      {y.needed && (
        <div
          className="mila-canvas-scrollbar mila-canvas-scrollbar-y"
          onPointerDown={stopEvents}
          onDoubleClick={stopEvents}
          onContextMenu={stopEvents}
        >
          <div
            className="mila-canvas-scrollbar-thumb"
            style={{ height: y.thumb, transform: `translateY(${y.position}px)`, cursor: dragging ? 'grabbing' : 'grab' }}
            onPointerDown={event => onThumbPointerDown('y', event)}
            onPointerMove={onThumbPointerMove}
            onPointerUp={onThumbPointerUp}
            onPointerCancel={onThumbPointerUp}
          />
        </div>
      )}
    </>
  );
}
