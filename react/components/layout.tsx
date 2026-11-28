import { Fragment, forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';

export type PanelProps = ComponentPropsWithoutRef<'div'> & {
  elevated?: boolean;
};

export const Panel = forwardRef<HTMLDivElement, PanelProps>(function Panel(
  { elevated = false, className = '', ...props },
  ref,
) {
  return <div ref={ref} className={`mila-panel ${elevated ? 'mila-panel-elevated' : ''} ${className}`.trim()} {...props} />;
});

export function PanelHeader({ className = '', ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={`mila-header ${className}`.trim()} {...props} />;
}

export function PanelSection({ className = '', ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={`mila-section ${className}`.trim()} {...props} />;
}

export function PanelFooter({ className = '', ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={`mila-footer ${className}`.trim()} {...props} />;
}

export type BoardTileSize = 'sm' | 'md' | 'lg';

export type BoardTileProps = ComponentPropsWithoutRef<'span'> & {
  color?: string;
  size?: BoardTileSize;
};

export function BoardTile({ color, size = 'md', className = '', style, ...props }: BoardTileProps) {
  const sizeClass = size === 'sm' ? 'mila-board-tile-sm' : size === 'lg' ? 'mila-board-tile-lg' : '';
  return (
    <span
      className={`mila-board-tile ${sizeClass} ${className}`.trim()}
      style={{ backgroundColor: color || 'var(--mila-accent)', ...style }}
      {...props}
    />
  );
}

export type RowProps = ComponentPropsWithoutRef<'button'> & {
  selected?: boolean;
  leading?: ReactNode;
  trailing?: ReactNode;
};

export const Row = forwardRef<HTMLButtonElement, RowProps>(function Row(
  { selected = false, leading, trailing, className = '', type = 'button', children, ...props },
  ref,
) {
  const structured = leading !== undefined || trailing !== undefined;
  return (
    <button
      ref={ref}
      type={type}
      data-selected={selected ? 'true' : undefined}
      className={`mila-row ${className}`.trim()}
      {...props}
    >
      {structured ? (
        <>
          {leading !== undefined && <span className="mila-row-leading">{leading}</span>}
          <span className="mila-row-content">{children}</span>
          {trailing !== undefined && <span className="mila-row-trailing">{trailing}</span>}
        </>
      ) : children}
    </button>
  );
});

export interface BreadcrumbItem {
  id: string;
  label: string;
  color?: string;
  icon?: ReactNode;
}

export type BreadcrumbProps = {
  items: readonly BreadcrumbItem[];
  onSelect?: (item: BreadcrumbItem, index: number) => void;
  ariaLabel?: string;
  className?: string;
};

export function Breadcrumb({ items, onSelect, ariaLabel = 'Breadcrumb', className = '' }: BreadcrumbProps) {
  return (
    <nav aria-label={ariaLabel} className={`mila-breadcrumbs ${className}`.trim()}>
      {items.map((item, index) => {
        const isCurrent = index === items.length - 1;
        return (
          <Fragment key={item.id}>
            {index > 0 && <span className="mila-breadcrumb-sep" aria-hidden="true">/</span>}
            <button
              type="button"
              className="mila-breadcrumb-item"
              aria-current={isCurrent ? 'page' : undefined}
              onClick={() => onSelect?.(item, index)}
            >
              {(item.color || item.icon) && (
                <BoardTile size="sm" color={item.color}>
                  {item.icon}
                </BoardTile>
              )}
              <span>{item.label}</span>
            </button>
          </Fragment>
        );
      })}
    </nav>
  );
}

export type CollapsibleProps = ComponentPropsWithoutRef<'div'> & {
  open: boolean;
};

export function Collapsible({ open, className = '', children, ...props }: CollapsibleProps) {
  return (
    <div
      aria-hidden={!open}
      data-open={open ? 'true' : 'false'}
      className={`mila-collapsible ${className}`.trim()}
      {...props}
    >
      <div className="mila-collapsible-inner">{children}</div>
    </div>
  );
}

export type ToolbarProps = ComponentPropsWithoutRef<'div'> & {
  ariaLabel?: string;
};

export function Toolbar({ ariaLabel = 'Toolbar', className = '', ...props }: ToolbarProps) {
  return <div role="toolbar" aria-label={ariaLabel} className={`mila-toolbar ${className}`.trim()} {...props} />;
}

export type ToolbarButtonProps = ComponentPropsWithoutRef<'button'> & {
  pressed?: boolean;
};

export const ToolbarButton = forwardRef<HTMLButtonElement, ToolbarButtonProps>(function ToolbarButton(
  { pressed, className = '', type = 'button', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={pressed}
      className={`mila-toolbar-btn ${className}`.trim()}
      {...props}
    />
  );
});

export function ToolbarDivider({ className = '', ...props }: ComponentPropsWithoutRef<'span'>) {
  return <span aria-hidden="true" className={`mila-toolbar-divider ${className}`.trim()} {...props} />;
}

export type ToolbarActionProps = Omit<ComponentPropsWithoutRef<'button'>, 'children'> & {
  label: string;
  icon: ReactNode;
  pressed?: boolean;
};

export const ToolbarAction = forwardRef<HTMLButtonElement, ToolbarActionProps>(function ToolbarAction(
  { label, icon, pressed, className = '', type = 'button', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      aria-pressed={pressed}
      className={`mila-toolbar-action ${className}`.trim()}
      {...props}
    >
      <span className="mila-toolbar-action-icon" aria-hidden="true">{icon}</span>
      <span className="mila-toolbar-action-label">{label}</span>
    </button>
  );
});
