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
      ) : emoji ? (
        <span aria-hidden="true" className="mila-avatar-emoji">{emoji}</span>
      ) : (
        <span aria-hidden="true" className="mila-avatar-initials">{getInitials(name, email)}</span>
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
                  className="mila-account-file"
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
  const resultsRef = useRef<HTMLDivElement | null>(null);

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
    if (!hasKeyboardFocus || boundedIndex < 0) return;
    const row = resultsRef.current?.querySelector(`[id="${listboxId}-row-${boundedIndex}"]`);
    if (row instanceof HTMLElement) row.scrollIntoView({ block: 'nearest' });
  }, [boundedIndex, hasKeyboardFocus, listboxId]);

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

      <div ref={resultsRef} id={listboxId} role="listbox" aria-label="Search results" className="mila-search-results">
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

export type ProgressProps = {
  value?: number | null;
  max?: number;
  label?: string;
  indeterminate?: boolean;
  className?: string;
};

export function Progress({
  value = 0,
  max = 100,
  label,
  indeterminate = false,
  className = '',
}: ProgressProps) {
  const safeMax = max > 0 ? max : 100;
  const isIndeterminate = indeterminate || value === null;
  const numericValue = isIndeterminate ? 0 : Math.max(0, Math.min(safeMax, value));
  const percent = (numericValue / safeMax) * 100;

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={isIndeterminate ? undefined : numericValue}
      className={`mila-progress ${className}`.trim()}
    >
      <div
        className={`mila-progress-bar ${isIndeterminate ? 'mila-progress-indeterminate' : ''}`.trim()}
        style={isIndeterminate ? undefined : { width: `${percent}%` }}
      />
    </div>
  );
}

export interface UploadQueueItem {
  id: string;
  name: string;
  status: 'queued' | 'uploading' | 'error' | 'complete' | 'cancelled';
  progress?: number;
  error?: string;
}

export type UploadQueueProps = {
  items: readonly UploadQueueItem[];
  onCancel?: (id: string) => void;
  onRetry?: (id: string) => void;
  onDismiss?: () => void;
  title?: string;
  inline?: boolean;
  open?: boolean;
  portal?: boolean;
  className?: string;
};

