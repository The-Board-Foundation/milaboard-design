import { useRef, useState, type ReactElement } from 'react';
import {
  AccountMenu,
  AutoResizingTextarea,
  Avatar,
  Badge,
  Banner,
  BoardTile,
  Breadcrumb,
  Button,
  Calendar,
  Checkbox,
  Chip,
  Collapsible,
  ColorPicker,
  ContextMenu,
  CopyButton,
  CopyField,
  Divider,
  Field,
  Input,
  Kbd,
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
  Panel,
  PanelFooter,
  PanelHeader,
  PanelSection,
  PasswordInput,
  Popover,
  Row,
  SearchPalette,
  SegmentedControl,
  Select,
  ShortcutHint,
  Slider,
  Spinner,
  Switch,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Textarea,
  TimeFields,
  Toast,
  ToggleIndicator,
  Toolbar,
  ToolbarAction,
  ToolbarButton,
  ToolbarDivider,
  Tooltip,
  type BreadcrumbItem,
  type SearchGroup,
} from '../../react';
import type { componentSlugs } from './slugs';

export type ComponentSlug = (typeof componentSlugs)[number];

export interface ComponentEntry {
  slug: ComponentSlug;
  name: string;
  description: string;
  keywords: string[];
  galleryPreview: ReactElement;
  Demo: () => ReactElement;
  code: string;
  usage: string;
  cssNote?: string;
}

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

function AvatarDemo() {
  return (
    <div className="demo-row-wrap">
      <Avatar size="sm" name="Ava Lin" />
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
  const [dismissed, setDismissed] = useState(false);
  return (
    <div className="demo-stack demo-width-lg">
      <Banner variant="ok">Your changes have been saved.</Banner>
      <Banner variant="warn">Review your settings before sharing.</Banner>
      <Banner variant="err">Could not save your changes.</Banner>
      {!dismissed ? (
        <Banner
          variant="bar"
          role="alert"
          actions={
            <>
              <Button variant="link" onClick={() => setDismissed(true)} style={{ color: 'inherit' }}>
                Retry save
              </Button>
              <Button variant="link" onClick={() => setDismissed(true)} style={{ color: 'inherit' }}>
                Dismiss
              </Button>
            </>
          }
        >
          Unsaved changes are kept for recovery.
        </Banner>
      ) : (
        <Button size="small" onClick={() => setDismissed(false)}>Show recovery bar</Button>
      )}
    </div>
  );
}

const INITIAL_TRAIL: BreadcrumbItem[] = [
  { id: 'home', label: 'Home', color: '#4a5568' },
  { id: 'design', label: 'Design', color: '#5882f8' },
  { id: 'sprint', label: 'Sprint 4', color: '#35bd74' },
];

function BreadcrumbDemo() {
  const [items, setItems] = useState<BreadcrumbItem[]>(INITIAL_TRAIL);
  return (
    <div className="demo-stack demo-width-lg">
      <Breadcrumb
        items={items}
        onSelect={(_, index) => setItems(INITIAL_TRAIL.slice(0, index + 1))}
      />
      {items.length < INITIAL_TRAIL.length && (
        <div>
          <Button size="small" onClick={() => setItems(INITIAL_TRAIL)}>Reset trail</Button>
        </div>
      )}
    </div>
  );
}

function ButtonDemo() {
  return (
    <div className="demo-row-wrap">
      <Button variant="primary">Save changes</Button>
      <Button>Cancel</Button>
      <Button variant="ghost">More options</Button>
      <Button variant="danger">Delete</Button>
      <Button variant="link">Learn more</Button>
      <Button size="small">Small</Button>
      <Button disabled>Disabled</Button>
    </div>
  );
}

function CalendarDemo() {
  const [date, setDate] = useState('2026-11-18');
  const [time, setTime] = useState('09:30');
  const [use24HourTime, setUse24HourTime] = useState(false);

  return (
    <div className="demo-stack">
      <div className="demo-row-between">
        <span className="mila-hint">Selected: {date || 'None'}{time ? ` at ${time}` : ''}</span>
        <Switch
          size="sm"
          checked={use24HourTime}
          onCheckedChange={setUse24HourTime}
          label="24-hour"
        />
      </div>
      <div className="mila-panel mila-panel-elevated" style={{ padding: 12 }}>
        <Calendar
          defaultMonth={{ year: 2026, month: 11 }}
          today="2026-11-14"
          selectedDate={date}
          onSelect={setDate}
          style={{ border: 0, padding: 0, width: '100%' }}
        />
        <TimeFields
          value={time}
          onChange={setTime}
          onClear={() => setTime('')}
          use24HourTime={use24HourTime}
        />
      </div>
    </div>
  );
}

function CheckboxDemo() {
  const [keepContent, setKeepContent] = useState(true);
  const [selectAll, setSelectAll] = useState(false);
  return (
    <div className="demo-stack">
      <Checkbox
        checked={keepContent}
        onCheckedChange={setKeepContent}
        label="Keep example content"
      />
      <Checkbox
        checked={selectAll}
        indeterminate={!selectAll}
        onCheckedChange={setSelectAll}
        label="Select all items"
      />
      <Checkbox disabled label="Locked setting" />
    </div>
  );
}

function ChipDemo() {
  const [tags, setTags] = useState([
    { id: '1', label: 'Urgent', color: '#f4511c' },
    { id: '2', label: 'Review', color: '#5882f8' },
    { id: '3', label: 'Draft', color: '#f3d46b' },
  ]);

  return (
    <div className="demo-stack">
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
              { id: '3', label: 'Draft', color: '#f3d46b' },
            ])}
          >
            Restore chips
          </Button>
        )}
      </div>
    </div>
  );
}

function CollapsibleDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="demo-stack demo-width-md">
      <Switch checked={open} onCheckedChange={setOpen} variant="success" label="Require a password" />
      <Collapsible open={open}>
        <div style={{ paddingTop: 6 }}>
          <Field label="Board password">
            <PasswordInput placeholder="Enter a password" tabIndex={open ? 0 : -1} />
          </Field>
        </div>
      </Collapsible>
    </div>
  );
}

function ColorPickerDemo() {
  const [mode, setMode] = useState<'fill' | 'accent'>('fill');
  const [color, setColor] = useState<string | null>('#d7e7fb');

  return (
    <div className="demo-stack">
      <SegmentedControl
        ariaLabel="Color target"
        value={mode}
        onValueChange={next => setMode(next as 'fill' | 'accent')}
        options={[
          { value: 'fill', label: 'Background' },
          { value: 'accent', label: 'Top strip' },
        ]}
      />
      <ColorPicker
        mode={mode}
        value={color}
        onChange={setColor}
        suggestedColors={['#e8f5e9', '#fff3e0', '#fce4ec']}
        allowTransparent={mode === 'fill'}
      />
      <span className="mila-hint">Value: {color ?? 'Default'}</span>
    </div>
  );
}

function ContextMenuDemo() {
  const [locked, setLocked] = useState(false);
  const [lastAction, setLastAction] = useState('Right-click the card or pick an action.');

  const menuItems = (
    <>
      <MenuItem shortcut={['Ctrl', 'C']} onClick={() => setLastAction('Copied item')}>Copy</MenuItem>
      <MenuItem shortcut={['Ctrl', 'D']} onClick={() => setLastAction('Duplicated item')}>Duplicate</MenuItem>
      <MenuCheckboxItem checked={locked} onCheckedChange={(next) => { setLocked(next); setLastAction(next ? 'Locked position' : 'Unlocked position'); }}>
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
        <div className="demo-context-target">
          Right-click here to open the floating menu
        </div>
      </ContextMenu>
      <MenuSurface ariaLabel="Sample menu">{menuItems}</MenuSurface>
      <p className="mila-hint" role="status">{lastAction}</p>
    </div>
  );
}

function CopyFieldDemo() {
  return (
    <div className="demo-stack demo-width-md">
      <CopyField
        value="https://milaboard.org/publish/board-123"
        ariaLabel="Public link"
      />
      <div>
        <CopyButton text="https://milaboard.org/publish/board-123" label="Copy URL" />
      </div>
    </div>
  );
}

function DividerDemo() {
  return (
    <div className="demo-stack demo-width-md">
      <Divider />
      <Divider label="or" />
      <div className="demo-row-wrap" style={{ height: 24 }}>
        <span className="mila-hint">Undo</span>
        <Divider orientation="vertical" />
        <span className="mila-hint">Redo</span>
      </div>
    </div>
  );
}

function FieldDemo() {
  const [value, setValue] = useState('');
  const error = value.length > 0 && value.length < 3 ? 'Use at least 3 characters.' : '';
  return (
    <div className="demo-stack demo-width-md">
      <Field
        label="Board name"
        htmlFor="demo-field-board"
        hint="Visible to everyone invited to this board."
        error={error}
        required
      >
        <Input
          id="demo-field-board"
          value={value}
          onChange={event => setValue(event.currentTarget.value)}
          placeholder="Enter a name"
        />
      </Field>
    </div>
  );
}

