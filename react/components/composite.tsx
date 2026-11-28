import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { BoardTile } from './layout';

const AVATAR_TONES = [
  'var(--mila-tool-blue)',
  'var(--mila-tool-pink)',
  'var(--mila-tool-green)',
  'var(--mila-tool-sky)',
  'var(--mila-tool-comment)',
  'var(--mila-tool-red)',
];

function getAvatarTone(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = ((hash << 5) - hash + seed.charCodeAt(i)) | 0;
  }
  return AVATAR_TONES[Math.abs(hash) % AVATAR_TONES.length];
}

function getInitials(name?: string, email?: string): string {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length > 0) return parts.map(part => part[0]).join('').slice(0, 2).toUpperCase();
  const fallback = (email || '?').trim();
  return (fallback[0] || '?').toUpperCase();
}

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

export type AvatarProps = {
  name?: string;
  email?: string;
  src?: string | null;
  emoji?: string;
  color?: string;
  size?: AvatarSize;
  alt?: string;
  className?: string;
};

export function Avatar({
  name,
  email,
  src,
  emoji,
  color,
  size = 'md',
  alt,
  className = '',
}: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src && failedSrc !== src);
  const background = color || getAvatarTone(email || name || 'member');
  const label = alt || name || email || 'User avatar';

  return (
    <div
      role="img"
      aria-label={label}
      className={`mila-avatar mila-avatar-${size} ${className}`.trim()}
      style={{ background }}
    >
      {showImage ? (
        <img src={src!} alt="" onError={() => setFailedSrc(src!)} />
      ) : (
        <span aria-hidden="true">{emoji || getInitials(name, email)}</span>
      )}
    </div>
  );
}

export interface AccountAction {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

export type AccountMenuProps = {
  name: string;
  email?: string;
  avatarSrc?: string | null;
  avatarEmoji?: string;
  avatarColor?: string;
  actions?: readonly AccountAction[];
  onUploadPhoto?: (file: File) => void;
  onRemovePhoto?: () => void;
  hasPhoto?: boolean;
  photoBusy?: boolean;
  error?: string;
  onRetry?: () => void;
  onClose?: () => void;
  floating?: boolean;
  accept?: string;
  className?: string;
};

export function AccountMenu({
  name,
  email,
  avatarSrc,
  avatarEmoji,
  avatarColor,
  actions = [],
  onUploadPhoto,
  onRemovePhoto,
  hasPhoto = false,
  photoBusy = false,
  error,
  onRetry,
  onClose,
  floating = false,
  accept = 'image/png,image/jpeg,image/gif,image/webp',
  className = '',
}: AccountMenuProps) {
  const menuRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!floating || !onClose) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (menuRef.current?.contains(event.target as Node)) return;
      onClose();
    };
    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('pointerdown', onPointerDown, true);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('pointerdown', onPointerDown, true);
    };
  }, [floating, onClose]);

  const showPhotoTools = Boolean(onUploadPhoto || (hasPhoto && onRemovePhoto));

  return (
    <div
      ref={menuRef}
      role="dialog"
      aria-label="Account menu"
      tabIndex={-1}
      className={`mila-account-menu ${floating ? 'mila-account-menu-floating' : ''} ${className}`.trim()}
      onPointerDown={event => event.stopPropagation()}
    >
      <div className="mila-account-profile">
        <div className="mila-account-identity">
          <div className="mila-account-name" title={name}>{name}</div>
          {email && <div className="mila-account-email" title={email}>{email}</div>}
          {actions.length > 0 && (
            <nav className="mila-account-links" aria-label="Account actions">
              {actions.map(action => (
                <button
                  key={action.label}
                  type="button"
                  disabled={action.disabled}
                  className="mila-account-link"
                  onClick={action.onClick}
                >
                  {action.label}
                </button>
              ))}
            </nav>
          )}
        </div>

        <div className="mila-account-photo-tools">
          <Avatar
            size="xl"
            name={name}
            email={email}
            src={avatarSrc}
            emoji={avatarEmoji}
            color={avatarColor}
          />
          {showPhotoTools && (
            <>
              {onUploadPhoto && (
                <button
                  type="button"
                  disabled={photoBusy}
                  className="mila-account-photo-btn"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {photoBusy ? 'Saving...' : 'Upload photo'}
                </button>
              )}
              {hasPhoto && onRemovePhoto && (
                <button
                  type="button"
                  disabled={photoBusy}
                  className="mila-account-photo-btn"
                  onClick={onRemovePhoto}
                >
                  Remove photo
                </button>
              )}
              {onUploadPhoto && (
                <input
                  ref={fileInputRef}
                  type="file"
                  accept={accept}
                  aria-label="Upload profile photo"
                  className="hidden"
                  tabIndex={-1}
                  onChange={(event) => {
                    const file = event.currentTarget.files?.[0];
                    event.currentTarget.value = '';
                    if (file) onUploadPhoto(file);
                  }}
                />
              )}
            </>
          )}
        </div>
      </div>

      {error && (
        <p className="mila-account-error" role="status">
          {error}{' '}
          {onRetry && (
            <button type="button" className="mila-account-link" onClick={onRetry}>
              Retry
            </button>
          )}
        </p>
      )}
    </div>
  );
}

