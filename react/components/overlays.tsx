import {
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactElement,
  type ReactNode,
  type RefObject,
} from 'react';
import { createPortal } from 'react-dom';
import { usePopupPosition, type PopupPlacement } from '../utils/usePopupPosition';
import { CopyButton } from './controls';

const FOCUSABLE_SELECTOR = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';
const MODAL_EXIT_MS = 220;

export type ModalSize = 'sm' | 'md' | 'lg';
export type ModalLayer = 'modal' | 'popover' | 'menu';

const LAYER_Z_INDEX: Record<ModalLayer, string> = {
  modal: 'var(--mila-z-modal)',
  popover: 'var(--mila-z-popover)',
  menu: 'var(--mila-z-menu)',
};

export type ModalProps = {
  open: boolean;
  onClose: () => void;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  closeDisabled?: boolean;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  portal?: boolean;
  layer?: ModalLayer;
  dimBackdrop?: boolean;
  trapFocus?: boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
  size?: ModalSize;
  className?: string;
  style?: CSSProperties;
  children: ReactNode | ((requestClose: () => void) => ReactNode);
};

export function Modal({
  open,
  onClose,
  ariaLabel,
  ariaLabelledBy,
  closeDisabled = false,
  closeOnBackdrop = true,
  closeOnEscape = true,
  portal = true,
  layer = 'modal',
  dimBackdrop = true,
  trapFocus = true,
  initialFocusRef,
  size = 'md',
  className = '',
  style,
  children,
}: ModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const priorFocusRef = useRef<HTMLElement | null>(null);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (!open) setClosing(false);
  }, [open]);

  useEffect(() => {
    if (!open || !closing) return undefined;
    const timer = window.setTimeout(() => {
      setClosing(false);
      onClose();
    }, MODAL_EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [closing, onClose, open]);

  const requestClose = useCallback(() => {
    if (closing || closeDisabled) return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      onClose();
      return;
    }
    setClosing(true);
  }, [closing, closeDisabled, onClose]);

  useEffect(() => {
    if (!open || !trapFocus) return undefined;
    priorFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const frame = initialFocusRef
      ? requestAnimationFrame(() => initialFocusRef.current?.focus({ preventScroll: true }))
      : requestAnimationFrame(() => {
        const first = dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
        (first ?? dialogRef.current)?.focus({ preventScroll: true });
      });

    return () => {
      cancelAnimationFrame(frame);
      const prior = priorFocusRef.current;
      requestAnimationFrame(() => {
        if (prior?.isConnected) prior.focus({ preventScroll: true });
      });
    };
  }, [initialFocusRef, open, trapFocus]);

  if (!open) return null;

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    event.stopPropagation();
    if (event.key === 'Escape' && closeOnEscape && !event.defaultPrevented) {
      event.preventDefault();
      requestClose();
      return;
    }
    if (!trapFocus || event.key !== 'Tab') return;
    const controls = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR) || [])
      .filter(element => element.getClientRects().length > 0);
    if (!controls.length) return;
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && (document.activeElement === first || !dialogRef.current?.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !dialogRef.current?.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  };

  const modalNode = (
    <div
      data-closing={closing ? 'true' : undefined}
      className={`mila-modal-backdrop ${dimBackdrop ? 'mila-modal-backdrop-dim' : ''}`}
      style={{ zIndex: LAYER_Z_INDEX[layer] }}
      onPointerDown={(event) => {
        event.stopPropagation();
        if (event.target === event.currentTarget && closeOnBackdrop) requestClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        tabIndex={-1}
        data-closing={closing ? 'true' : undefined}
        className={`mila-modal mila-modal-${size} ${className}`.trim()}
        style={style}
        onPointerDown={event => event.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {typeof children === 'function' ? children(requestClose) : children}
      </div>
    </div>
  );

  return portal && typeof document !== 'undefined' ? createPortal(modalNode, document.body) : modalNode;
}

export type ModalHeaderProps = ComponentPropsWithoutRef<'div'> & {
  title?: ReactNode;
  titleId?: string;
  onClose?: () => void;
  closeLabel?: string;
};

export function ModalHeader({
  title,
  titleId,
  onClose,
  closeLabel = 'Close dialog',
  className = '',
  children,
  ...props
}: ModalHeaderProps) {
  return (
    <div className={`mila-modal-header ${className}`.trim()} {...props}>
      {title !== undefined ? <h2 id={titleId} className="mila-modal-title">{title}</h2> : children}
      {onClose && (
        <button type="button" className="mila-modal-close" aria-label={closeLabel} onClick={onClose}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
          </svg>
        </button>
      )}
    </div>
  );
}

export function ModalBody({ className = '', ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={`mila-modal-body ${className}`.trim()} {...props} />;
}

export function ModalFooter({ className = '', ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={`mila-modal-footer ${className}`.trim()} {...props} />;
}

export type PopoverProps = {
  open: boolean;
  onClose: () => void;
  anchor?: { x: number; y: number };
  anchorRef?: RefObject<HTMLElement | null>;
  placement?: PopupPlacement;
  gap?: number;
  caret?: boolean;
  role?: 'dialog' | 'menu';
  ariaLabel?: string;
  portal?: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

export function Popover({
  open,
  onClose,
  anchor,
  anchorRef,
  placement = 'bottom-center',
  gap = 8,
  caret = false,
  role = 'dialog',
  ariaLabel,
  portal = true,
  className = '',
  style,
  children,
}: PopoverProps) {
  const popupRef = useRef<HTMLDivElement | null>(null);

  usePopupPosition({
    open,
    popupRef,
    anchorRef,
    x: anchor?.x ?? 8,
    y: anchor?.y ?? 8,
    placement,
    gap,
  });

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event: globalThis.PointerEvent) => {
      const target = event.target as Node | null;
      if (popupRef.current?.contains(target) || anchorRef?.current?.contains(target)) return;
      onClose();
    };
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [anchorRef, onClose, open]);

  if (!open) return null;

  const node = (
    <div
      ref={popupRef}
      role={role}
      aria-label={ariaLabel}
      className={`mila-popover ${className}`.trim()}
      style={style}
      onPointerDown={event => event.stopPropagation()}
    >
      {caret && <span aria-hidden="true" className="mila-popover-caret" />}
      {children}
    </div>
  );

  return portal && typeof document !== 'undefined' ? createPortal(node, document.body) : node;
}

export type TooltipProps = {
  content: ReactNode;
  delay?: number;
  disabled?: boolean;
  portal?: boolean;
  children: ReactElement<Record<string, unknown>>;
};

export function Tooltip({
  content,
  delay = 300,
  disabled = false,
  portal = true,
  children,
}: TooltipProps) {
  const anchorRef = useRef<HTMLSpanElement | null>(null);
  const tooltipRef = useRef<HTMLSpanElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState<{ left: number; top: number; above: boolean } | null>(null);
  const tooltipId = `mila-tooltip-${useId().replace(/:/g, '')}`;

  const updatePosition = useCallback(() => {
    const anchorRect = anchorRef.current?.getBoundingClientRect();
    const tooltipRect = tooltipRef.current?.getBoundingClientRect();
    if (!anchorRect || !tooltipRect) return;
    const width = tooltipRect.width;
    const center = anchorRect.left + anchorRect.width / 2;
    const above = anchorRect.bottom + tooltipRect.height + 7 > window.innerHeight;
    setPosition({
      left: Math.max(8 + width / 2, Math.min(window.innerWidth - 8 - width / 2, center)),
      top: above ? anchorRect.top - 7 : anchorRect.bottom + 7,
      above,
    });
  }, []);

  useLayoutEffect(() => {
    if (visible) updatePosition();
  }, [content, updatePosition, visible]);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  const show = useCallback(() => {
    if (disabled || !content) return;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setPosition(null);
      setVisible(true);
    }, delay);
  }, [content, delay, disabled]);

  const hide = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible) return undefined;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') hide();
    };
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [hide, updatePosition, visible]);

  const describedChild = isValidElement(children) && !disabled
    ? cloneElement(children, {
      'aria-describedby': [children.props['aria-describedby'], tooltipId].filter(Boolean).join(' '),
    })
    : children;

  const tooltipNode = !disabled && content && visible ? (
    <span
      ref={tooltipRef}
      id={tooltipId}
      role="tooltip"
      className="mila-tooltip"
      style={{
        left: position?.left ?? 0,
        top: position?.top ?? 0,
        transform: position?.above ? 'translate(-50%, -100%)' : 'translateX(-50%)',
        visibility: position ? 'visible' : 'hidden',
      }}
    >
      {content}
    </span>
  ) : null;

  return (
    <span
      ref={anchorRef}
      className="mila-tooltip-wrap"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) hide();
      }}
    >
      {describedChild}
      {tooltipNode && (portal && typeof document !== 'undefined' ? createPortal(tooltipNode, document.body) : tooltipNode)}
    </span>
  );
}

