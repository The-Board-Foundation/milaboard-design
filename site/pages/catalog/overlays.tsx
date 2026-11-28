import { useRef, useState } from 'react';
import {
  AccountMenu,
  Avatar,
  Badge,
  Banner,
  Button,
  Chip,
  ContextMenu,
  Drawer,
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
  Kbd,
  MediaViewer,
  MenuCheckboxItem,
  MenuFooter,
  MenuItem,
  MenuSeparator,
  MenuSubmenu,
  MenuSurface,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Popover,
  Progress,
  SearchPalette,
  ShortcutHint,
  Spinner,
  Toast,
  Tooltip,
  UploadQueue,
  type SearchGroup,
  type UploadQueueItem,
} from '../../../react';
import type { ComponentEntry } from './types';

function AccountMenuDemo() {
  const [hasPhoto, setHasPhoto] = useState(false);
  const [status, setStatus] = useState('');
  return (
    <div className="demo-stack demo-width-md">
      <AccountMenu
        name="Ava Lin"
        email="ava@milaboard.org"
        hasPhoto={hasPhoto}
        actions={[
          { label: 'Settings', onClick: () => setStatus('Opened account settings.') },
          { label: 'Log out', onClick: () => setStatus('Signed out.') },
        ]}
        onUploadPhoto={(file) => {
          setHasPhoto(true);
          setStatus(`Selected photo: ${file.name}`);
        }}
        onRemovePhoto={() => {
          setHasPhoto(false);
          setStatus('Photo removed.');
        }}
      />
      {status && <p className="mila-hint" role="status">{status}</p>}
    </div>
  );
}

const SAMPLE_AVATAR_SRC =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><rect width='40' height='40' rx='20' fill='%235882f8'/><circle cx='20' cy='15' r='6.5' fill='%23ffffff'/><path d='M9 34c1.6-6.2 5.8-9.5 11-9.5s9.4 3.3 11 9.5' fill='%23ffffff'/></svg>";

function AvatarDemo() {
  return (
    <div className="demo-row-wrap">
      <Avatar size="sm" name="Ava Lin" src={SAMPLE_AVATAR_SRC} />
      <Avatar size="md" name="Ava Lin" src={SAMPLE_AVATAR_SRC} />
      <Avatar size="md" name="Marcus Reed" />
      <Avatar size="lg" emoji="🎨" color="var(--mila-tool-blue)" name="Palette" />
      <Avatar size="xl" name="Studio Team" color="var(--mila-tool-green)" />
    </div>
  );
}

function BadgeDemo() {
  return (
    <div className="demo-row-wrap">
      <Badge>Draft</Badge>
      <Badge variant="accent">New</Badge>
      <Badge variant="ok">Active</Badge>
      <Badge variant="warn">Pending</Badge>
      <Badge variant="err">Failed</Badge>
    </div>
  );
}

function BannerDemo() {
  const [showBar, setShowBar] = useState(true);
  return (
    <div className="demo-stack demo-width-lg">
      <Banner variant="ok">Your changes have been saved.</Banner>
      <Banner variant="warn">Review your settings before sharing.</Banner>
      <Banner variant="err">Could not save your changes.</Banner>
      {showBar ? (
        <Banner
          variant="bar"
          role="alert"
          actions={
            <>
              <Button variant="link" onClick={() => setShowBar(false)} style={{ color: 'inherit' }}>Retry save</Button>
              <Button variant="link" onClick={() => setShowBar(false)} style={{ color: 'inherit' }}>Dismiss</Button>
            </>
          }
        >
          Unsaved changes are kept for recovery.
        </Banner>
      ) : (
        <div>
          <Button size="small" onClick={() => setShowBar(true)}>Show recovery bar</Button>
        </div>
      )}
    </div>
  );
}

function ChipDemo() {
  const [tags, setTags] = useState([
    { id: '1', label: 'Urgent', color: '#f4511c' },
    { id: '2', label: 'Review', color: '#5882f8' },
    { id: '3', label: 'Draft', color: '#ffd14d' },
  ]);

  return (
    <div className="demo-row-wrap">
      {tags.map(tag => (
        <Chip
          key={tag.id}
          color={tag.color}
          highlighted={tag.id === '2'}
          removeLabel={`Remove ${tag.label}`}
          onRemove={() => setTags(current => current.filter(item => item.id !== tag.id))}
        >
          {tag.label}
        </Chip>
      ))}
      {tags.length < 3 && (
        <Button
          size="small"
          onClick={() => setTags([
            { id: '1', label: 'Urgent', color: '#f4511c' },
            { id: '2', label: 'Review', color: '#5882f8' },
            { id: '3', label: 'Draft', color: '#ffd14d' },
          ])}
        >
          Restore chips
        </Button>
      )}
    </div>
  );
}

function ContextMenuDemo() {
  const [locked, setLocked] = useState(false);
  const [lastAction, setLastAction] = useState('Right-click the target or pick an action below.');

  const menuItems = (
    <>
      <MenuItem shortcut={['Ctrl', 'C']} onClick={() => setLastAction('Copied item')}>Copy</MenuItem>
      <MenuItem shortcut={['Ctrl', 'D']} onClick={() => setLastAction('Duplicated item')}>Duplicate</MenuItem>
      <MenuCheckboxItem
        checked={locked}
        onCheckedChange={(next) => {
          setLocked(next);
          setLastAction(next ? 'Locked position' : 'Unlocked position');
        }}
      >
        Lock Position
      </MenuCheckboxItem>
      <MenuSubmenu label="Convert to">
        <MenuItem onClick={() => setLastAction('Converted to Document')}>Document</MenuItem>
        <MenuItem onClick={() => setLastAction('Converted to Task list')}>Task list</MenuItem>
      </MenuSubmenu>
      <MenuSeparator />
      <MenuItem danger shortcut={['Del']} onClick={() => setLastAction('Moved to Trash')}>Move to Trash</MenuItem>
      <MenuFooter>Created 12 Nov 2026</MenuFooter>
    </>
  );

  return (
    <div className="demo-stack demo-width-md">
      <ContextMenu menu={menuItems}>
        <div className="demo-context-target">Right-click here to open the floating context menu</div>
      </ContextMenu>
      <MenuSurface ariaLabel="Sample menu">{menuItems}</MenuSurface>
      <p className="mila-hint" role="status">{lastAction}</p>
    </div>
  );
}

function DrawerDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="demo-stack demo-width-md">
      <Drawer open inline ariaLabel="Unsorted notes">
        <DrawerHeader title="Unsorted" />
        <DrawerBody>
          <span className="mila-hint">Drag saved notes onto your board canvas.</span>
        </DrawerBody>
        <DrawerFooter>
          <span className="mila-hint">2 items</span>
          <Button size="small" variant="primary" onClick={() => setOpen(true)}>Open overlay drawer</Button>
        </DrawerFooter>
      </Drawer>
      <Drawer open={open} onClose={() => setOpen(false)} side="right" ariaLabel="Notifications">
        <DrawerHeader title="Notifications" onClose={() => setOpen(false)} />
        <DrawerBody>
          <span className="mila-hint">You have no unread notifications.</span>
        </DrawerBody>
        <DrawerFooter>
          <Button size="small" onClick={() => setOpen(false)}>Close</Button>
        </DrawerFooter>
      </Drawer>
    </div>
  );
}