function InputDemo() {
  return (
    <div className="demo-stack demo-width-md">
      <Field label="Board name" htmlFor="demo-input-board">
        <Input id="demo-input-board" placeholder="My board" />
      </Field>
      <Field label="Password" htmlFor="demo-input-password">
        <PasswordInput id="demo-input-password" defaultValue="secret-value" />
      </Field>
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

function PanelDemo() {
  return (
    <Panel elevated className="demo-width-md">
      <PanelHeader>
        <span className="mila-title">Board settings</span>
      </PanelHeader>
      <PanelSection>
        <span className="mila-hint">Manage access and public links for this board.</span>
      </PanelSection>
      <PanelFooter>
        <span className="mila-hint">Updated today</span>
        <Button size="small" variant="primary">Save</Button>
      </PanelFooter>
    </Panel>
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

function RowDemo() {
  const [selected, setSelected] = useState('home');
  const boards = [
    { id: 'home', label: 'Home', color: '#f4511c', count: '14 items' },
    { id: 'research', label: 'Research / Design', color: '#5882f8', count: '8 items' },
    { id: 'notes', label: 'Quick Notes', color: '#35bd74', count: '3 items' },
  ];
  return (
    <div className="demo-stack demo-width-md">
      {boards.map(board => (
        <Row
          key={board.id}
          selected={selected === board.id}
          leading={<BoardTile color={board.color} />}
          trailing={board.count}
          onClick={() => setSelected(board.id)}
        >
          {board.label}
        </Row>
      ))}
    </div>
  );
}

const SAMPLE_SEARCH_GROUPS: SearchGroup[] = [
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
  const [picked, setPicked] = useState('Click or use Arrow keys and Enter to select.');

  const trimmed = query.trim().toLowerCase();
  const filtered = SAMPLE_SEARCH_GROUPS.map<SearchGroup | null>((group) => {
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

function SegmentedControlDemo() {
  const [view, setView] = useState('unsorted');
  return (
    <div className="demo-stack">
      <SegmentedControl
        ariaLabel="Destination"
        value={view}
        onValueChange={setView}
        options={[
          { value: 'unsorted', label: 'Unsorted' },
          { value: 'canvas', label: 'Canvas' },
        ]}
      />
      <span className="mila-hint">Active view: {view}</span>
    </div>
  );
}

function SelectDemo() {
  return (
    <div className="demo-width-md">
      <Field label="Visibility" htmlFor="demo-select-visibility">
        <Select id="demo-select-visibility" defaultValue="private">
          <option value="private">Private</option>
          <option value="shared">Shared</option>
        </Select>
      </Field>
    </div>
  );
}

function SliderDemo() {
  const [zoom, setZoom] = useState(100);
  return (
    <div className="demo-stack demo-width-md">
      <div className="demo-row-between">
        <span className="mila-label">Zoom: {zoom}%</span>
        <Button size="small" variant="ghost" onClick={() => setZoom(100)}>Reset</Button>
      </div>
      <Slider
        ariaLabel="Zoom"
        value={zoom}
        min={40}
        max={160}
        step={5}
        centerDetent={100}
        onValueChange={setZoom}
        formatValueText={value => `${value}%`}
      />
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

function SwitchDemo() {
  const [publicLink, setPublicLink] = useState(true);
  const [notify, setNotify] = useState(false);
  return (
    <div className="demo-stack">
      <Switch
        checked={publicLink}
        onCheckedChange={setPublicLink}
        variant="success"
        label="Enable read-only link"
      />
      <Switch
        checked={notify}
        onCheckedChange={setNotify}
        size="sm"
        variant="accent"
        label="Notify me on edits"
      />
      <div className="demo-row-wrap">
        <span className="mila-hint">Passive indicator:</span>
        <ToggleIndicator checked={publicLink} size="sm" variant="accent" />
      </div>
    </div>
  );
}

function TabsDemo() {
  return (
    <div className="demo-stack demo-width-lg">
      <Tabs defaultValue="boards">
        <TabList>
          <Tab value="boards">Boards</Tab>
          <Tab value="activity">Activity</Tab>
          <Tab value="settings">Settings</Tab>
        </TabList>
        <TabPanel value="boards" style={{ paddingTop: 12 }}>
          <span className="mila-hint">Active boards in your workspace.</span>
        </TabPanel>
        <TabPanel value="activity" style={{ paddingTop: 12 }}>
          <span className="mila-hint">Recent edits and comments.</span>
        </TabPanel>
        <TabPanel value="settings" style={{ paddingTop: 12 }}>
          <span className="mila-hint">Board preferences and visibility.</span>
        </TabPanel>
      </Tabs>
    </div>
  );
}

function TextareaDemo() {
  const [note, setNote] = useState('First line of a note.\nSecond line grows with content.');
  return (
    <div className="demo-stack demo-width-md">
      <Field label="Description" htmlFor="demo-textarea">
        <Textarea id="demo-textarea" rows={3} placeholder="What is this board for?" />
      </Field>
      <Field label="Auto-resizing note" htmlFor="demo-autoresize-textarea">
        <AutoResizingTextarea
          id="demo-autoresize-textarea"
          value={note}
          onChange={event => setNote(event.currentTarget.value)}
        />
      </Field>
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
        message="Board link copied."
        actionLabel="Undo"
        onAction={() => setOpen(true)}
      />
      <div>
        <Button size="small" onClick={() => setOpen(true)}>Show floating toast</Button>
      </div>
      <Toast
        open={open}
        message="Saved to Home."
        copyValue="https://milaboard.org/home"
        onDismiss={() => setOpen(false)}
      />
    </div>
  );
}

function ToolbarDemo() {
  const [tool, setTool] = useState('pen');
  return (
    <Toolbar ariaLabel="Drawing tools">
      <ToolbarButton pressed={tool === 'pen'} aria-label="Pen" onClick={() => setTool('pen')}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 19l7-7 3 3-7 7-3-3z" />
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        </svg>
      </ToolbarButton>
      <ToolbarButton pressed={tool === 'select'} aria-label="Select" onClick={() => setTool('select')}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 3l7 19 2.5-7.5L20 12 3 3z" />
        </svg>
      </ToolbarButton>
      <ToolbarDivider />
      <ToolbarAction
        label="Color"
        pressed={tool === 'color'}
        onClick={() => setTool('color')}
        icon={<span style={{ width: 14, height: 14, borderRadius: 2, background: 'var(--mila-accent)' }} />}
      />
    </Toolbar>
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

export const componentCatalog: readonly ComponentEntry[] = [
  {
    slug: 'account-menu',
    name: 'Account menu',
    description: 'Show signed-in user details, quick links, and avatar controls.',
    keywords: ['profile', 'user', 'photo', 'logout'],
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
    code: `<AccountMenu\n  name="Ava Lin"\n  email="ava@milaboard.org"\n  actions={[{ label: 'Settings', onClick: openSettings }]}\n  onUploadPhoto={handleUpload}\n/>`,
    usage: 'Render AccountMenu inside a popover trigger from the top bar. Use the actions array for account links and pass photo handlers when photo uploads are supported.',
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    description: 'Display a user photo, emoji, or deterministic initials.',
    keywords: ['profile', 'initials', 'user', 'member'],
    galleryPreview: (
      <div className="demo-row-wrap">
        <span className="mila-avatar mila-avatar-sm" style={{ background: 'var(--mila-tool-blue)' }}>AL</span>
        <span className="mila-avatar mila-avatar-md" style={{ background: 'var(--mila-tool-pink)' }}>MR</span>
        <span className="mila-avatar mila-avatar-lg" style={{ background: 'var(--mila-tool-green)' }}>ST</span>
      </div>
    ),
    Demo: AvatarDemo,
    code: `<Avatar name="Ava Lin" size="md" />\n<Avatar name="Team" color="var(--mila-tool-green)" size="lg" />`,
    usage: 'Pass src for a profile image, emoji for an icon avatar, or name and email to generate initials and a consistent palette tone.',
  },
  {
    slug: 'badge',
    name: 'Badge',
    description: 'Show a short label or status.',
    keywords: ['tag', 'status', 'pill'],
    galleryPreview: (
      <>
        <span className="mila-badge">Draft</span>
        <span className="mila-badge mila-badge-ok">Active</span>
        <span className="mila-badge mila-badge-err">Error</span>
      </>
    ),
    Demo: BadgeDemo,
    code: `<Badge>Draft</Badge>\n<Badge variant="accent">New</Badge>\n<Badge variant="ok">Active</Badge>\n<Badge variant="warn">Pending</Badge>\n<Badge variant="err">Failed</Badge>`,
    usage: 'Use default, accent, ok, warn, or err. Always pair status colors with clear label text.',
  },
  {
    slug: 'banner',
    name: 'Banner',
    description: 'Show feedback, warnings, or recovery actions in context.',
    keywords: ['alert', 'notice', 'recovery', 'status'],
    galleryPreview: <span className="mila-banner mila-banner-ok">Your changes have been saved.</span>,
    Demo: BannerDemo,
    code: `<Banner variant="ok">Your changes have been saved.</Banner>\n<Banner variant="warn">Review your settings before sharing.</Banner>\n<Banner variant="err">Could not save your changes.</Banner>\n<Banner variant="bar" actions={<Button variant="link">Retry</Button>}>Unsaved changes.</Banner>`,
    usage: 'Use ok, warn, or err for inline messages, and bar for full-width recovery alerts with action buttons.',
  },
  {
    slug: 'breadcrumb',
    name: 'Breadcrumb',
    description: 'Navigate a board hierarchy from root to current location.',
    keywords: ['navigation', 'trail', 'path', 'topbar'],
    galleryPreview: (
      <div className="mila-breadcrumbs">
        <span className="mila-breadcrumb-item">
          <span className="mila-board-tile mila-board-tile-sm" style={{ background: '#4a5568' }} />
          <span>Home</span>
        </span>
        <span className="mila-breadcrumb-sep">/</span>
        <span className="mila-breadcrumb-item">
          <span className="mila-board-tile mila-board-tile-sm" style={{ background: '#5882f8' }} />
          <span>Design</span>
        </span>
      </div>
    ),
    Demo: BreadcrumbDemo,
    code: `<Breadcrumb\n  items={[\n    { id: 'home', label: 'Home', color: '#4a5568' },\n    { id: 'design', label: 'Design', color: '#5882f8' },\n  ]}\n  onSelect={(item) => openBoard(item.id)}\n/>`,
    usage: 'Pass ordered items from the root board down to the current board. The last item receives aria-current="page".',
  },
  {
    slug: 'button',
    name: 'Button',
    description: 'Start an action.',
    keywords: ['cta', 'action', 'submit', 'danger'],
    galleryPreview: (
      <>
        <span className="mila-btn mila-btn-primary">Save changes</span>
        <span className="mila-btn mila-btn-secondary">Cancel</span>
      </>
    ),
    Demo: ButtonDemo,
    code: `<Button variant="primary">Save changes</Button>\n<Button>Cancel</Button>\n<Button variant="ghost">More options</Button>\n<Button variant="danger">Delete</Button>\n<Button variant="link">Learn more</Button>`,
    usage: 'Use primary once per view for the main action. Choose secondary, ghost, danger, or link for supporting actions. Buttons default to type="button".',
  },
  {
    slug: 'calendar',
    name: 'Calendar',
    description: 'Pick an ISO calendar date and optional time of day.',
    keywords: ['date', 'time', 'picker', 'schedule'],
    galleryPreview: (
      <div className="mila-calendar gallery-calendar">
        <div className="mila-calendar-nav">
          <span className="mila-calendar-title">November</span>
        </div>
        <div className="mila-calendar-grid">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={i} className="mila-calendar-weekday">{d}</span>)}
          {[15, 16, 17, 18, 19, 20, 21].map(day => (
            <span key={day} className="mila-calendar-day mila-calendar-day-compact" aria-pressed={day === 18 ? 'true' : undefined}>
              {day}
            </span>
          ))}
        </div>
      </div>
    ),
    Demo: CalendarDemo,
    code: `<Calendar\n  selectedDate={date}\n  onSelect={setDate}\n/>\n<TimeFields value={time} onChange={setTime} onClear={() => setTime('')} />`,
    usage: 'Calendar emits YYYY-MM-DD strings and handles year and month navigation. Pair with TimeFields when a task needs both date and time.',
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    description: 'Select one or more independent options.',
    keywords: ['check', 'boolean', 'indeterminate'],
    galleryPreview: (
      <div className="mila-checkbox-label">
        <span className="gallery-check" aria-hidden="true">✓</span>
        <span>Keep example content</span>
      </div>
    ),
    Demo: CheckboxDemo,
    code: `<Checkbox\n  checked={keepContent}\n  onCheckedChange={setKeepContent}\n  label="Keep example content"\n/>`,
    usage: 'Use Checkbox for multi-select choices or confirmation flags. Set indeterminate for partially selected groups.',
  },
  {
    slug: 'chip',
    name: 'Chip',
    description: 'Show a colored label chip with automatic text contrast.',
    keywords: ['label', 'tag', 'pill', 'color'],
    galleryPreview: (
      <>
        <span className="mila-chip" style={{ background: '#f4511c', color: '#ffffff' }}>Urgent</span>
        <span className="mila-chip" style={{ background: '#5882f8', color: '#ffffff' }}>Review</span>
        <span className="mila-chip" style={{ background: '#f3d46b', color: '#323b4a' }}>Draft</span>
      </>
    ),
    Demo: ChipDemo,
    code: `<Chip color="#f4511c" onRemove={handleRemove}>Urgent</Chip>`,
    usage: 'Pass any hex color and Chip selects light or dark ink automatically. Provide onRemove to show a dismiss button.',
  },
  {
    slug: 'collapsible',
    name: 'Collapsible',
    description: 'Expand and collapse secondary form controls smoothly.',
    keywords: ['accordion', 'expand', 'collapse', 'disclosure'],
    galleryPreview: (
      <div className="mila-panel mila-panel-elevated gallery-collapsible">
        <div className="mila-header" style={{ padding: '8px 10px' }}>Require password</div>
        <div className="mila-section" style={{ padding: '8px 10px' }}>
          <span className="mila-input gallery-input">Enter password</span>
        </div>
      </div>
    ),
    Demo: CollapsibleDemo,
    code: `<Switch checked={open} onCheckedChange={setOpen} label="Require password" />\n<Collapsible open={open}>\n  <Field label="Password"><Input type="password" /></Field>\n</Collapsible>`,
    usage: 'Use Collapsible for optional settings revealed by a switch or button. Keep focusable controls inside unreachable when closed.',
  },
  {
    slug: 'color-picker',
    name: 'Color picker',
    description: 'Choose preset, suggested, or custom colors for items.',
    keywords: ['palette', 'swatch', 'color', 'theme'],
    galleryPreview: (
      <div className="mila-color-grid gallery-color-grid">
        {['#f6f1d1', '#f8d7da', '#d7e7fb', '#d8f1df', '#f4511c'].map(hex => (
          <span key={hex} className="mila-color-swatch" style={{ backgroundColor: hex }} />
        ))}
      </div>
    ),
    Demo: ColorPickerDemo,
    code: `<ColorPicker\n  mode="fill"\n  value={color}\n  onChange={setColor}\n  suggestedColors={['#e8f5e9', '#fff3e0']}\n/>`,
    usage: 'Use mode="fill" for background colors and mode="accent" for top accent strips. Set allowTransparent or allowCustom as needed.',
  },
  {
    slug: 'context-menu',
    name: 'Context menu',
    description: 'Show keyboard-accessible actions, checkboxes, and submenus.',
    keywords: ['menu', 'dropdown', 'submenu', 'right-click'],
    galleryPreview: (
      <div className="mila-menu gallery-menu">
        <span className="mila-menu-item">Copy <span className="mila-menu-item-shortcut"><span className="mila-kbd mila-kbd-subtle">Ctrl</span><span className="mila-kbd mila-kbd-subtle">C</span></span></span>
        <span className="mila-menu-item">Duplicate</span>
        <span className="mila-menu-separator" />
        <span className="mila-menu-item mila-menu-item-danger">Move to Trash</span>
      </div>
    ),
    Demo: ContextMenuDemo,
    code: `<ContextMenu\n  menu={\n    <>\n      <MenuItem shortcut={['Ctrl', 'C']} onClick={onCopy}>Copy</MenuItem>\n      <MenuSeparator />\n      <MenuItem danger onClick={onDelete}>Move to Trash</MenuItem>\n    </>\n  }\n>\n  <div>Right-click target</div>\n</ContextMenu>`,
    usage: 'Wrap any region with ContextMenu or render MenuSurface directly. ArrowUp, ArrowDown, ArrowRight, ArrowLeft, Home, End, and Escape work out of the box.',
  },
  {
    slug: 'copy-field',
    name: 'Copy field',
    description: 'Display a read-only link with a one-click copy button.',
    keywords: ['clipboard', 'share', 'url', 'copy'],
    galleryPreview: (
      <div className="mila-copy-field gallery-copy">
        <span className="mila-input">milaboard.org/publish</span>
        <span className="mila-btn mila-copy-btn">Copy</span>
      </div>
    ),
    Demo: CopyFieldDemo,
    code: `<CopyField value="https://milaboard.org/publish/board-123" />\n<CopyButton text="https://milaboard.org/publish/board-123" />`,
    usage: 'CopyField pairs a read-only input that selects on focus with CopyButton. CopyButton confirms copies with a checkmark state.',
  },
  {
    slug: 'divider',
    name: 'Divider',
    description: 'Separate sections with a hairline or short centered label.',
    keywords: ['separator', 'rule', 'line'],
    galleryPreview: <div className="mila-divider-label css-divider">or</div>,
    Demo: DividerDemo,
    code: `<Divider />\n<Divider label="or" />\n<Divider orientation="vertical" />`,
    usage: 'Use a plain Divider between groups, a labeled Divider between sign-in options, or orientation="vertical" inside a toolbar or action row.',
    cssNote: 'For CSS-only markup, use <div class="mila-divider"></div> or <div class="mila-divider-label">or</div>.',
  },
  {
    slug: 'field',
    name: 'Field',
    description: 'Pair a form control with a label, hint, and error message.',
    keywords: ['form', 'label', 'hint', 'validation', 'error'],
    galleryPreview: (
      <div className="mila-field gallery-input">
        <span className="mila-field-label-row">Board name <span className="mila-field-required">*</span></span>
        <span className="mila-input">Roadmap</span>
        <span className="mila-hint">Visible to members.</span>
      </div>
    ),
    Demo: FieldDemo,
    code: `<Field label="Board name" htmlFor="board" hint="Visible to members." error={error} required>\n  <Input id="board" />\n</Field>`,
    usage: 'Pass htmlFor matching the child control id, or omit htmlFor to wrap a single control automatically.',
  },
  {
    slug: 'input',
    name: 'Input',
    description: 'Enter a single line of text or toggle password visibility.',
    keywords: ['text', 'password', 'form'],
    galleryPreview: <span className="mila-input gallery-input">Board name</span>,
    Demo: InputDemo,
    code: `<Field label="Board name" htmlFor="board-name">\n  <Input id="board-name" placeholder="My board" />\n</Field>\n<PasswordInput placeholder="Password" />`,
    usage: 'Associate every Input or PasswordInput with a visible label. Both forward refs and accept native input attributes.',
  },
  {
    slug: 'kbd',
    name: 'Keyboard key',
    description: 'Display single keys and multi-key shortcut sequences.',
    keywords: ['shortcut', 'hotkey', 'key'],
    galleryPreview: (
      <span className="mila-shortcut-hint">
        <span className="mila-kbd">Ctrl</span>
        <span className="mila-kbd">K</span>
      </span>
    ),
    Demo: KbdDemo,
    code: `<Kbd>Ctrl</Kbd>\n<ShortcutHint keys={['Z', 'or', 'Ctrl', '+']} />`,
    usage: 'Use Kbd for standalone keys and ShortcutHint to render sequences separated by keys or the word "or". Use variant="subtle" inside menus.',
  },
  {
    slug: 'modal',
    name: 'Modal',
    description: 'Display a focus-trapped dialog over the current workspace.',
    keywords: ['dialog', 'overlay', 'confirm'],
    galleryPreview: (
      <div className="mila-panel mila-panel-elevated gallery-modal">
        <div className="mila-modal-header" style={{ padding: '8px 12px' }}>
          <span className="mila-title">Delete board</span>
        </div>
        <div className="mila-section" style={{ padding: '8px 12px' }}>
          <span className="mila-hint">Confirm action.</span>
        </div>
      </div>
    ),
    Demo: ModalDemo,
    code: `<Modal open={open} onClose={() => setOpen(false)} ariaLabelledBy="modal-title">\n  {(requestClose) => (\n    <>\n      <ModalHeader title="Delete board" titleId="modal-title" onClose={requestClose} />\n      <ModalBody>...</ModalBody>\n      <ModalFooter>\n        <Button onClick={requestClose}>Cancel</Button>\n        <Button variant="danger" onClick={requestClose}>Delete</Button>\n      </ModalFooter>\n    </>\n  )}\n</Modal>`,
    usage: 'Modal traps focus, restores focus on close, and closes on Escape or backdrop clicks. Pass a render function to access animated requestClose.',
  },
  {
    slug: 'panel',
    name: 'Panel',
    description: 'Group content on a flat or elevated shared surface.',
    keywords: ['card', 'surface', 'container'],
    galleryPreview: (
      <div className="mila-panel mila-panel-elevated css-panel">
        <div className="mila-header">Board settings</div>
        <div className="mila-section">Manage this board.</div>
      </div>
    ),
    Demo: PanelDemo,
    code: `<Panel elevated>\n  <PanelHeader>Board settings</PanelHeader>\n  <PanelSection>Manage this board.</PanelSection>\n  <PanelFooter><Button variant="primary" size="small">Save</Button></PanelFooter>\n</Panel>`,
    usage: 'Use elevated on page backgrounds and flat Panel inside drawers or modals. Separate groups with PanelSection hairlines instead of nested cards.',
    cssNote: 'For CSS-only markup, use .mila-panel, .mila-panel-elevated, .mila-header, .mila-section, and .mila-footer.',
  },
  {
    slug: 'popover',
    name: 'Popover',
    description: 'Show a floating dialog anchored to a trigger control.',
    keywords: ['floating', 'overlay', 'anchor', 'caret'],
    galleryPreview: (
      <div className="mila-popover gallery-popover">
        <span className="mila-popover-caret" />
        <span className="mila-hint">Share options</span>
      </div>
    ),
    Demo: PopoverDemo,
    code: `<Popover open={open} onClose={() => setOpen(false)} anchorRef={triggerRef} caret>\n  <div className="mila-section">Popover content</div>\n</Popover>`,
    usage: 'Pass anchorRef or fixed x and y coordinates. Popover stays inside the viewport and closes on outside clicks or Escape.',
  },
  {
    slug: 'row',
    name: 'Row',
    description: 'Show a selectable list row with a board tile or trailing meta.',
    keywords: ['list', 'item', 'board', 'tile'],
    galleryPreview: (
      <div className="mila-row css-row" data-selected="true">
        <span className="mila-board-tile css-tile" />
        <span>My board</span>
      </div>
    ),
    Demo: RowDemo,
    code: `<Row selected leading={<BoardTile color="#f4511c" />} trailing="14 items">\n  Home\n</Row>`,
    usage: 'Use Row for board pickers and compact lists. Combine with BoardTile for colored board indicators.',
    cssNote: 'For CSS-only markup, use .mila-row with data-selected="true" and .mila-board-tile.',
  },
  {
    slug: 'search-palette',
    name: 'Search palette',
    description: 'Search boards and items with keyboard navigation.',
    keywords: ['command', 'find', 'filter', 'combobox'],
    galleryPreview: (
      <div className="mila-search-palette gallery-search">
        <div className="mila-search-header" style={{ padding: 8 }}>
          <span className="mila-input" style={{ fontSize: 11, padding: '4px 8px' }}>Search all boards</span>
        </div>
        <div className="mila-search-status" style={{ minHeight: 22, padding: '0 8px' }}>Recently viewed</div>
      </div>
    ),
    Demo: SearchPaletteDemo,
    code: `<SearchPalette\n  inline\n  query={query}\n  onQueryChange={setQuery}\n  groups={groups}\n  onSelect={(group, match) => openResult(group, match)}\n/>`,
    usage: 'Supports inline or floating portal rendering, ArrowUp and ArrowDown selection, Enter to open, and optional headerSlot filters.',
  },
  {
    slug: 'segmented-control',
    name: 'Segmented control',
    description: 'Switch between two or more mutually exclusive choices.',
    keywords: ['toggle', 'radio', 'choice'],
    galleryPreview: (
      <div className="mila-segmented css-segmented">
        <span>List</span>
        <span>Grid</span>
      </div>
    ),
    Demo: SegmentedControlDemo,
    code: `<SegmentedControl\n  ariaLabel="Destination"\n  value={view}\n  onValueChange={setView}\n  options={[\n    { value: 'unsorted', label: 'Unsorted' },\n    { value: 'canvas', label: 'Canvas' },\n  ]}\n/>`,
    usage: 'SegmentedControl manages radio semantics and Left/Right arrow navigation automatically.',
    cssNote: 'For CSS-only markup, use .mila-segmented with button[data-active="true"].',
  },
  {
    slug: 'select',
    name: 'Select',
    description: 'Choose one option from a native dropdown list.',
    keywords: ['dropdown', 'picker', 'option'],
    galleryPreview: (
      <span className="mila-select gallery-input">
        Private <span className="gallery-chevron">⌄</span>
      </span>
    ),
    Demo: SelectDemo,
    code: `<Field label="Visibility" htmlFor="visibility">\n  <Select id="visibility" defaultValue="private">\n    <option value="private">Private</option>\n    <option value="shared">Shared</option>\n  </Select>\n</Field>`,
    usage: 'Provide a visible label and native option children. Supports refs and standard select props.',
  },
  {
    slug: 'slider',
    name: 'Slider',
    description: 'Adjust a numeric value along a track with an optional detent.',
    keywords: ['range', 'zoom', 'scale'],
    galleryPreview: (
      <div className="mila-slider gallery-slider">
        <div className="mila-slider-track">
          <span className="mila-slider-detent" style={{ left: '50%' }} />
          <span className="mila-slider-thumb" style={{ left: '62%' }} />
        </div>
      </div>
    ),
    Demo: SliderDemo,
    code: `<Slider\n  ariaLabel="Zoom"\n  value={zoom}\n  min={40}\n  max={160}\n  step={5}\n  centerDetent={100}\n  onValueChange={setZoom}\n/>`,
    usage: 'Supports pointer dragging, track clicks, centerDetent markers, and arrow/PageUp/Home/End keyboard adjustments.',
  },
  {
    slug: 'spinner',
    name: 'Spinner',
    description: 'Indicate ongoing loading or background progress.',
    keywords: ['loading', 'progress', 'busy'],
    galleryPreview: (
      <div className="demo-row-wrap">
        <span className="mila-spinner mila-spinner-sm" />
        <span className="mila-spinner mila-spinner-md" />
        <span className="mila-spinner mila-spinner-lg" />
      </div>
    ),
    Demo: SpinnerDemo,
    code: `<Spinner size="md" label="Loading boards" />\n<Button disabled><Spinner size="sm" /> Saving...</Button>`,
    usage: 'Pass label when Spinner stands alone so assistive tools announce role="status". Omit label when inside a labeled button.',
  },
  {
    slug: 'switch',
    name: 'Switch',
    description: 'Toggle an immediate on or off setting.',
    keywords: ['toggle', 'boolean', 'setting'],
    galleryPreview: (
      <div className="demo-row-wrap">
        <span className="mila-switch-track mila-switch-md" data-checked="true" data-variant="success">
          <span className="mila-switch-knob" />
        </span>
        <span className="mila-switch-track mila-switch-sm" data-checked="false" data-variant="accent">
          <span className="mila-switch-knob" />
        </span>
      </div>
    ),
    Demo: SwitchDemo,
    code: `<Switch checked={enabled} onCheckedChange={setEnabled} variant="success" label="Enable link" />\n<ToggleIndicator checked={enabled} size="sm" />`,
    usage: 'Use Switch for immediate state toggles. Use ToggleIndicator only inside another interactive control such as a menu checkbox.',
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    description: 'Organize related views into horizontal or vertical panels.',
    keywords: ['tablist', 'navigation', 'panel'],
    galleryPreview: (
      <div className="mila-tabs css-tabs">
        <span className="mila-tab" aria-selected="true">Boards</span>
        <span className="mila-tab">Activity</span>
      </div>
    ),
    Demo: TabsDemo,
    code: `<Tabs defaultValue="boards">\n  <TabList>\n    <Tab value="boards">Boards</Tab>\n    <Tab value="activity">Activity</Tab>\n  </TabList>\n  <TabPanel value="boards">...</TabPanel>\n  <TabPanel value="activity">...</TabPanel>\n</Tabs>`,
    usage: 'Use orientation="vertical" for settings dialogs. TabList links tabs to panels and handles arrow-key navigation.',
    cssNote: 'For CSS-only markup, use .mila-tabs and .mila-tab with aria-selected="true".',
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    description: 'Enter multiple lines of text, with optional auto-resize.',
    keywords: ['multiline', 'note', 'comment', 'autoresize'],
    galleryPreview: <span className="mila-textarea gallery-input gallery-textarea">Description</span>,
    Demo: TextareaDemo,
    code: `<Textarea rows={3} placeholder="Description" />\n<AutoResizingTextarea value={note} onChange={e => setNote(e.target.value)} />`,
    usage: 'Use Textarea for fixed multi-line fields and AutoResizingTextarea (or autoResize) when height should match typed content.',
  },
  {
    slug: 'toast',
    name: 'Toast',
    description: 'Show a brief status message with optional action or copy.',
    keywords: ['notification', 'snackbar', 'notice', 'status'],
    galleryPreview: (
      <div className="mila-toast mila-toast-inline gallery-toast">
        <div className="mila-toast-body">
          <span>Board link copied.</span>
          <span className="mila-btn-link">Dismiss</span>
        </div>
      </div>
    ),
    Demo: ToastDemo,
    code: `<Toast\n  open={open}\n  message="Saved to Home."\n  copyValue="https://milaboard.org/home"\n  onDismiss={() => setOpen(false)}\n/>`,
    usage: 'Use floating Toast for transient feedback or pass inline when placing a notice inside a layout.',
  },
  {
    slug: 'toolbar',
    name: 'Toolbar',
    description: 'Group icon buttons and labeled actions in a floating bar.',
    keywords: ['tools', 'drawing', 'actions', 'bar'],
    galleryPreview: (
      <div className="mila-toolbar">
        <span className="mila-toolbar-btn" aria-pressed="true">✎</span>
        <span className="mila-toolbar-btn">↖</span>
        <span className="mila-toolbar-divider" />
        <span className="mila-toolbar-btn">⌫</span>
      </div>
    ),
    Demo: ToolbarDemo,
    code: `<Toolbar ariaLabel="Drawing tools">\n  <ToolbarButton pressed={tool === 'pen'} aria-label="Pen" onClick={() => setTool('pen')}>\n    <PenIcon />\n  </ToolbarButton>\n  <ToolbarDivider />\n  <ToolbarAction label="Color" icon={<Swatch />} onClick={openColors} />\n</Toolbar>`,
    usage: 'Use ToolbarButton for compact icon actions and ToolbarAction for sidebar-style labeled actions.',
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    description: 'Reveal a short hint when hovering or focusing a control.',
    keywords: ['hint', 'hover', 'title'],
    galleryPreview: <span className="mila-tooltip gallery-tooltip">Search all boards</span>,
    Demo: TooltipDemo,
    code: `<Tooltip content="Search all boards (Ctrl + F)">\n  <Button>Search</Button>\n</Tooltip>`,
    usage: 'Wrap a focusable element such as Button. Tooltip links itself with aria-describedby and dismisses on Escape.',
  },
];
