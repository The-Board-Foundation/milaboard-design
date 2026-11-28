import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { mergeRefs } from '../utils/composeRefs';
import { focusFirstMenuControl, handleContextMenuKeyDown } from '../utils/menuKeyboard';
import { usePopupPosition } from '../utils/usePopupPosition';
import { ShortcutHint } from './primitives';

const MenuCloseContext = createContext<(() => void) | null>(null);

export type MenuSurfaceProps = ComponentPropsWithoutRef<'div'> & {
  ariaLabel?: string;
  ariaLabelledBy?: string;
  onClose?: () => void;
  onEscape?: () => void;
  onTab?: () => void;
};

export const MenuSurface = forwardRef<HTMLDivElement, MenuSurfaceProps>(function MenuSurface(
  {
    ariaLabel,
    ariaLabelledBy,
    onClose,
    onEscape,
    onTab,
    onKeyDown,
    className = '',
    role = 'menu',
    tabIndex = -1,
    children,
    ...props
  },
  ref,
) {
  const internalRef = useRef<HTMLDivElement | null>(null);

  return (
    <div
      ref={mergeRefs(ref, internalRef)}
      role={role}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={`mila-menu ${className}`.trim()}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!event.defaultPrevented) {
          handleContextMenuKeyDown(event, internalRef.current, { onClose, onEscape, onTab });
        }
      }}
      {...props}
    >
      {children}
    </div>
  );
});

export type MenuItemProps = ComponentPropsWithoutRef<'button'> & {
  icon?: ReactNode;
  shortcut?: readonly string[] | ReactNode;
  danger?: boolean;
  keepOpen?: boolean;
};

export const MenuItem = forwardRef<HTMLButtonElement, MenuItemProps>(function MenuItem(
  { icon, shortcut, danger = false, keepOpen = false, className = '', onClick, children, ...props },
  ref,
) {
  const closeMenu = useContext(MenuCloseContext);

  return (
    <button
      ref={ref}
      type="button"
      role="menuitem"
      tabIndex={-1}
      className={`mila-menu-item ${danger ? 'mila-menu-item-danger' : ''} ${className}`.trim()}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && !keepOpen) closeMenu?.();
      }}
      {...props}
    >
      {icon !== undefined && <span aria-hidden="true" style={{ display: 'inline-flex', alignItems: 'center' }}>{icon}</span>}
      <span>{children}</span>
      {shortcut !== undefined && (
        <span className="mila-menu-item-shortcut">
          {Array.isArray(shortcut) ? <ShortcutHint keys={shortcut} variant="subtle" /> : shortcut}
        </span>
      )}
    </button>
  );
});

export type MenuCheckboxItemProps = Omit<ComponentPropsWithoutRef<'button'>, 'role'> & {
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
  keepOpen?: boolean;
};

export const MenuCheckboxItem = forwardRef<HTMLButtonElement, MenuCheckboxItemProps>(function MenuCheckboxItem(
  { checked, onCheckedChange, keepOpen = true, className = '', onClick, children, ...props },
  ref,
) {
  const closeMenu = useContext(MenuCloseContext);

  return (
    <button
      ref={ref}
      type="button"
      role="menuitemcheckbox"
      aria-checked={checked}
      tabIndex={-1}
      className={`mila-menu-item ${className}`.trim()}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          onCheckedChange?.(!checked);
          if (!keepOpen) closeMenu?.();
        }
      }}
      {...props}
    >
      <span>{children}</span>
      {checked && (
        <span className="mila-menu-item-check" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8.5l3.2 3.2L13 5" />
          </svg>
        </span>
      )}
    </button>
  );
});