export type ToastProps = {
  open: boolean;
  message: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  copyValue?: string;
  dismissLabel?: string;
  onDismiss?: () => void;
  portal?: boolean;
  inline?: boolean;
  className?: string;
};

export function Toast({
  open,
  message,
  actionLabel,
  onAction,
  copyValue,
  dismissLabel = 'Dismiss',
  onDismiss,
  portal = true,
  inline = false,
  className = '',
}: ToastProps) {
  if (!open) return null;

  const node = (
    <div
      role="status"
      className={`mila-toast ${inline ? 'mila-toast-inline' : 'mila-toast-floating'} ${className}`.trim()}
    >
      <div className="mila-toast-body">
        <span>{message}</span>
        {(actionLabel || onDismiss) && (
          <div className="mila-toast-actions">
            {actionLabel && onAction && (
              <button type="button" className="mila-btn-link" onClick={onAction}>{actionLabel}</button>
            )}
            {onDismiss && (
              <button type="button" className="mila-btn-link" onClick={onDismiss}>{dismissLabel}</button>
            )}
          </div>
        )}
      </div>
      {copyValue !== undefined && (
        <div className="mila-toast-copy">
          <div className="mila-toast-copy-row">
            <input
              readOnly
              aria-label="Link to copy"
              value={copyValue}
              onFocus={event => event.currentTarget.select()}
              className="mila-input"
            />
            <CopyButton text={copyValue} size="small" label="Copy" />
          </div>
        </div>
      )}
    </div>
  );

  return !inline && portal && typeof document !== 'undefined' ? createPortal(node, document.body) : node;
}