export function UploadQueue({
  items,
  onCancel,
  onRetry,
  onDismiss,
  title = 'File uploads',
  inline = false,
  open = true,
  portal = false,
  className = '',
}: UploadQueueProps) {
  const active = items.filter(item => item.status !== 'complete' && item.status !== 'cancelled');
  if (!open || !active.length) return null;

  const node = (
    <section
      aria-label={title}
      className={`mila-upload-queue ${inline ? '' : 'mila-upload-queue-floating'} ${className}`.trim()}
    >
      <header className="mila-upload-header">
        <h2>{title}</h2>
        {onDismiss && (
          <button type="button" className="mila-modal-close" aria-label="Dismiss uploads" onClick={onDismiss}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
            </svg>
          </button>
        )}
      </header>
      <ul className="mila-upload-list">
        {active.map(item => (
          <li key={item.id} className="mila-upload-item">
            <div className="mila-upload-item-row">
              <span className="mila-upload-name" title={item.name}>{item.name}</span>
              {item.status === 'error' && onRetry && (
                <button type="button" className="mila-btn-link" onClick={() => onRetry(item.id)}>Retry</button>
              )}
              {(item.status === 'queued' || item.status === 'uploading') && onCancel && (
                <button type="button" className="mila-btn-link" onClick={() => onCancel(item.id)}>Cancel</button>
              )}
            </div>
            {item.status === 'uploading' && (
              <Progress value={item.progress ?? 0} label={`Uploading ${item.name}`} />
            )}
            {item.status === 'queued' && <span className="mila-upload-meta">Waiting to upload</span>}
            {item.status === 'uploading' && <span className="mila-upload-meta">Uploading {Math.round(item.progress ?? 0)}%</span>}
            {item.status === 'error' && item.error && (
              <p role="alert" className="mila-upload-error">{item.error}</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );

  return !inline && portal && typeof document !== 'undefined' ? createPortal(node, document.body) : node;
}

export interface EmojiEntry {
  emoji: string;
  label: string;
  keywords?: string;
  supportsTone?: boolean;
}

export interface EmojiGroup {
  id: string;
  label: string;
  entries: readonly EmojiEntry[];
}

export const DEFAULT_EMOJI_GROUPS: readonly EmojiGroup[] = [
  {
    id: 'smileys',
    label: 'Smileys',
    entries: [
      { emoji: '😀', label: 'Grinning face', keywords: 'happy smile' },
      { emoji: '😊', label: 'Smiling face', keywords: 'warm happy' },
      { emoji: '🤔', label: 'Thinking face', keywords: 'question ponder' },
      { emoji: '😍', label: 'Heart eyes', keywords: 'love like' },
      { emoji: '🥳', label: 'Partying face', keywords: 'celebrate' },
      { emoji: '😎', label: 'Sunglasses', keywords: 'cool' },
      { emoji: '😅', label: 'Sweat smile', keywords: 'nervous relief' },
      { emoji: '🤩', label: 'Star struck', keywords: 'excited' },
    ],
  },
  {
    id: 'gestures',
    label: 'Gestures',
    entries: [
      { emoji: '👍', label: 'Thumbs up', keywords: 'approve ok yes', supportsTone: true },
      { emoji: '👎', label: 'Thumbs down', keywords: 'no dislike', supportsTone: true },
      { emoji: '👏', label: 'Clapping hands', keywords: 'applause', supportsTone: true },
      { emoji: '🙌', label: 'Raising hands', keywords: 'celebrate', supportsTone: true },
      { emoji: '👋', label: 'Waving hand', keywords: 'hello', supportsTone: true },
      { emoji: '🙏', label: 'Folded hands', keywords: 'thanks please', supportsTone: true },
      { emoji: '✍️', label: 'Writing hand', keywords: 'note write', supportsTone: true },
      { emoji: '👀', label: 'Eyes', keywords: 'look review' },
    ],
  },
  {
    id: 'objects',
    label: 'Objects',
    entries: [
      { emoji: '📌', label: 'Pushpin', keywords: 'pin board' },
      { emoji: '📝', label: 'Memo', keywords: 'note write' },
      { emoji: '🎨', label: 'Artist palette', keywords: 'design color' },
      { emoji: '📁', label: 'File folder', keywords: 'directory' },
      { emoji: '💡', label: 'Light bulb', keywords: 'idea' },
      { emoji: '🔥', label: 'Fire', keywords: 'hot priority' },
      { emoji: '🚀', label: 'Rocket', keywords: 'launch ship' },
      { emoji: '🎯', label: 'Target', keywords: 'goal' },
    ],
  },
  {
    id: 'symbols',
    label: 'Symbols',
    entries: [
      { emoji: '⚠️', label: 'Warning', keywords: 'alert caution' },
      { emoji: '✅', label: 'Check mark', keywords: 'done complete' },
      { emoji: '❌', label: 'Cross mark', keywords: 'error cancel' },
      { emoji: 'ℹ️', label: 'Information', keywords: 'info note' },
      { emoji: '⭐', label: 'Star', keywords: 'favorite' },
      { emoji: '💬', label: 'Speech balloon', keywords: 'comment' },
      { emoji: '🔒', label: 'Locked', keywords: 'private security' },
      { emoji: '🔗', label: 'Link', keywords: 'url share' },
    ],
  },
];

const SKIN_TONES = [
  { tone: '', label: 'Default skin tone' },
  { tone: '🏻', label: 'Light skin tone' },
  { tone: '🏼', label: 'Medium-light skin tone' },
  { tone: '🏽', label: 'Medium skin tone' },
  { tone: '🏾', label: 'Medium-dark skin tone' },
  { tone: '🏿', label: 'Dark skin tone' },
] as const;

function applyEmojiTone(entry: EmojiEntry, tone: string): string {
  if (!tone || !entry.supportsTone) return entry.emoji;
  if (entry.emoji.endsWith('\uFE0F')) return `${entry.emoji.slice(0, -1)}${tone}`;
  return `${entry.emoji}${tone}`;
}

export type EmojiPickerProps = {
  groups?: readonly EmojiGroup[];
  defaultRecents?: readonly string[];
  selectedEmoji?: string | null;
  onSelect?: (emoji: string) => void;
  onClose?: () => void;
  showSkinTones?: boolean;
  ariaLabel?: string;
  className?: string;
};

export function EmojiPicker({
  groups = DEFAULT_EMOJI_GROUPS,
  defaultRecents = ['👍', '💡', '⚠️', '📌', '✅', '🎨'],
  selectedEmoji = null,
  onSelect,
  onClose,
  showSkinTones = true,
  ariaLabel = 'Choose an emoji',
  className = '',
}: EmojiPickerProps) {
  const [query, setQuery] = useState('');
  const [tone, setTone] = useState('');
  const [recents, setRecents] = useState<string[]>(() => [...defaultRecents]);
  const [activeCategory, setActiveCategory] = useState('frequent');

  const allByEmoji = useMemo(() => {
    const map = new Map<string, EmojiEntry>();
    for (const group of groups) {
      for (const entry of group.entries) map.set(entry.emoji, entry);
    }
    return map;
  }, [groups]);

  const normalized = query.trim().toLowerCase();

  const visibleGroups = useMemo(() => {
    const frequentEntries = recents
      .map(emoji => allByEmoji.get(emoji) ?? { emoji, label: emoji })
      .filter(entry => !normalized || `${entry.label} ${entry.keywords || ''}`.toLowerCase().includes(normalized));

    const result: EmojiGroup[] = [];
    if (frequentEntries.length > 0) {
      result.push({ id: 'frequent', label: 'Frequently used', entries: frequentEntries });
    }
    for (const group of groups) {
      const entries = group.entries.filter(
        entry => !normalized || `${entry.label} ${entry.keywords || ''}`.toLowerCase().includes(normalized),
      );
      if (entries.length > 0) result.push({ id: group.id, label: group.label, entries });
    }
    return result;
  }, [allByEmoji, groups, normalized, recents]);

  const pickEmoji = (entry: EmojiEntry) => {
    const chosen = applyEmojiTone(entry, tone);
    setRecents(current => [entry.emoji, ...current.filter(item => item !== entry.emoji)].slice(0, 8));
    onSelect?.(chosen);
  };

  return (
    <div
      role="dialog"
      aria-label={ariaLabel}
      className={`mila-emoji-picker ${className}`.trim()}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && onClose) {
          event.preventDefault();
          event.stopPropagation();
          onClose();
        }
      }}
    >
      <div className="mila-emoji-sidebar">
        <div className="mila-emoji-categories" role="navigation" aria-label="Emoji categories">
          {visibleGroups.map(group => (
            <button
              key={group.id}
              type="button"
              data-active={activeCategory === group.id ? 'true' : undefined}
              className="mila-emoji-cat-btn"
              onClick={() => {
                setActiveCategory(group.id);
                document.getElementById(`mila-emoji-group-${group.id}`)?.scrollIntoView({ block: 'start' });
              }}
            >
              {group.label}
            </button>
          ))}
        </div>

        {showSkinTones && (
          <div className="mila-emoji-tones" role="group" aria-label="Skin tone">
            {SKIN_TONES.map(option => (
              <button
                key={option.label}
                type="button"
                aria-label={option.label}
                title={option.label}
                aria-pressed={tone === option.tone}
                className="mila-emoji-tone-btn"
                onClick={() => setTone(option.tone)}
              >
                {option.tone ? `✋${option.tone}` : '✋'}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mila-emoji-main">
        <input
          type="search"
          aria-label="Search emojis"
          placeholder="Search emojis..."
          value={query}
          onChange={event => setQuery(event.currentTarget.value)}
          className="mila-input mila-emoji-search"
        />
        <div className="mila-emoji-results">
          {visibleGroups.length === 0 && <p className="mila-search-empty">No emojis found.</p>}
          {visibleGroups.map(group => (
            <section key={group.id} id={`mila-emoji-group-${group.id}`} aria-label={group.label}>
              <h3 className="mila-emoji-group-title">{group.label}</h3>
              <div className="mila-emoji-grid">
                {group.entries.map((entry, index) => {
                  const rendered = group.id === 'frequent' ? entry.emoji : applyEmojiTone(entry, tone);
                  return (
                    <button
                      key={`${group.id}-${entry.emoji}-${index}`}
                      type="button"
                      aria-label={entry.label}
                      title={entry.label}
                      aria-pressed={selectedEmoji === rendered}
                      className="mila-emoji-btn"
                      onClick={() => pickEmoji(entry)}
                    >
                      {rendered}
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