export function MenuSeparator({ className = '', ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div role="separator" className={`mila-menu-separator ${className}`.trim()} {...props} />;
}

export function MenuFooter({ className = '', ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={`mila-menu-footer ${className}`.trim()} {...props} />;
}

export type MenuSubmenuProps = {
  label: ReactNode;
  id?: string;
  portal?: boolean;
  className?: string;
  children: ReactNode;
};

export function MenuSubmenu({
  label,
  id,
  portal = true,
  className = '',
  children,
}: MenuSubmenuProps) {
  const generatedId = useId();
  const menuId = id || generatedId;
  const outerClose = useContext(MenuCloseContext);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const popupRef = useRef<HTMLDivElement | null>(null);
  const closeTimer = useRef<number | null>(null);
  const focusOnOpen = useRef(false);
  const [open, setOpen] = useState(false);

  usePopupPosition({ open, popupRef, anchorRef: triggerRef, placement: 'right-start', gap: 6, topOffset: -6 });

  const cancelClose = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const close = (restoreFocus = false) => {
    cancelClose();
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus({ preventScroll: true });
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpen(false), 180);
  };

  const openMenu = (focus = false) => {
    cancelClose();
    focusOnOpen.current = focus;
    setOpen(true);
    if (open && focus) focusFirstMenuControl(popupRef.current);
  };

  const handleBlur = (event: React.FocusEvent<HTMLElement>) => {
    const related = event.relatedTarget as Node | null;
    if (triggerRef.current?.contains(related) || popupRef.current?.contains(related)) return;
    close();
  };

  useEffect(() => () => cancelClose(), []);

  useLayoutEffect(() => {
    if (open && focusOnOpen.current) {
      focusFirstMenuControl(popupRef.current);
      focusOnOpen.current = false;
    }
  }, [open]);

  const closeAll = () => {
    close(false);
    outerClose?.();
  };

  const submenuNode = open ? (
    <MenuCloseContext.Provider value={closeAll}>
      <MenuSurface
        ref={popupRef}
        id={menuId}
        ariaLabelledBy={`${menuId}-trigger`}
        style={{ position: 'fixed', zIndex: 'var(--mila-z-menu)', width: 220 }}
        onPointerEnter={cancelClose}
        onPointerLeave={scheduleClose}
        onPointerDown={event => event.stopPropagation()}
        onClick={event => event.stopPropagation()}
        onBlur={handleBlur}
        onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
          if (event.key === 'ArrowLeft') {
            event.preventDefault();
            event.stopPropagation();
            close(true);
            return;
          }
          handleContextMenuKeyDown(event, popupRef.current, { onClose: () => close(true), onTab: () => close(true) });
        }}
      >
        {children}
      </MenuSurface>
    </MenuCloseContext.Provider>
  ) : null;

  return (
    <div className={className}>
      <button
        ref={triggerRef}
        id={`${menuId}-trigger`}
        type="button"
        role="menuitem"
        tabIndex={-1}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        className="mila-menu-item"
        onPointerEnter={() => openMenu(false)}
        onPointerLeave={scheduleClose}
        onBlur={handleBlur}
        onClick={(event) => {
          event.stopPropagation();
          openMenu(event.detail === 0);
        }}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowRight') return;
          event.preventDefault();
          event.stopPropagation();
          openMenu(true);
        }}
      >
        <span>{label}</span>
        <span className="mila-menu-item-chevron" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 3.5l4.5 4.5L6 12.5" />
          </svg>
        </span>
      </button>
      {submenuNode && (portal && typeof document !== 'undefined' ? createPortal(submenuNode, document.body) : submenuNode)}
    </div>
  );
}

export type ContextMenuProps = {
  menu: ReactNode;
  ariaLabel?: string;
  portal?: boolean;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

export function ContextMenu({
  menu,
  ariaLabel = 'Context menu',
  portal = true,
  disabled = false,
  className = '',
  style,
  children,
}: ContextMenuProps) {
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  usePopupPosition({
    open: coords !== null,
    popupRef: menuRef,
    x: coords?.x ?? 8,
    y: coords?.y ?? 8,
    placement: 'bottom-start',
    gap: 0,
  });

  useLayoutEffect(() => {
    if (coords) focusFirstMenuControl(menuRef.current);
  }, [coords]);

  const close = () => setCoords(null);

  useEffect(() => {
    if (!coords) return undefined;
    const onPointerDown = (event: globalThis.PointerEvent) => {
      if (menuRef.current?.contains(event.target as Node)) return;
      close();
    };
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
      }
    };
    window.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [coords]);

  const handleContextMenu = (event: MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    event.preventDefault();
    setCoords({ x: event.clientX, y: event.clientY });
  };

  const floatingMenu = coords ? (
    <MenuCloseContext.Provider value={close}>
      <MenuSurface
        ref={menuRef}
        ariaLabel={ariaLabel}
        onClose={close}
        style={{ position: 'fixed', zIndex: 'var(--mila-z-menu)' }}
        onPointerDown={event => event.stopPropagation()}
      >
        {menu}
      </MenuSurface>
    </MenuCloseContext.Provider>
  ) : null;

  return (
    <div className={className} style={style} onContextMenu={handleContextMenu}>
      {children}
      {floatingMenu && (portal && typeof document !== 'undefined' ? createPortal(floatingMenu, document.body) : floatingMenu)}
    </div>
  );
}