export type DrawerSide = 'left' | 'right';

export type DrawerProps = {
  open: boolean;
  onClose?: () => void;
  side?: DrawerSide;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  dimBackdrop?: boolean;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  portal?: boolean;
  inline?: boolean;
  width?: number | string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

export function Drawer({
  open,
  onClose,
  side = 'right',
  ariaLabel,
  ariaLabelledBy,
  dimBackdrop = true,
  closeOnBackdrop = true,
  closeOnEscape = true,
  portal = true,
  inline = false,
  width,
  className = '',
  style,
  children,
}: DrawerProps) {
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open || inline || !closeOnEscape || !onClose) return undefined;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [closeOnEscape, inline, onClose, open]);

  if (!open) return null;

  const panel = (
    <section
      ref={drawerRef}
      role="dialog"
      aria-modal={!inline}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={`mila-drawer ${inline ? 'mila-drawer-inline' : `mila-drawer-${side}`} ${className}`.trim()}
      style={{ ...(width !== undefined ? { width } : undefined), ...style }}
      onPointerDown={event => event.stopPropagation()}
    >
      {children}
    </section>
  );

  if (inline) return panel;

  const backdrop = (
    <div
      className={`mila-drawer-backdrop ${dimBackdrop ? 'mila-drawer-backdrop-dim' : ''}`}
      onPointerDown={(event) => {
        event.stopPropagation();
        if (event.target === event.currentTarget && closeOnBackdrop) onClose?.();
      }}
    >
      {panel}
    </div>
  );

  return portal && typeof document !== 'undefined' ? createPortal(backdrop, document.body) : backdrop;
}