export interface SearchMatch {
  id: string;
  label: string;
  snippet?: string;
  icon?: ReactNode;
}

export interface SearchGroup {
  id: string;
  title: string;
  meta?: string;
  color?: string;
  matches?: readonly SearchMatch[];
}

interface SelectableSearchRow {
  group: SearchGroup;
  match: SearchMatch | null;
}

export type SearchPaletteProps = {
  open?: boolean;
  inline?: boolean;
  query?: string;
  defaultQuery?: string;
  onQueryChange?: (query: string) => void;
  placeholder?: string;
  groups: readonly SearchGroup[];
  onSelect?: (group: SearchGroup, match: SearchMatch | null) => void;
  onClose?: () => void;
  headerSlot?: ReactNode;
  statusLabel?: ReactNode;
  loading?: boolean;
  error?: string;
  emptyMessage?: string;
  ariaLabel?: string;
  portal?: boolean;
  className?: string;
};

export function SearchPalette({
  open = true,
  inline = false,
  query,
  defaultQuery = '',
  onQueryChange,
  placeholder = 'Search all boards',
  groups,
  onSelect,
  onClose,
  headerSlot,
  statusLabel,
  loading = false,
  error = '',
  emptyMessage = 'No matching results.',
  ariaLabel = 'Search',
  portal = false,
  className = '',
}: SearchPaletteProps) {
  const listboxId = useId();
  const [internalQuery, setInternalQuery] = useState(defaultQuery);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hasKeyboardFocus, setHasKeyboardFocus] = useState(false);
  const panelRef = useRef<HTMLElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const isControlled = query !== undefined;
  const activeQuery = isControlled ? query : internalQuery;

  const selectableRows = useMemo<SelectableSearchRow[]>(
    () => groups.flatMap(group => [
      { group, match: null },
      ...(group.matches || []).map(match => ({ group, match })),
    ]),
    [groups],
  );

  const boundedIndex = selectableRows.length > 0
    ? Math.max(0, Math.min(selectedIndex, selectableRows.length - 1))
    : -1;

  useEffect(() => {
    if (!open || inline) return undefined;
    inputRef.current?.focus({ preventScroll: true });
    const onPointerDown = (event: PointerEvent) => {
      if (panelRef.current?.contains(event.target as Node)) return;
      onClose?.();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose?.();
      }
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('keydown', onKeyDown, true);
    };
  }, [inline, onClose, open]);

  if (!open) return null;

  const updateQuery = (next: string) => {
    if (!isControlled) setInternalQuery(next);
    setSelectedIndex(0);
    setHasKeyboardFocus(false);
    onQueryChange?.(next);
  };

  const moveSelection = (delta: number) => {
    if (!selectableRows.length) return;
    if (!hasKeyboardFocus && delta > 0) {
      setHasKeyboardFocus(true);
      return;
    }
    setHasKeyboardFocus(true);
    setSelectedIndex(current => Math.max(0, Math.min(selectableRows.length - 1, current + delta)));
  };

  const selectActive = () => {
    if (boundedIndex < 0) return;
    const row = selectableRows[boundedIndex];
    if (row) onSelect?.(row.group, row.match);
  };

  const paletteNode = (
    <section
      ref={panelRef}
      role="dialog"
      aria-label={ariaLabel}
      className={`mila-search-palette ${inline ? '' : 'mila-search-palette-floating'} ${className}`.trim()}
      onPointerDown={event => event.stopPropagation()}
    >
      <div className="mila-search-header">
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-label={ariaLabel}
          aria-expanded="true"
          aria-controls={listboxId}
          aria-activedescendant={hasKeyboardFocus && boundedIndex >= 0 ? `${listboxId}-row-${boundedIndex}` : undefined}
          value={activeQuery}
          placeholder={placeholder}
          onChange={event => updateQuery(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown') {
              event.preventDefault();
              moveSelection(1);
            } else if (event.key === 'ArrowUp') {
              event.preventDefault();
              moveSelection(-1);
            } else if (event.key === 'Enter' && hasKeyboardFocus) {
              event.preventDefault();
              selectActive();
            } else if (event.key === 'Escape' && onClose) {
              event.preventDefault();
              onClose();
            }
          }}
          className="mila-input mila-search-input"
        />
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="mila-search-icon"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
      </div>

      {headerSlot && <div className="mila-search-slot">{headerSlot}</div>}

      {statusLabel !== undefined && <div className="mila-search-status">{statusLabel}</div>}

      <div id={listboxId} role="listbox" aria-label="Search results" className="mila-search-results">
        {loading && <p className="mila-search-empty">Searching...</p>}
        {!loading && error && <p role="alert" className="mila-search-error">{error}</p>}
        {!loading && !error && groups.length === 0 && <p className="mila-search-empty">{emptyMessage}</p>}
        {!loading && !error && groups.map(group => {
          const groupIndex = selectableRows.findIndex(row => row.group.id === group.id && row.match === null);
          const groupSelected = hasKeyboardFocus && groupIndex === boundedIndex;
          return (
            <div key={group.id} role="group" aria-label={group.title}>
              <button
                id={`${listboxId}-row-${groupIndex}`}
                type="button"
                role="option"
                aria-selected={groupSelected}
                className="mila-search-group-btn"
                onMouseEnter={() => { setSelectedIndex(groupIndex); setHasKeyboardFocus(true); }}
                onClick={() => onSelect?.(group, null)}
              >
                <BoardTile color={group.color} />
                <span style={{ minWidth: 0, flex: 1 }}>
                  <span style={{ display: 'block', fontWeight: 600, fontSize: 'var(--mila-text-md)' }}>{group.title}</span>
                  {group.meta && <span className="mila-search-match-meta">{group.meta}</span>}
                </span>
              </button>
              {(group.matches || []).map(match => {
                const matchIndex = selectableRows.findIndex(
                  row => row.group.id === group.id && row.match?.id === match.id,
                );
                const matchSelected = hasKeyboardFocus && matchIndex === boundedIndex;
                return (
                  <button
                    key={match.id}
                    id={`${listboxId}-row-${matchIndex}`}
                    type="button"
                    role="option"
                    aria-selected={matchSelected}
                    className="mila-search-match-btn"
                    onMouseEnter={() => { setSelectedIndex(matchIndex); setHasKeyboardFocus(true); }}
                    onClick={() => onSelect?.(group, match)}
                  >
                    {match.icon && <span aria-hidden="true" style={{ marginTop: 2, flexShrink: 0 }}>{match.icon}</span>}
                    <span style={{ minWidth: 0 }}>
                      <span style={{ display: 'block', fontWeight: 500 }}>{match.label}</span>
                      {match.snippet && <span className="mila-search-match-meta">{match.snippet}</span>}
                    </span>
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>
    </section>
  );

  return !inline && portal && typeof document !== 'undefined' ? createPortal(paletteNode, document.body) : paletteNode;
}