function KbdDemo() {
  return (
    <div className="demo-stack">
      <div className="demo-row-wrap">
        <Kbd>Ctrl</Kbd>
        <Kbd>Shift</Kbd>
        <Kbd>D</Kbd>
      </div>
      <div className="demo-row-wrap">
        <ShortcutHint keys={['Z', 'or', 'Ctrl', '+']} />
        <ShortcutHint variant="subtle" keys={['Ctrl', 'K']} />
      </div>
    </div>
  );
}

const SLIDES = [
  { title: 'Board layout', caption: 'Card grid overview', color: '#5882f8' },
  { title: 'Color palette', caption: 'Neutral grays and orange accent', color: '#f4511c' },
];

function MediaViewerDemo() {
  const [index, setIndex] = useState(0);
  const [fullOpen, setFullOpen] = useState(false);
  const slide = SLIDES[index];
  const step = (delta: -1 | 1) => setIndex(current => (current + delta + SLIDES.length) % SLIDES.length);

  const artwork = (
    <svg viewBox="0 0 320 150" style={{ width: 'min(100%, 300px)', borderRadius: 6 }} aria-label={slide.title}>
      <rect width="320" height="150" rx="6" fill={slide.color} />
      <circle cx="84" cy="64" r="24" fill="rgba(255,255,255,0.28)" />
      <rect x="128" y="48" width="132" height="14" rx="4" fill="rgba(255,255,255,0.85)" />
      <rect x="128" y="72" width="96" height="10" rx="3" fill="rgba(255,255,255,0.55)" />
    </svg>
  );

  return (
    <div className="demo-stack demo-width-lg">
      <MediaViewer
        open
        inline
        title={slide.title}
        caption={slide.caption}
        canNavigate
        onNavigate={step}
        toolbar={<Button size="small" variant="ghost" style={{ color: '#fff' }} onClick={() => setFullOpen(true)}>Fullscreen</Button>}
      >
        {artwork}
      </MediaViewer>
      <MediaViewer
        open={fullOpen}
        onClose={() => setFullOpen(false)}
        title={slide.title}
        caption={slide.caption}
        canNavigate
        onNavigate={step}
      >
        {artwork}
      </MediaViewer>
    </div>
  );
}

function ModalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>Open modal</Button>
      <Modal open={open} onClose={() => setOpen(false)} ariaLabelledBy="demo-modal-title" size="sm">
        {(requestClose) => (
          <>
            <ModalHeader title="Delete board" titleId="demo-modal-title" onClose={requestClose} />
            <ModalBody>
              <p className="mila-hint" style={{ fontSize: 'var(--mila-text-md)', color: 'var(--mila-text-body)' }}>
                This action moves the board and all its cards to Trash.
              </p>
            </ModalBody>
            <ModalFooter>
              <Button onClick={requestClose}>Cancel</Button>
              <Button variant="danger" onClick={requestClose}>Move to Trash</Button>
            </ModalFooter>
          </>
        )}
      </Modal>
    </>
  );
}

function PopoverDemo() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  return (
    <>
      <Button ref={triggerRef} onClick={() => setOpen(current => !current)}>
        {open ? 'Hide popover' : 'Show popover'}
      </Button>
      <Popover
        open={open}
        onClose={() => setOpen(false)}
        anchorRef={triggerRef}
        placement="bottom-center"
        caret
        ariaLabel="Share options"
      >
        <div className="mila-section" style={{ width: 220 }}>
          <span className="mila-label">Board role</span>
          <span className="mila-hint">Editors can add and arrange items.</span>
          <Button size="small" variant="primary" onClick={() => setOpen(false)}>Done</Button>
        </div>
      </Popover>
    </>
  );
}

const INITIAL_UPLOADS: UploadQueueItem[] = [
  { id: '1', name: 'wireframe-v2.png', status: 'uploading', progress: 64 },
  { id: '2', name: 'brand-notes.pdf', status: 'queued' },
  { id: '3', name: 'large-export.zip', status: 'error', error: 'File exceeds upload limit.' },
];

function ProgressDemo() {
  const [items, setItems] = useState<UploadQueueItem[]>(INITIAL_UPLOADS);
  return (
    <div className="demo-stack demo-width-md">
      <Progress value={64} label="Upload progress" />
      <Progress indeterminate label="Processing" />
      {items.length > 0 ? (
        <UploadQueue
          inline
          items={items}
          onRetry={id => setItems(current => current.map(item => item.id === id ? { ...item, status: 'uploading', progress: 30, error: undefined } : item))}
          onCancel={id => setItems(current => current.filter(item => item.id !== id))}
          onDismiss={() => setItems([])}
        />
      ) : (
        <div>
          <Button size="small" onClick={() => setItems(INITIAL_UPLOADS)}>Reset queue</Button>
        </div>
      )}
    </div>
  );
}

const SEARCH_GROUPS: SearchGroup[] = [
  {
    id: 'board-1',
    title: 'Product Roadmap',
    meta: '4 cards · 2 matches',
    color: '#5882f8',
    matches: [
      { id: 'm1', label: 'Q4 Launch Plan', snippet: 'Share the public board link before Friday.' },
      { id: 'm2', label: 'Design tokens', snippet: 'Neutral gray palette and focus ring tokens.' },
    ],
  },
  {
    id: 'board-2',
    title: 'Brand Guidelines',
    meta: '9 cards',
    color: '#f4511c',
    matches: [
      { id: 'm3', label: 'Typography scale', snippet: 'Inter UI text with Georgia headings.' },
    ],
  },
];

function SearchPaletteDemo() {
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState('Type to filter or press Arrow keys and Enter.');
  const trimmed = query.trim().toLowerCase();

  const filtered = SEARCH_GROUPS.map<SearchGroup | null>((group) => {
    const matches = (group.matches || []).filter(
      match => !trimmed
        || match.label.toLowerCase().includes(trimmed)
        || (match.snippet || '').toLowerCase().includes(trimmed),
    );
    const groupMatch = !trimmed || group.title.toLowerCase().includes(trimmed);
    return groupMatch || matches.length > 0 ? { ...group, matches } : null;
  }).filter((item): item is SearchGroup => item !== null);

  return (
    <div className="demo-stack demo-width-lg">
      <SearchPalette
        inline
        query={query}
        onQueryChange={setQuery}
        groups={filtered}
        statusLabel={trimmed ? `${filtered.length} boards` : 'Recently viewed'}
        onSelect={(group, match) => setPicked(match ? `Selected match: ${match.label}` : `Opened board: ${group.title}`)}
      />
      <p className="mila-hint" role="status">{picked}</p>
    </div>
  );
}

function SpinnerDemo() {
  return (
    <div className="demo-row-wrap">
      <Spinner size="sm" label="Loading small" />
      <Spinner size="md" label="Loading medium" />
      <Spinner size="lg" label="Loading large" />
      <Button disabled>
        <Spinner size="sm" />
        Saving...
      </Button>
    </div>
  );
}

function ToastDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="demo-stack demo-width-lg">
      <Toast
        open
        inline
        message="Board link ready."
        copyValue="https://milaboard.org/home"
      />
      <div>
        <Button size="small" onClick={() => setOpen(true)}>Show floating toast</Button>
      </div>
      <Toast
        open={open}
        message="Saved to Home."
        actionLabel="Undo"
        onAction={() => setOpen(false)}
        onDismiss={() => setOpen(false)}
      />
    </div>
  );
}

function TooltipDemo() {
  return (
    <div className="demo-row-wrap">
      <Tooltip content="Search all boards (Ctrl + F)">
        <Button>Hover or focus me</Button>
      </Tooltip>
      <Tooltip content="Zoom to fit all cards" delay={120}>
        <Button variant="ghost">Fit board</Button>
      </Tooltip>
    </div>
  );
}

export const overlayEntries: ComponentEntry[] = [
  {
    slug: 'account-menu',
    name: 'Account menu',
    category: 'Overlays & Menus',
    description: 'Show signed-in user details, quick links, and avatar controls.',
    keywords: ['profile', 'user', 'photo', 'logout'],
    exports: ['AccountMenu'],
    cssClasses: ['.mila-account-menu', '.mila-account-profile', '.mila-account-links', '.mila-account-photo-tools'],
    tokens: ['--mila-menu-bg', '--mila-link-title', '--mila-ctx-shadow'],
    galleryPreview: (
      <div className="mila-account-menu gallery-account">
        <div className="mila-account-profile" style={{ padding: 14 }}>
          <div className="mila-account-identity">
            <div className="mila-account-name" style={{ fontSize: 14 }}>Ava Lin</div>
            <div className="mila-account-email">ava@milaboard.org</div>
          </div>
          <span className="mila-avatar mila-avatar-md" style={{ background: 'var(--mila-tool-blue)' }}>AL</span>
        </div>
      </div>
    ),
    Demo: AccountMenuDemo,
    usageCode: `<AccountMenu\n  name="Ava Lin"\n  email="ava@milaboard.org"\n  actions={[{ label: 'Settings', onClick: openSettings }]}\n  onUploadPhoto={handleUpload}\n/>`,
    code: `import { useState } from 'react';
import { AccountMenu } from '@the-board-foundation/milaboard-design/react';

export default function AccountMenuExample() {
  const [hasPhoto, setHasPhoto] = useState(false);
  const [status, setStatus] = useState('');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 340 }}>
      <AccountMenu
        name="Ava Lin"
        email="ava@milaboard.org"
        hasPhoto={hasPhoto}
        actions={[
          { label: 'Settings', onClick: () => setStatus('Opened settings.') },
          { label: 'Log out', onClick: () => setStatus('Signed out.') },
        ]}
        onUploadPhoto={(file) => {
          setHasPhoto(true);
          setStatus(\`Selected photo: \${file.name}\`);
        }}
        onRemovePhoto={() => {
          setHasPhoto(false);
          setStatus('Photo removed.');
        }}
      />
      {status && <p className="mila-hint" role="status">{status}</p>}
    </div>
  );
}`,
    usage: 'Pass floating to anchor to the top-right corner of the viewport, or embed inline inside a popover.',
    accessibility: 'Uses role="dialog" and dismisses on Escape or outside clicks when floating.',
    props: [
      { name: 'name', type: 'string', description: 'Display name for the account.' },
      { name: 'email', type: 'string', description: 'Optional account email.' },
      { name: 'actions', type: 'readonly AccountAction[]', defaultValue: '[]', description: 'Action links shown below identity.' },
      { name: 'floating', type: 'boolean', defaultValue: 'false', description: 'Positions the menu fixed at top right.' },
      { name: 'onUploadPhoto', type: '(file: File) => void', description: 'Enables the upload photo button.' },
    ],
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    category: 'Feedback & Data',
    description: 'Display a user photo, emoji, or deterministic initials.',
    keywords: ['profile', 'initials', 'user', 'member'],
    exports: ['Avatar'],
    cssClasses: ['.mila-avatar', '.mila-avatar-sm', '.mila-avatar-md', '.mila-avatar-lg', '.mila-avatar-xl'],
    tokens: ['--mila-tool-blue', '--mila-tool-pink', '--mila-tool-green'],
    galleryPreview: (
      <div className="demo-row-wrap">
        <span className="mila-avatar mila-avatar-md"><img src={SAMPLE_AVATAR_SRC} alt="" /></span>
        <span className="mila-avatar mila-avatar-md" style={{ background: 'var(--mila-tool-pink)' }}><span className="mila-avatar-initials">MR</span></span>
        <span className="mila-avatar mila-avatar-lg" style={{ background: 'var(--mila-tool-green)' }}><span className="mila-avatar-initials">ST</span></span>
      </div>
    ),
    Demo: AvatarDemo,
    usageCode: `<Avatar name="Ava Lin" src={avatarUrl} size="md" />\n<Avatar name="Studio Team" color="var(--mila-tool-green)" size="lg" />`,
    code: `import { Avatar } from '@the-board-foundation/milaboard-design/react';

const AVATAR_SRC =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><rect width='40' height='40' rx='20' fill='%235882f8'/><circle cx='20' cy='15' r='6.5' fill='%23ffffff'/><path d='M9 34c1.6-6.2 5.8-9.5 11-9.5s9.4 3.3 11 9.5' fill='%23ffffff'/></svg>";

export default function AvatarExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
      <Avatar size="sm" name="Ava Lin" src={AVATAR_SRC} />
      <Avatar size="md" name="Marcus Reed" />
      <Avatar size="lg" emoji="🎨" color="var(--mila-tool-blue)" name="Palette" />
      <Avatar size="xl" name="Studio Team" color="var(--mila-tool-green)" />
    </div>
  );
}`,
    cssExample: `<div class="mila-avatar mila-avatar-md" style="background: var(--mila-tool-blue);">AL</div>`,
    usage: 'Falls back to initials if src fails to load or is omitted.',
    accessibility: 'Uses role="img" with an accessible alt or name label.',
    props: [
      { name: 'name', type: 'string', description: 'Full name used for initials and accessible label.' },
      { name: 'src', type: 'string | null', description: 'Optional image URL.' },
      { name: 'emoji', type: 'string', description: 'Optional emoji shown instead of initials.' },
      { name: 'size', type: `'sm' | 'md' | 'lg' | 'xl'`, defaultValue: `'md'`, description: 'Avatar dimensions.' },
    ],
  },
  {
    slug: 'badge',
    name: 'Badge',
    category: 'Feedback & Data',
    description: 'Show a short label or status.',
    keywords: ['tag', 'status', 'pill'],
    exports: ['Badge'],
    cssClasses: ['.mila-badge', '.mila-badge-accent', '.mila-badge-ok', '.mila-badge-warn', '.mila-badge-err'],
    tokens: ['--mila-surface-raised', '--mila-ok-bg', '--mila-warn-bg', '--mila-err-bg'],
    galleryPreview: (
      <>
        <span className="mila-badge">Draft</span>
        <span className="mila-badge mila-badge-ok">Active</span>
        <span className="mila-badge mila-badge-err">Error</span>
      </>
    ),
    Demo: BadgeDemo,
    usageCode: `<Badge>Draft</Badge>\n<Badge variant="accent">New</Badge>\n<Badge variant="ok">Active</Badge>\n<Badge variant="warn">Pending</Badge>\n<Badge variant="err">Failed</Badge>`,
    code: `import { Badge } from '@the-board-foundation/milaboard-design/react';

export default function BadgeExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      <Badge>Draft</Badge>
      <Badge variant="accent">New</Badge>
      <Badge variant="ok">Active</Badge>
      <Badge variant="warn">Pending</Badge>
      <Badge variant="err">Failed</Badge>
    </div>
  );
}`,
    cssExample: `<span class="mila-badge mila-badge-ok">Active</span>`,
    usage: 'Always communicate meaning in the badge text, not by color alone.',
    props: [
      { name: 'variant', type: `'default' | 'accent' | 'ok' | 'warn' | 'err'`, defaultValue: `'default'`, description: 'Color variant.' },
    ],
  },
  {
    slug: 'banner',
    name: 'Banner',
    category: 'Feedback & Data',
    description: 'Show feedback, warnings, or recovery actions in context.',
    keywords: ['alert', 'notice', 'recovery', 'status'],
    exports: ['Banner'],
    cssClasses: ['.mila-banner', '.mila-banner-ok', '.mila-banner-warn', '.mila-banner-err', '.mila-banner-bar'],
    tokens: ['--mila-ok-bg', '--mila-warn-bg', '--mila-err-bg', '--mila-ink'],
    galleryPreview: <span className="mila-banner mila-banner-ok">Your changes have been saved.</span>,
    Demo: BannerDemo,
    usageCode: `<Banner variant="ok">Your changes have been saved.</Banner>\n<Banner variant="bar" actions={<Button variant="link">Retry</Button>}>Unsaved changes.</Banner>`,
    code: `import { useState } from 'react';
import { Banner, Button } from '@the-board-foundation/milaboard-design/react';

export default function BannerExample() {
  const [showBar, setShowBar] = useState(true);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 460 }}>
      <Banner variant="ok">Your changes have been saved.</Banner>
      <Banner variant="warn">Review your settings before sharing.</Banner>
      <Banner variant="err">Could not save your changes.</Banner>
      {showBar ? (
        <Banner
          variant="bar"
          role="alert"
          actions={
            <Button variant="link" onClick={() => setShowBar(false)} style={{ color: 'inherit' }}>
              Dismiss
            </Button>
          }
        >
          Unsaved changes are kept for recovery.
        </Banner>
      ) : (
        <div>
          <Button size="small" onClick={() => setShowBar(true)}>Show recovery bar</Button>
        </div>
      )}
    </div>
  );
}`,
    cssExample: `<div class="mila-banner mila-banner-ok">Your changes have been saved.</div>`,
    usage: 'Use ok, warn, or err inside forms, and bar for full-width workspace recovery alerts.',
    accessibility: 'Add role="alert" or role="status" for dynamically inserted banners.',
    props: [
      { name: 'variant', type: `'default' | 'ok' | 'warn' | 'err' | 'bar'`, defaultValue: `'default'`, description: 'Semantic tone or full-width bar style.' },
      { name: 'actions', type: 'ReactNode', description: 'Optional action links rendered on the right.' },
    ],
  },
  {
    slug: 'chip',
    name: 'Chip',
    category: 'Feedback & Data',
    description: 'Show a colored label chip with automatic text contrast.',
    keywords: ['label', 'tag', 'pill', 'color'],
    exports: ['Chip', 'getContrastForeground'],
    cssClasses: ['.mila-chip', '.mila-chip-highlighted', '.mila-chip-remove'],
    tokens: ['--mila-surface-raised', '--mila-highlight'],
    galleryPreview: (
      <>
        <span className="mila-chip" style={{ background: '#f4511c', color: '#ffffff' }}>Urgent</span>
        <span className="mila-chip" style={{ background: '#5882f8', color: '#ffffff' }}>Review</span>
        <span className="mila-chip" style={{ background: '#ffd14d', color: '#323b4a' }}>Draft</span>
      </>
    ),
    Demo: ChipDemo,
    usageCode: `<Chip color="#f4511c" onRemove={handleRemove}>Urgent</Chip>`,
    code: `import { useState } from 'react';
import { Button, Chip } from '@the-board-foundation/milaboard-design/react';

const INITIAL_TAGS = [
  { id: '1', label: 'Urgent', color: '#f4511c' },
  { id: '2', label: 'Review', color: '#5882f8' },
  { id: '3', label: 'Draft', color: '#ffd14d' },
];

export default function ChipExample() {
  const [tags, setTags] = useState(INITIAL_TAGS);

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      {tags.map((tag) => (
        <Chip
          key={tag.id}
          color={tag.color}
          highlighted={tag.id === '2'}
          removeLabel={\`Remove \${tag.label}\`}
          onRemove={() => setTags((current) => current.filter((item) => item.id !== tag.id))}
        >
          {tag.label}
        </Chip>
      ))}
      {tags.length < 3 && (
        <Button size="small" onClick={() => setTags(INITIAL_TAGS)}>Restore chips</Button>
      )}
    </div>
  );
}`,
    usage: 'Automatically chooses light or dark text from any hex background using Milaboard luminance thresholds.',
    props: [
      { name: 'color', type: 'string', description: 'Optional hex background color.' },
      { name: 'highlighted', type: 'boolean', defaultValue: 'false', description: 'Highlights chip as a search match.' },
      { name: 'onRemove', type: '() => void', description: 'Adds a dismiss button when provided.' },
    ],
  },
  {
    slug: 'context-menu',
    name: 'Context menu',
    category: 'Overlays & Menus',
    description: 'Show keyboard-accessible actions, checkboxes, and submenus.',
    keywords: ['menu', 'dropdown', 'submenu', 'right-click'],
    exports: ['ContextMenu', 'MenuSurface', 'MenuItem', 'MenuCheckboxItem', 'MenuSeparator', 'MenuSubmenu', 'MenuFooter', 'focusFirstMenuControl', 'handleContextMenuKeyDown'],
    cssClasses: ['.mila-menu', '.mila-menu-item', '.mila-menu-item-danger', '.mila-menu-separator', '.mila-menu-footer'],
    tokens: ['--mila-menu-bg', '--mila-row-hover', '--mila-danger-text'],
    galleryPreview: (
      <div className="mila-menu gallery-menu">
        <span className="mila-menu-item">Copy <span className="mila-menu-item-shortcut"><span className="mila-kbd mila-kbd-subtle">Ctrl</span><span className="mila-kbd mila-kbd-subtle">C</span></span></span>
        <span className="mila-menu-item">Duplicate</span>
        <span className="mila-menu-separator" />
        <span className="mila-menu-item mila-menu-item-danger">Move to Trash</span>
      </div>
    ),
    Demo: ContextMenuDemo,
    usageCode: `<ContextMenu\n  menu={\n    <>\n      <MenuItem shortcut={['Ctrl', 'C']} onClick={onCopy}>Copy</MenuItem>\n      <MenuSubmenu label="Convert to">\n        <MenuItem onClick={onConvert}>Document</MenuItem>\n      </MenuSubmenu>\n      <MenuSeparator />\n      <MenuItem danger onClick={onDelete}>Move to Trash</MenuItem>\n    </>\n  }\n>\n  <div>Right-click target</div>\n</ContextMenu>`,
    code: `import { useState } from 'react';
import {
  ContextMenu,
  MenuCheckboxItem,
  MenuFooter,
  MenuItem,
  MenuSeparator,
  MenuSubmenu,
} from '@the-board-foundation/milaboard-design/react';

export default function ContextMenuExample() {
  const [locked, setLocked] = useState(false);
  const [action, setAction] = useState('Right-click the box below.');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 340 }}>
      <ContextMenu
        menu={
          <>
            <MenuItem shortcut={['Ctrl', 'C']} onClick={() => setAction('Copied item')}>Copy</MenuItem>
            <MenuCheckboxItem checked={locked} onCheckedChange={setLocked}>
              Lock Position
            </MenuCheckboxItem>
            <MenuSubmenu label="Convert to">
              <MenuItem onClick={() => setAction('Converted to Document')}>Document</MenuItem>
              <MenuItem onClick={() => setAction('Converted to Task list')}>Task list</MenuItem>
            </MenuSubmenu>
            <MenuSeparator />
            <MenuItem danger shortcut={['Del']} onClick={() => setAction('Moved to Trash')}>
              Move to Trash
            </MenuItem>
            <MenuFooter>Created 12 Nov 2026</MenuFooter>
          </>
        }
      >
        <div style={{ padding: 20, border: '1px dashed var(--mila-edge)', borderRadius: 6, textAlign: 'center' }}>
          Right-click here to open the context menu
        </div>
      </ContextMenu>
      <p className="mila-hint" role="status">{action}</p>
    </div>
  );
}`,
    usage: 'Use ContextMenu to wrap a right-click surface or MenuSurface directly inside a positioned container.',
    accessibility: 'Supports ArrowUp, ArrowDown, ArrowRight, ArrowLeft, Home, End, and Escape keyboard navigation.',
    props: [
      { name: 'menu', type: 'ReactNode', description: 'Menu items rendered when ContextMenu opens.' },
      { name: 'shortcut', type: 'readonly string[] | ReactNode', description: 'Key badges rendered on MenuItem.' },
      { name: 'checked', type: 'boolean', description: 'Check state on MenuCheckboxItem.' },
      { name: 'danger', type: 'boolean', defaultValue: 'false', description: 'Applies destructive text styling on MenuItem.' },
    ],
  },
  {
    slug: 'drawer',
    name: 'Drawer',
    category: 'Overlays & Menus',
    description: 'Slide in a side panel for unsorted items, notifications, or notes.',
    keywords: ['panel', 'sidebar', 'drawer', 'sheet'],
    exports: ['Drawer', 'DrawerHeader', 'DrawerBody', 'DrawerFooter'],
    cssClasses: ['.mila-drawer-backdrop', '.mila-drawer', '.mila-drawer-left', '.mila-drawer-right', '.mila-drawer-inline'],
    tokens: ['--mila-surface', '--mila-divider', '--mila-ctx-shadow'],
    galleryPreview: (
      <div className="mila-drawer mila-drawer-inline" style={{ width: 200 }}>
        <div className="mila-drawer-header" style={{ padding: '8px 10px' }}><span className="mila-title" style={{ fontSize: 13 }}>Unsorted</span></div>
        <div className="mila-drawer-body" style={{ padding: '8px 10px', fontSize: 11 }}>Saved notes</div>
      </div>
    ),
    Demo: DrawerDemo,
    usageCode: `<Drawer open={open} onClose={() => setOpen(false)} side="right" ariaLabel="Notifications">\n  <DrawerHeader title="Notifications" onClose={() => setOpen(false)} />\n  <DrawerBody>...</DrawerBody>\n</Drawer>`,
    code: `import { useState } from 'react';
import {
  Button,
  Drawer,
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
} from '@the-board-foundation/milaboard-design/react';

export default function DrawerExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>Open notifications</Button>
      <Drawer open={open} onClose={() => setOpen(false)} side="right" ariaLabel="Notifications">
        <DrawerHeader title="Notifications" onClose={() => setOpen(false)} />
        <DrawerBody>
          <span className="mila-hint">You have no unread notifications.</span>
        </DrawerBody>
        <DrawerFooter>
          <Button size="small" onClick={() => setOpen(false)}>Close</Button>
        </DrawerFooter>
      </Drawer>
    </>
  );
}`,
    usage: 'Use side="left" or side="right" for docked overlays, or inline when embedding a panel inside layout frames.',
    accessibility: 'Closes on Escape and backdrop click when used as an overlay.',
    props: [
      { name: 'open', type: 'boolean', description: 'Shows or hides the drawer.' },
      { name: 'side', type: `'left' | 'right'`, defaultValue: `'right'`, description: 'Edge from which the drawer enters.' },
      { name: 'inline', type: 'boolean', defaultValue: 'false', description: 'Renders inline without backdrop or portal.' },
      { name: 'onClose', type: '() => void', description: 'Called on Escape or backdrop click.' },
    ],
  },
  {
    slug: 'kbd',
    name: 'Keyboard key',
    category: 'Feedback & Data',
    description: 'Display single keys and multi-key shortcut sequences.',
    keywords: ['shortcut', 'hotkey', 'key'],
    exports: ['Kbd', 'ShortcutHint'],
    cssClasses: ['.mila-kbd', '.mila-kbd-subtle', '.mila-shortcut-hint'],
    tokens: ['--mila-kbd-bg', '--mila-ctx-kbd-bg', '--mila-edge'],
    galleryPreview: (
      <span className="mila-shortcut-hint">
        <span className="mila-kbd">Ctrl</span>
        <span className="mila-kbd">K</span>
      </span>
    ),
    Demo: KbdDemo,
    usageCode: `<Kbd>Ctrl</Kbd>\n<ShortcutHint keys={['Z', 'or', 'Ctrl', '+']} />`,
    code: `import { Kbd, ShortcutHint } from '@the-board-foundation/milaboard-design/react';

export default function KbdExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <Kbd>Ctrl</Kbd>
        <Kbd>Shift</Kbd>
        <Kbd>D</Kbd>
      </div>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <ShortcutHint keys={['Z', 'or', 'Ctrl', '+']} />
        <ShortcutHint variant="subtle" keys={['Ctrl', 'K']} />
      </div>
    </div>
  );
}`,
    usage: 'Use Kbd for standalone keys and ShortcutHint for sequences. Pass variant="subtle" inside menus.',
    props: [
      { name: 'variant', type: `'default' | 'subtle'`, defaultValue: `'default'`, description: 'Bordered or flat menu badge style.' },
      { name: 'keys', type: 'readonly string[]', description: 'Key labels; the string "or" renders as plain separator text.' },
    ],
  },
  {
    slug: 'media-viewer',
    name: 'Media viewer',
    category: 'Overlays & Menus',
    description: 'Inspect images or previews in a fullscreen or inline lightbox.',
    keywords: ['lightbox', 'image', 'preview', 'modal'],
    exports: ['MediaViewer', 'MediaNavigation'],
    cssClasses: ['.mila-media-viewer', '.mila-media-stage', '.mila-media-toolbar', '.mila-media-nav'],
    tokens: ['--mila-z-modal', '--mila-accent'],
    galleryPreview: (
      <div className="mila-media-viewer mila-media-viewer-inline gallery-media-viewer">
        <span className="mila-media-close">×</span>
        <div className="mila-media-stage">
          <svg viewBox="0 0 180 80" width="144" height="64" aria-hidden="true">
            <rect width="180" height="80" rx="4" fill="#3a424d" />
            <rect x="14" y="14" width="66" height="52" rx="3" fill="#ffffff" />
            <rect x="20" y="20" width="32" height="6" rx="2" fill="#f4511c" />
            <rect x="20" y="32" width="52" height="5" rx="2" fill="#cfd4da" />
            <rect x="20" y="42" width="42" height="5" rx="2" fill="#e2e5e9" />
            <rect x="92" y="14" width="74" height="24" rx="3" fill="#ffffff" />
            <rect x="92" y="44" width="74" height="22" rx="3" fill="#5882f8" />
          </svg>
        </div>
        <div className="mila-media-toolbar">
          <span>Board layout</span>
          <span className="mila-media-nav">
            <span className="mila-media-nav-btn">‹</span>
            <span className="mila-media-nav-btn">›</span>
          </span>
        </div>
      </div>
    ),
    Demo: MediaViewerDemo,
    usageCode: `<MediaViewer\n  open={open}\n  onClose={() => setOpen(false)}\n  src={url}\n  alt={title}\n  canNavigate\n  onNavigate={step}\n/>`,
    code: `import { useState } from 'react';
import { Button, MediaViewer } from '@the-board-foundation/milaboard-design/react';

const SLIDES = [
  { title: 'Board layout', caption: 'Card grid overview', color: '#5882f8' },
  { title: 'Color palette', caption: 'Neutral grays and orange accent', color: '#f4511c' },
];

export default function MediaViewerExample() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const slide = SLIDES[index];
  const step = (delta: -1 | 1) => setIndex((current) => (current + delta + SLIDES.length) % SLIDES.length);

  return (
    <>
      <MediaViewer
        open
        inline
        title={slide.title}
        caption={slide.caption}
        canNavigate
        onNavigate={step}
        toolbar={<Button size="small" variant="ghost" style={{ color: '#fff' }} onClick={() => setOpen(true)}>Fullscreen</Button>}
      >
        <div style={{ width: 260, height: 120, borderRadius: 6, background: slide.color }} />
      </MediaViewer>
      <MediaViewer
        open={open}
        onClose={() => setOpen(false)}
        title={slide.title}
        caption={slide.caption}
        canNavigate
        onNavigate={step}
      >
        <div style={{ width: 320, height: 180, borderRadius: 8, background: slide.color }} />
      </MediaViewer>
    </>
  );
}`,
    usage: 'Pass src for simple images or children for custom PDF and crop previews. Enable canNavigate for previous/next arrows.',
    accessibility: 'Supports Escape to close and Left/Right arrows to step through slides when fullscreen.',
    props: [
      { name: 'open', type: 'boolean', description: 'Controls visibility.' },
      { name: 'src', type: 'string', description: 'Image URL shown when children are not provided.' },
      { name: 'canNavigate', type: 'boolean', defaultValue: 'false', description: 'Shows previous/next controls in toolbar.' },
      { name: 'inline', type: 'boolean', defaultValue: 'false', description: 'Renders inside the flow instead of fullscreen portal.' },
      { name: 'onNavigate', type: '(delta: -1 | 1) => void', description: 'Called when navigating backward or forward.' },
    ],
  },
  {
    slug: 'modal',
    name: 'Modal',
    category: 'Overlays & Menus',
    description: 'Display a focus-trapped dialog over the current workspace.',
    keywords: ['dialog', 'overlay', 'confirm'],
    exports: ['Modal', 'ModalHeader', 'ModalBody', 'ModalFooter'],
    cssClasses: ['.mila-modal-backdrop', '.mila-modal', '.mila-modal-header', '.mila-modal-body', '.mila-modal-footer'],
    tokens: ['--mila-scrim', '--mila-surface', '--mila-shadow-modal'],
    galleryPreview: (
      <div className="gallery-modal-scrim">
        <div className="mila-panel gallery-modal">
          <div className="mila-modal-header" style={{ padding: '7px 10px' }}>
            <span className="mila-title" style={{ fontSize: 12 }}>Delete board</span>
            <span style={{ fontSize: 13, color: 'var(--mila-text-muted)', lineHeight: 1 }}>×</span>
          </div>
          <div className="mila-section" style={{ padding: '8px 10px' }}>
            <span className="mila-hint">Move this board to Trash?</span>
          </div>
          <div className="mila-modal-footer" style={{ padding: '6px 10px', gap: 6 }}>
            <span className="mila-btn mila-btn-secondary mila-btn-sm">Cancel</span>
            <span className="mila-btn mila-btn-danger mila-btn-sm">Delete</span>
          </div>
        </div>
      </div>
    ),
    Demo: ModalDemo,
    usageCode: `<Modal open={open} onClose={() => setOpen(false)} ariaLabelledBy="modal-title">\n  {(requestClose) => (\n    <>\n      <ModalHeader title="Delete board" titleId="modal-title" onClose={requestClose} />\n      <ModalBody>Confirm action.</ModalBody>\n      <ModalFooter>\n        <Button onClick={requestClose}>Cancel</Button>\n        <Button variant="danger" onClick={requestClose}>Delete</Button>\n      </ModalFooter>\n    </>\n  )}\n</Modal>`,
    code: `import { useState } from 'react';
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from '@the-board-foundation/milaboard-design/react';

export default function ModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>Open modal</Button>
      <Modal open={open} onClose={() => setOpen(false)} ariaLabelledBy="delete-board-title" size="sm">
        {(requestClose) => (
          <>
            <ModalHeader title="Delete board" titleId="delete-board-title" onClose={requestClose} />
            <ModalBody>
              <p className="mila-hint">This action moves the board and all its cards to Trash.</p>
            </ModalBody>
            <ModalFooter>
              <Button onClick={requestClose}>Cancel</Button>
              <Button variant="danger" onClick={requestClose}>Move to Trash</Button>
            </ModalFooter>
          </>
        )}
      </Modal>
    </>
  );
}`,
    usage: 'Dims the viewport behind the dialog with --mila-scrim by default (dimBackdrop) and elevates the dialog with --mila-shadow-modal. Pass a render function to trigger exit animations via requestClose from inner buttons.',
    accessibility: 'Traps Tab focus inside visible controls, restores prior focus on close, and closes on Escape unless closeOnEscape is false.',
    props: [
      { name: 'open', type: 'boolean', description: 'Controls dialog visibility.' },
      { name: 'size', type: `'sm' | 'md' | 'lg'`, defaultValue: `'md'`, description: 'Maximum dialog width (420px, 560px, or 820px).' },
      { name: 'dimBackdrop', type: 'boolean', defaultValue: 'true', description: 'Applies a dimmed backdrop scrim behind the dialog.' },
      { name: 'layer', type: `'modal' | 'popover' | 'menu'`, defaultValue: `'modal'`, description: 'Stacking z-index token.' },
      { name: 'onClose', type: '() => void', description: 'Called when dialog closes.' },
    ],
  },
  {
    slug: 'popover',
    name: 'Popover',
    category: 'Overlays & Menus',
    description: 'Show a floating dialog anchored to a trigger control.',
    keywords: ['floating', 'overlay', 'anchor', 'caret'],
    exports: ['Popover', 'usePopupPosition'],
    cssClasses: ['.mila-popover', '.mila-popover-caret'],
    tokens: ['--mila-menu-bg', '--mila-edge', '--mila-ctx-shadow'],
    galleryPreview: (
      <div className="mila-popover gallery-popover">
        <span className="mila-popover-caret" />
        <span className="mila-hint">Share options</span>
      </div>
    ),
    Demo: PopoverDemo,
    usageCode: `<Popover open={open} onClose={() => setOpen(false)} anchorRef={triggerRef} caret>\n  <div className="mila-section">Popover content</div>\n</Popover>`,
    code: `import { useRef, useState } from 'react';
import { Button, Popover } from '@the-board-foundation/milaboard-design/react';

export default function PopoverExample() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <>
      <Button ref={triggerRef} onClick={() => setOpen((current) => !current)}>
        {open ? 'Hide popover' : 'Show popover'}
      </Button>
      <Popover
        open={open}
        onClose={() => setOpen(false)}
        anchorRef={triggerRef}
        placement="bottom-center"
        caret
        ariaLabel="Share options"
      >
        <div className="mila-section" style={{ width: 220 }}>
          <span className="mila-label">Board role</span>
          <span className="mila-hint">Editors can add and arrange items.</span>
          <Button size="small" variant="primary" onClick={() => setOpen(false)}>Done</Button>
        </div>
      </Popover>
    </>
  );
}`,
    usage: 'Automatically flips and clamps inside viewport edges and updates caret direction via data-side.',
    accessibility: 'Closes on Escape and pointer presses outside the popover and anchor.',
    props: [
      { name: 'open', type: 'boolean', description: 'Controls visibility.' },
      { name: 'anchorRef', type: 'RefObject<HTMLElement | null>', description: 'Element to anchor against.' },
      { name: 'placement', type: 'PopupPlacement', defaultValue: `'bottom-center'`, description: 'Preferred side and alignment.' },
      { name: 'caret', type: 'boolean', defaultValue: 'false', description: 'Renders a directional pointer arrow.' },
      { name: 'onClose', type: '() => void', description: 'Called on outside click or Escape.' },
    ],
  },
  {
    slug: 'progress',
    name: 'Progress',
    category: 'Feedback & Data',
    description: 'Track determinate progress and multi-file upload queues.',
    keywords: ['upload', 'progress', 'bar', 'queue'],
    exports: ['Progress', 'UploadQueue'],
    cssClasses: ['.mila-progress', '.mila-progress-bar', '.mila-upload-queue', '.mila-upload-list'],
    tokens: ['--mila-accent', '--mila-surface-raised', '--mila-err-text'],
    galleryPreview: (
      <div style={{ width: 190, display: 'grid', gap: 8 }}>
        <div className="mila-progress"><div className="mila-progress-bar" style={{ width: '64%' }} /></div>
        <span className="mila-hint">Uploading 64%</span>
      </div>
    ),
    Demo: ProgressDemo,
    usageCode: `<Progress value={64} label="Upload progress" />\n<UploadQueue items={uploads} onRetry={retryUpload} onCancel={cancelUpload} />`,
    code: `import { useState } from 'react';
import { Button, Progress, UploadQueue, type UploadQueueItem } from '@the-board-foundation/milaboard-design/react';

const INITIAL_UPLOADS: UploadQueueItem[] = [
  { id: '1', name: 'wireframe-v2.png', status: 'uploading', progress: 64 },
  { id: '2', name: 'brand-notes.pdf', status: 'queued' },
  { id: '3', name: 'large-export.zip', status: 'error', error: 'File exceeds upload limit.' },
];

export default function ProgressExample() {
  const [items, setItems] = useState<UploadQueueItem[]>(INITIAL_UPLOADS);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 340 }}>
      <Progress value={64} label="Upload progress" />
      <Progress indeterminate label="Processing" />
      {items.length > 0 ? (
        <UploadQueue
          inline
          items={items}
          onRetry={(id) =>
            setItems((current) =>
              current.map((item) => (item.id === id ? { ...item, status: 'uploading', progress: 30, error: undefined } : item)),
            )
          }
          onCancel={(id) => setItems((current) => current.filter((item) => item.id !== id))}
          onDismiss={() => setItems([])}
        />
      ) : (
        <Button size="small" onClick={() => setItems(INITIAL_UPLOADS)}>Reset queue</Button>
      )}
    </div>
  );
}`,
    usage: 'Use Progress for single progress bars and UploadQueue for concurrent file uploads with retry and cancel actions.',
    accessibility: 'Uses role="progressbar" with aria-valuemin, aria-valuemax, and aria-valuenow.',
    props: [
      { name: 'value', type: 'number | null', defaultValue: '0', description: 'Current progress value, or null for indeterminate.' },
      { name: 'indeterminate', type: 'boolean', defaultValue: 'false', description: 'Shows sliding animation.' },
      { name: 'items', type: 'readonly UploadQueueItem[]', description: 'Active upload queue entries.' },
    ],
  },
  {
    slug: 'search-palette',
    name: 'Search palette',
    category: 'Overlays & Menus',
    description: 'Find boards and cards quickly with keyboard navigation.',
    keywords: ['command', 'find', 'filter', 'combobox'],
    exports: ['SearchPalette'],
    cssClasses: ['.mila-search-palette', '.mila-search-results', '.mila-search-group-btn', '.mila-search-match-btn'],
    tokens: ['--mila-menu-bg', '--mila-row-hover', '--mila-surface-raised'],
    galleryPreview: (
      <div className="mila-search-palette gallery-search">
        <div className="mila-search-header" style={{ padding: 7 }}>
          <div className="mila-input gallery-search-input">
            <span className="gallery-ellipsis">Search boards &amp; cards...</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </div>
        </div>
        <div className="mila-search-status" style={{ minHeight: 20, padding: '0 8px', fontSize: 10 }}>2 boards matched</div>
        <div className="gallery-search-list">
          <div className="gallery-search-row">
            <span className="mila-board-tile mila-board-tile-sm" style={{ background: '#5882f8' }} />
            <span>Product Roadmap</span>
          </div>
          <div className="gallery-search-match">Q4 Launch Plan</div>
          <div className="gallery-search-row">
            <span className="mila-board-tile mila-board-tile-sm" style={{ background: '#f4511c' }} />
            <span>Brand Guidelines</span>
          </div>
        </div>
      </div>
    ),
    Demo: SearchPaletteDemo,
    usageCode: `<SearchPalette\n  inline\n  query={query}\n  onQueryChange={setQuery}\n  groups={groups}\n  onSelect={(group, match) => openResult(group, match)}\n/>`,
    code: `import { useState } from 'react';
import { SearchPalette, type SearchGroup } from '@the-board-foundation/milaboard-design/react';

const GROUPS: SearchGroup[] = [
  {
    id: 'board-1',
    title: 'Product Roadmap',
    meta: '4 cards',
    color: '#5882f8',
    matches: [{ id: 'm1', label: 'Q4 Launch Plan', snippet: 'Share public board link.' }],
  },
  {
    id: 'board-2',
    title: 'Brand Guidelines',
    meta: '9 cards',
    color: '#f4511c',
    matches: [{ id: 'm2', label: 'Typography scale', snippet: 'Inter UI and Georgia.' }],
  },
];

export default function SearchPaletteExample() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('Type to filter or press Arrow keys.');
  const trimmed = query.trim().toLowerCase();

  const filtered = GROUPS.map<SearchGroup | null>((group) => {
    const matches = (group.matches || []).filter(
      (match) => !trimmed || match.label.toLowerCase().includes(trimmed),
    );
    return !trimmed || group.title.toLowerCase().includes(trimmed) || matches.length > 0
      ? { ...group, matches }
      : null;
  }).filter((item): item is SearchGroup => item !== null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 460 }}>
      <SearchPalette
        inline
        query={query}
        onQueryChange={setQuery}
        groups={filtered}
        statusLabel={trimmed ? \`\${filtered.length} boards\` : 'Recently viewed'}
        onSelect={(group, match) => setSelected(match ? match.label : group.title)}
      />
      <p className="mila-hint" role="status">{selected}</p>
    </div>
  );
}`,
    usage: 'Scrolls highlighted rows into view during ArrowUp and ArrowDown navigation.',
    accessibility: 'Links combobox input and listbox rows with aria-controls and aria-activedescendant.',
    props: [
      { name: 'groups', type: 'readonly SearchGroup[]', description: 'Board groups and nested matches.' },
      { name: 'inline', type: 'boolean', defaultValue: 'false', description: 'Renders inline instead of floating top-right.' },
      { name: 'query', type: 'string', description: 'Controlled search query.' },
      { name: 'onSelect', type: '(group: SearchGroup, match: SearchMatch | null) => void', description: 'Called when a board or match is chosen.' },
    ],
  },
  {
    slug: 'spinner',
    name: 'Spinner',
    category: 'Feedback & Data',
    description: 'Indicate ongoing loading or background progress.',
    keywords: ['loading', 'progress', 'busy'],
    exports: ['Spinner'],
    cssClasses: ['.mila-spinner', '.mila-spinner-sm', '.mila-spinner-md', '.mila-spinner-lg'],
    galleryPreview: (
      <div className="demo-row-wrap">
        {(['sm', 'md', 'lg'] as const).map(sz => (
          <span key={sz} className={`mila-spinner mila-spinner-${sz}`}>
            <svg className="mila-spinner-svg" viewBox="0 0 24 24" aria-hidden="true">
              <circle className="mila-spinner-track" cx="12" cy="12" r="9.5" />
              <circle className="mila-spinner-arc" cx="12" cy="12" r="9.5" />
            </svg>
          </span>
        ))}
      </div>
    ),
    Demo: SpinnerDemo,
    usageCode: `<Spinner size="md" label="Loading boards" />\n<Button disabled><Spinner size="sm" /> Saving...</Button>`,
    code: `import { Button, Spinner } from '@the-board-foundation/milaboard-design/react';

export default function SpinnerExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
      <Spinner size="sm" label="Loading small" />
      <Spinner size="md" label="Loading medium" />
      <Spinner size="lg" label="Loading large" />
      <Button disabled>
        <Spinner size="sm" />
        Saving...
      </Button>
    </div>
  );
}`,
    usage: 'Pass label when Spinner stands alone. Omit label inside labeled buttons so screen readers do not announce duplicate text.',
    props: [
      { name: 'size', type: `'sm' | 'md' | 'lg'`, defaultValue: `'md'`, description: 'Diameter of the spinner.' },
      { name: 'label', type: 'string', description: 'Sets role="status" and aria-label when provided.' },
    ],
  },
  {
    slug: 'toast',
    name: 'Toast',
    category: 'Feedback & Data',
    description: 'Show a brief status message with optional action or copy field.',
    keywords: ['notification', 'snackbar', 'notice', 'status'],
    exports: ['Toast'],
    cssClasses: ['.mila-toast', '.mila-toast-floating', '.mila-toast-inline', '.mila-toast-copy-row'],
    tokens: ['--mila-surface', '--mila-edge', '--mila-ctx-shadow'],
    galleryPreview: (
      <div className="mila-toast mila-toast-inline gallery-toast">
        <div className="mila-toast-body">
          <span>Board link copied.</span>
          <span className="mila-btn-link">Dismiss</span>
        </div>
      </div>
    ),
    Demo: ToastDemo,
    usageCode: `<Toast open={open} message="Saved to Home." copyValue={url} onDismiss={() => setOpen(false)} />`,
    code: `import { useState } from 'react';
import { Button, Toast } from '@the-board-foundation/milaboard-design/react';

export default function ToastExample() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 460 }}>
      <Toast
        open
        inline
        message="Board link ready."
        copyValue="https://milaboard.org/home"
      />
      <div>
        <Button size="small" onClick={() => setOpen(true)}>Show floating toast</Button>
      </div>
      <Toast
        open={open}
        message="Saved to Home."
        actionLabel="Undo"
        onAction={() => setOpen(false)}
        onDismiss={() => setOpen(false)}
      />
    </div>
  );
}`,
    usage: 'When copyValue is passed, Toast renders a selectable URL input beside a copy button.',
    accessibility: 'Uses role="status" so announcements do not interrupt current user typing.',
    props: [
      { name: 'open', type: 'boolean', description: 'Shows or hides the toast.' },
      { name: 'message', type: 'ReactNode', description: 'Status message.' },
      { name: 'copyValue', type: 'string', description: 'Optional selectable URL and copy button.' },
      { name: 'inline', type: 'boolean', defaultValue: 'false', description: 'Renders inline instead of bottom-center portal.' },
      { name: 'onDismiss', type: '() => void', description: 'Adds a dismiss button when provided.' },
    ],
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    category: 'Overlays & Menus',
    description: 'Reveal a short hint when hovering or focusing a control.',
    keywords: ['hint', 'hover', 'title'],
    exports: ['Tooltip'],
    cssClasses: ['.mila-tooltip-wrap', '.mila-tooltip'],
    tokens: ['--mila-tooltip-bg', '--mila-tooltip-fg', '--mila-z-tooltip'],
    galleryPreview: <span className="mila-tooltip gallery-tooltip">Search all boards</span>,
    Demo: TooltipDemo,
    usageCode: `<Tooltip content="Search all boards (Ctrl + F)">\n  <Button>Search</Button>\n</Tooltip>`,
    code: `import { Button, Tooltip } from '@the-board-foundation/milaboard-design/react';

export default function TooltipExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      <Tooltip content="Search all boards (Ctrl + F)">
        <Button>Hover or focus me</Button>
      </Tooltip>
      <Tooltip content="Zoom to fit all cards" delay={120}>
        <Button variant="ghost">Fit board</Button>
      </Tooltip>
    </div>
  );
}`,
    usage: 'Wrap a single focusable child element. Tooltip flips above or below based on viewport space.',
    accessibility: 'Links tooltip text via aria-describedby and hides on Escape or blur.',
    props: [
      { name: 'content', type: 'ReactNode', description: 'Tooltip text.' },
      { name: 'delay', type: 'number', defaultValue: '300', description: 'Hover and focus delay in milliseconds.' },
      { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Prevents the tooltip from appearing.' },
    ],
  },
];