export type DrawerHeaderProps = ComponentPropsWithoutRef<'div'> & {
  title?: ReactNode;
  titleId?: string;
  onClose?: () => void;
  closeLabel?: string;
};

export function DrawerHeader({
  title,
  titleId,
  onClose,
  closeLabel = 'Close drawer',
  className = '',
  children,
  ...props
}: DrawerHeaderProps) {
  return (
    <div className={`mila-drawer-header ${className}`.trim()} {...props}>
      {title !== undefined ? <h2 id={titleId} className="mila-drawer-title">{title}</h2> : children}
      {onClose && (
        <button type="button" className="mila-modal-close" aria-label={closeLabel} onClick={onClose}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
          </svg>
        </button>
      )}
    </div>
  );
}

export function DrawerBody({ className = '', ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={`mila-drawer-body ${className}`.trim()} {...props} />;
}

export function DrawerFooter({ className = '', ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={`mila-drawer-footer ${className}`.trim()} {...props} />;
}

export type MediaNavigationProps = {
  canNavigate?: boolean;
  onNavigate?: (delta: -1 | 1) => void;
  className?: string;
};

export function MediaNavigation({
  canNavigate = false,
  onNavigate,
  className = '',
}: MediaNavigationProps) {
  return (
    <div className={`mila-media-nav ${className}`.trim()}>
      <button
        type="button"
        aria-label="Previous image"
        disabled={!canNavigate}
        className="mila-media-nav-btn"
        onClick={() => onNavigate?.(-1)}
      >
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12.5 8H3.5M7 4.5L3.5 8 7 11.5" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Next image"
        disabled={!canNavigate}
        className="mila-media-nav-btn"
        onClick={() => onNavigate?.(1)}
      >
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3.5 8h9M9 4.5L12.5 8 9 11.5" />
        </svg>
      </button>
    </div>
  );
}

export type MediaViewerProps = {
  open: boolean;
  onClose?: () => void;
  src?: string;
  alt?: string;
  title?: string;
  caption?: ReactNode;
  toolbar?: ReactNode;
  canNavigate?: boolean;
  onNavigate?: (delta: -1 | 1) => void;
  portal?: boolean;
  inline?: boolean;
  className?: string;
  children?: ReactNode;
};

export function MediaViewer({
  open,
  onClose,
  src,
  alt = '',
  title = 'Media preview',
  caption,
  toolbar,
  canNavigate = false,
  onNavigate,
  portal = true,
  inline = false,
  className = '',
  children,
}: MediaViewerProps) {
  useEffect(() => {
    if (!open || inline) return undefined;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose?.();
      } else if (canNavigate && event.key === 'ArrowLeft') {
        event.preventDefault();
        onNavigate?.(-1);
      } else if (canNavigate && event.key === 'ArrowRight') {
        event.preventDefault();
        onNavigate?.(1);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [canNavigate, inline, onClose, onNavigate, open]);

  if (!open) return null;

  const viewerNode = (
    <section
      role="dialog"
      aria-modal={!inline}
      aria-label={title}
      className={`mila-media-viewer ${inline ? 'mila-media-viewer-inline' : ''} ${className}`.trim()}
      onPointerDown={(event) => {
        if (!inline && event.target === event.currentTarget) onClose?.();
      }}
    >
      {onClose && (
        <button type="button" className="mila-media-close" aria-label="Close preview" onClick={onClose}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
          </svg>
        </button>
      )}
      <div
        className="mila-media-stage"
        onPointerDown={(event) => {
          if (!inline && event.target === event.currentTarget) onClose?.();
        }}
      >
        {children ?? (src ? <img src={src} alt={alt} /> : null)}
        {caption && <div className="mila-media-caption">{caption}</div>}
      </div>
      {(canNavigate || toolbar) && (
        <div className="mila-media-toolbar">
          {canNavigate && <MediaNavigation canNavigate={canNavigate} onNavigate={onNavigate} />}
          {toolbar}
        </div>
      )}
    </section>
  );

  return !inline && portal && typeof document !== 'undefined' ? createPortal(viewerNode, document.body) : viewerNode;
}
