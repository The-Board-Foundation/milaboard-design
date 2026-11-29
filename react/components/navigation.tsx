import {
  useEffect,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
  type RefObject,
} from 'react';

export type NavListProps = ComponentPropsWithoutRef<'nav'>;

/**
 * Vertical list of links or section jumps. Item highlights and focus rings stay
 * inside each item, so the list can sit in a scroll container without clipping.
 */
export function NavList({ className = '', ...props }: NavListProps) {
  return <nav className={`mila-nav-list ${className}`.trim()} {...props} />;
}

export type NavListGroupProps = ComponentPropsWithoutRef<'div'> & {
  label?: ReactNode;
};

export function NavListGroup({ label, className = '', children, ...props }: NavListGroupProps) {
  return (
    <div className={`mila-nav-list-group ${className}`.trim()} {...props}>
      {label != null && <div className="mila-nav-list-label">{label}</div>}
      {children}
    </div>
  );
}

type NavListItemOwnProps = {
  /** Marks the item as the current page or section. `true` means `'page'`. */
  current?: boolean | 'page' | 'location' | 'step';
  icon?: ReactNode;
  trailing?: ReactNode;
};

export type NavListItemProps =
  | (NavListItemOwnProps & ComponentPropsWithoutRef<'a'> & { href: string })
  | (NavListItemOwnProps & ComponentPropsWithoutRef<'button'> & { href?: undefined });

/** Renders a link when `href` is set and a button otherwise. */
export function NavListItem(props: NavListItemProps) {
  const { current, icon, trailing, className = '', children, ...rest } = props;
  const ariaCurrent = current === true ? 'page' : current || undefined;
  const classes = `mila-nav-list-item ${className}`.trim();
  const content = (
    <>
      {icon != null && <span className="mila-nav-list-icon" aria-hidden="true">{icon}</span>}
      <span className="mila-nav-list-text">{children}</span>
      {trailing != null && <span className="mila-nav-list-trailing">{trailing}</span>}
    </>
  );

  if (rest.href !== undefined) {
    const anchorProps = rest as ComponentPropsWithoutRef<'a'>;
    return <a {...anchorProps} aria-current={ariaCurrent} className={classes}>{content}</a>;
  }
  const { type = 'button', ...buttonProps } = rest as ComponentPropsWithoutRef<'button'>;
  return <button {...buttonProps} type={type} aria-current={ariaCurrent} className={classes}>{content}</button>;
}

export type UseScrollSpyOptions = {
  /** Scroll container. The window is used when it is not set. */
  root?: RefObject<HTMLElement | null>;
  /** Distance in pixels from the top of the scroll area where a section becomes current. */
  offset?: number;
};

/**
 * Returns the id of the last section whose top has passed the offset line.
 * At the end of the scroll area, the last section is current.
 */
export function useScrollSpy(ids: readonly string[], { root, offset = 16 }: UseScrollSpyOptions = {}) {
  const [activeId, setActiveId] = useState<string | undefined>(ids[0]);
  const key = ids.join('\u0000');

  useEffect(() => {
    const container = root?.current ?? null;
    const target: HTMLElement | Window = container ?? window;
    let frame = 0;

    const update = () => {
      frame = 0;
      const top = container ? container.getBoundingClientRect().top : 0;
      const atEnd = container
        ? container.scrollTop + container.clientHeight >= container.scrollHeight - 2
        : window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (atEnd && ids.length) {
        setActiveId(ids[ids.length - 1]);
        return;
      }
      let next = ids[0];
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top - top <= offset) next = id;
      }
      setActiveId(next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    target.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      target.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
    // ids is compared by its joined key so callers can pass a new array each render.
  }, [key, root, offset]);

  return activeId;
}
