import { useLayoutEffect, type RefObject } from 'react';

export type PopupPlacement =
  | 'bottom-start'
  | 'bottom-center'
  | 'bottom-end'
  | 'top-start'
  | 'top-center'
  | 'top-end'
  | 'right-start'
  | 'left-start';

export interface UsePopupPositionOptions {
  open?: boolean;
  popupRef: RefObject<HTMLElement | null>;
  anchorRef?: RefObject<HTMLElement | null>;
  x?: number;
  y?: number;
  placement?: PopupPlacement;
  gap?: number;
  topOffset?: number;
}

export function usePopupPosition({
  open = true,
  popupRef,
  anchorRef,
  x = 8,
  y = 8,
  placement = 'bottom-start',
  gap = 8,
  topOffset = 0,
}: UsePopupPositionOptions) {
  useLayoutEffect(() => {
    if (!open || typeof window === 'undefined') return undefined;

    const update = () => {
      const popup = popupRef.current;
      if (!popup) return;
      const bounds = popup.getBoundingClientRect();
      const anchor = anchorRef?.current?.getBoundingClientRect();
      const maxLeft = Math.max(8, window.innerWidth - 8 - bounds.width);
      const maxTop = Math.max(8, window.innerHeight - 8 - bounds.height);

      let left = x;
      let top = y;

      if (anchor) {
        if (placement === 'right-start') {
          left = anchor.right + gap;
          top = anchor.top + topOffset;
          if (left + bounds.width > window.innerWidth - 8) left = anchor.left - gap - bounds.width;
        } else if (placement === 'left-start') {
          left = anchor.left - gap - bounds.width;
          top = anchor.top + topOffset;
          if (left < 8) left = anchor.right + gap;
        } else {
          const isTop = placement.startsWith('top');
          top = isTop ? anchor.top - gap - bounds.height : anchor.bottom + gap;
          if (!isTop && top + bounds.height > window.innerHeight - 8) {
            const flipped = anchor.top - gap - bounds.height;
            if (flipped >= 8) top = flipped;
          } else if (isTop && top < 8) {
            const flipped = anchor.bottom + gap;
            if (flipped + bounds.height <= window.innerHeight - 8) top = flipped;
          }

          if (placement.endsWith('end')) left = anchor.right - bounds.width;
          else if (placement.endsWith('center')) left = anchor.left + anchor.width / 2 - bounds.width / 2;
          else left = anchor.left;
        }
      }

      popup.style.left = `${Math.max(8, Math.min(left, maxLeft))}px`;
      popup.style.top = `${Math.max(8, Math.min(top, maxTop))}px`;
    };

    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(update) : null;
    if (anchorRef?.current) observer?.observe(anchorRef.current);
    if (popupRef.current) observer?.observe(popupRef.current);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [anchorRef, gap, open, placement, popupRef, topOffset, x, y]);
}
