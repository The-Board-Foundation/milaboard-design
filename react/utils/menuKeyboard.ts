import type { KeyboardEvent } from 'react';

const MENU_CONTROL_SELECTOR = 'button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [contenteditable="true"]';

function getVisibleMenuControls(menu: HTMLElement | null): HTMLElement[] {
  if (!menu) return [];
  return Array.from(menu.querySelectorAll<HTMLElement>(MENU_CONTROL_SELECTOR))
    .filter(control => control.getClientRects().length > 0 && control.getAttribute('aria-disabled') !== 'true');
}

export function focusFirstMenuControl(menu: HTMLElement | null) {
  const control = getVisibleMenuControls(menu)[0] || menu;
  control?.focus({ preventScroll: true });
}

export interface ContextMenuKeyOptions {
  onClose?: () => void;
  onEscape?: () => void;
  onTab?: () => void;
}

export function handleContextMenuKeyDown(
  event: KeyboardEvent<HTMLElement>,
  menu: HTMLElement | null,
  { onClose, onEscape, onTab }: ContextMenuKeyOptions = {},
) {
  event.stopPropagation();

  if (event.key === 'Escape') {
    event.preventDefault();
    if (onEscape) onEscape();
    else onClose?.();
    return;
  }

  if (event.key === 'Tab') {
    const controls = getVisibleMenuControls(menu);
    const active = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const index = active ? controls.indexOf(active) : -1;
    const next = controls[index + (event.shiftKey ? -1 : 1)];
    if (menu?.querySelector('input, select, textarea, [contenteditable="true"]') && next) {
      event.preventDefault();
      next.focus();
      return;
    }
    event.preventDefault();
    if (onTab) onTab();
    else onClose?.();
    return;
  }

  const target = event.target;
  if (target instanceof HTMLElement && (target.matches('input, select, textarea') || target.isContentEditable)) return;
  if (event.key === 'Enter' || event.key === ' ') return;

  const controls = getVisibleMenuControls(menu);
  if (!controls.length) return;
  const active = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const index = active ? controls.indexOf(active) : -1;

  let nextIndex: number | undefined;
  if (event.key === 'ArrowDown') nextIndex = index < 0 ? 0 : (index + 1) % controls.length;
  else if (event.key === 'ArrowUp') nextIndex = index < 0 ? controls.length - 1 : (index - 1 + controls.length) % controls.length;
  else if (event.key === 'Home') nextIndex = 0;
  else if (event.key === 'End') nextIndex = controls.length - 1;

  if (nextIndex !== undefined) {
    event.preventDefault();
    controls[nextIndex]?.focus();
  }
}
