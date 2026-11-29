import { useRef, useState } from 'react';
import {
  BoardTile,
  Breadcrumb,
  Button,
  CanvasScrollbars,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  ChoiceCard,
  Collapsible,
  ColorSwatchCard,
  Divider,
  EmptyState,
  NavList,
  NavListGroup,
  NavListItem,
  Panel,
  PanelFooter,
  PanelHeader,
  PanelSection,
  PasswordInput,
  PreferenceRow,
  Row,
  SegmentedControl,
  Select,
  SettingRow,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Toolbar,
  ToolbarAction,
  ToolbarButton,
  ToolbarDivider,
  TopBar,
  TopBarButton,
  type BreadcrumbItem,
  useScrollSpy,
} from '../../../react';
import type { ComponentEntry } from './types';

const TRAIL: BreadcrumbItem[] = [
  { id: 'home', label: 'Home', color: '#4a5568' },
  { id: 'design', label: 'Design', color: '#5882f8' },
  { id: 'sprint', label: 'Sprint 4', color: '#35bd74' },
];

function BreadcrumbDemo() {
  const [items, setItems] = useState<BreadcrumbItem[]>(TRAIL);
  return (
    <div className="demo-stack demo-width-lg">
      <Breadcrumb items={items} onSelect={(_, index) => setItems(TRAIL.slice(0, index + 1))} />
      {items.length < TRAIL.length && (
        <div>
          <Button size="small" onClick={() => setItems(TRAIL)}>Reset trail</Button>
        </div>
      )}
    </div>
  );
}

function CardDemo() {
  const [selected, setSelected] = useState(true);
  return (
    <div className="demo-row-wrap" style={{ alignItems: 'stretch' }}>
      <Card
        interactive
        selected={selected}
        accentColor="#5882f8"
        onClick={() => setSelected(current => !current)}
        style={{ width: 220 }}
      >
        <CardHeader>Design sprint</CardHeader>
        <CardBody>Click to toggle selection frame.</CardBody>
        <CardFooter>Updated today</CardFooter>
      </Card>
      <ColorSwatchCard color="#f4511c" caption="Milaboard Coral" />
    </div>
  );
}

function ThemeWireframe({ mode }: { mode: 'light' | 'dark' | 'system' }) {
  if (mode === 'system') {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', width: '100%', height: 64, borderRadius: 4, overflow: 'hidden', border: '1px solid var(--mila-divider)' }}>
        <div style={{ background: '#ffffff', padding: 6, display: 'grid', gap: 4, alignContent: 'start' }}>
          <div style={{ width: '75%', height: 6, borderRadius: 2, background: '#f4511c' }} />
          <div style={{ width: '90%', height: 5, borderRadius: 2, background: '#cfd4da' }} />
          <div style={{ width: '65%', height: 5, borderRadius: 2, background: '#e2e5e9' }} />
        </div>
        <div style={{ background: '#2c2c2c', padding: 6, display: 'grid', gap: 4, alignContent: 'start' }}>
          <div style={{ width: '75%', height: 6, borderRadius: 2, background: '#fb7051' }} />
          <div style={{ width: '90%', height: 5, borderRadius: 2, background: '#6b6b6b' }} />
          <div style={{ width: '65%', height: 5, borderRadius: 2, background: '#4a4a4a' }} />
        </div>
      </div>
    );
  }
  const isDark = mode === 'dark';
  return (
    <div style={{ width: '100%', height: 64, borderRadius: 4, padding: 8, background: isDark ? '#2c2c2c' : '#ffffff', border: '1px solid var(--mila-divider)', display: 'grid', gap: 5, alignContent: 'start' }}>
      <div style={{ width: '48%', height: 6, borderRadius: 2, background: isDark ? '#fb7051' : '#f4511c' }} />
      <div style={{ width: '88%', height: 6, borderRadius: 2, background: isDark ? '#6b6b6b' : '#cfd4da' }} />
      <div style={{ width: '68%', height: 6, borderRadius: 2, background: isDark ? '#4a4a4a' : '#e2e5e9' }} />
    </div>
  );
}

function ChoiceCardDemo() {
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('light');
  return (
    <div className="demo-row-wrap">
      {(['light', 'dark', 'system'] as const).map(option => (
        <ChoiceCard
          key={option}
          selected={theme === option}
          label={option[0].toUpperCase() + option.slice(1)}
          onClick={() => setTheme(option)}
          preview={<ThemeWireframe mode={option} />}
        />
      ))}
    </div>
  );
}

function CollapsibleDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="demo-stack demo-width-md">
      <PreferenceRow
        title="Require a password"
        description="Protect this shared link with a password."
        checked={open}
        onCheckedChange={setOpen}
      />
      <Collapsible open={open}>
        <div style={{ paddingTop: 6 }}>
          <PasswordInput placeholder="Enter a password" tabIndex={open ? 0 : -1} />
        </div>
      </Collapsible>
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

function EmptyStateDemo() {
  return (
    <EmptyState
      title="Something went wrong"
      description="Your saved work is safe. Reload the page to continue."
      details="TypeError: Failed to sync board state"
      detailsLabel="Error details"
      actions={
        <>
          <Button variant="primary">Reload</Button>
          <Button>Export backup</Button>
        </>
      }
    />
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

function ScrollbarDemo() {
  const [offset, setOffset] = useState({ x: -80, y: -40 });
  const panBy = (dx: number, dy: number) => {
    setOffset(current => ({
      x: Math.max(-360, Math.min(0, current.x - dx)),
      y: Math.max(-220, Math.min(0, current.y - dy)),
    }));
  };

  return (
    <div className="demo-scrollbar-stage">
      <div
        className="demo-scrollbar-world"
        style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
      >
        <span className="mila-hint">Drag the scrollbar thumbs ({Math.round(-offset.x)}, {Math.round(-offset.y)})</span>
      </div>
      <CanvasScrollbars
        transform={{ x: offset.x, y: offset.y, scale: 1 }}
        documentSize={{ width: 640, height: 400 }}
        viewportSize={{ width: 320, height: 180 }}
        onPanBy={panBy}
      />
    </div>
  );
}

function SegmentedDemo() {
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

function SettingRowDemo() {
  const [currency, setCurrency] = useState('USD');
  const [overlap, setOverlap] = useState(true);
  return (
    <div className="demo-stack demo-width-lg">
      <SettingRow label="Currency" htmlFor="demo-setting-currency" description="Default currency for new tables">
        <Select id="demo-setting-currency" value={currency} onChange={e => setCurrency(e.currentTarget.value)}>
          <option value="USD">USD ($)</option>
          <option value="EUR">EUR (€)</option>
          <option value="GBP">GBP (£)</option>
        </Select>
      </SettingRow>
      <Divider />
      <PreferenceRow
        title="Prevent cards from overlapping"
        description="Automatically move nearby cards when editing causes a card to grow."
        checked={overlap}
        onCheckedChange={setOverlap}
      />
    </div>
  );
}

function TabsDemo() {
  return (
    <Tabs defaultValue="boards" className="demo-width-lg">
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
  );
}

function TabsVerticalDemo() {
  return (
    <Tabs orientation="vertical" defaultValue="account" className="demo-vertical-tabs">
      <TabList style={{ width: 140, flexShrink: 0 }}>
        <Tab value="account">Account</Tab>
        <Tab value="appearance">Appearance</Tab>
        <Tab value="privacy">Privacy</Tab>
      </TabList>
      <div style={{ flex: 1 }}>
        <TabPanel value="account"><span className="mila-hint">Manage profile and email.</span></TabPanel>
        <TabPanel value="appearance"><span className="mila-hint">Choose light or dark theme.</span></TabPanel>
        <TabPanel value="privacy"><span className="mila-hint">Control history and backups.</span></TabPanel>
      </div>
    </Tabs>
  );
}

function NavListDemo() {
  const [current, setCurrent] = useState('boards');
  const item = (id: string, label: string, trailing?: string) => (
    <NavListItem current={current === id} trailing={trailing} onClick={() => setCurrent(id)}>{label}</NavListItem>
  );
  return (
    <NavList aria-label="Workspace" className="demo-nav-list">
      <NavListGroup label="Workspace">
        {item('boards', 'Boards', '12')}
        {item('activity', 'Activity')}
        {item('trash', 'Trash')}
      </NavListGroup>
      <NavListGroup label="Settings">
        {item('account', 'Account')}
        {item('appearance', 'Appearance')}
      </NavListGroup>
    </NavList>
  );
}

const SPY_SECTIONS = [['spy-general', 'General'], ['spy-canvas', 'Canvas'], ['spy-notes', 'Notes'], ['spy-tables', 'Tables']] as const;

function NavListScrollSpyDemo() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const active = useScrollSpy(SPY_SECTIONS.map(([id]) => id), { root: scrollRef });
  return (
    <div className="demo-nav-spy">
      <NavList aria-label="Shortcut sections" className="demo-nav-spy-list">
        {SPY_SECTIONS.map(([id, label]) => (
          <NavListItem
            key={id}
            href={`#${id}`}
            current={active === id ? 'location' : undefined}
            onClick={event => {
              event.preventDefault();
              const section = document.getElementById(id);
              const scroll = scrollRef.current;
              if (section && scroll) scroll.scrollTo({ top: scroll.scrollTop + section.getBoundingClientRect().top - scroll.getBoundingClientRect().top, behavior: 'smooth' });
            }}
          >{label}</NavListItem>
        ))}
      </NavList>
      <div ref={scrollRef} className="demo-nav-spy-body">
        {SPY_SECTIONS.map(([id, label]) => (
          <section key={id}>
            <h4 id={id}>{label}</h4>
            <p className="mila-hint">Shortcuts for {label.toLowerCase()} appear here.</p>
          </section>
        ))}
      </div>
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

function TopBarDemo() {
  const [count, setCount] = useState(3);
  return (
    <div className="mila-panel mila-panel-elevated demo-width-lg">
      <TopBar
        left={<Breadcrumb items={TRAIL.slice(0, 2)} />}
        right={
          <>
            <TopBarButton ariaLabel="Search">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </TopBarButton>
            <TopBarButton ariaLabel="Notifications" badgeCount={count} onClick={() => setCount(0)}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </TopBarButton>
          </>
        }
      />
    </div>
  );
}

export const surfaceEntries: ComponentEntry[] = [
  {
    slug: 'breadcrumb',
    name: 'Breadcrumb',
    category: 'Navigation',
    description: 'Navigate a board hierarchy from root to current location.',
    keywords: ['navigation', 'trail', 'path', 'topbar'],
    exports: ['Breadcrumb'],
    cssClasses: ['.mila-breadcrumbs', '.mila-breadcrumb-item', '.mila-breadcrumb-sep'],
    tokens: ['--mila-text-heading', '--mila-row-hover', '--mila-accent'],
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
    usageCode: `<Breadcrumb\n  items={[\n    { id: 'home', label: 'Home', color: '#4a5568' },\n    { id: 'design', label: 'Design', color: '#5882f8' },\n  ]}\n  onSelect={(item) => openBoard(item.id)}\n/>`,
    code: `import { useState } from 'react';
import { Breadcrumb, Button, type BreadcrumbItem } from '@the-board-foundation/milaboard-design/react';

const TRAIL: BreadcrumbItem[] = [
  { id: 'home', label: 'Home', color: '#4a5568' },
  { id: 'design', label: 'Design', color: '#5882f8' },
  { id: 'sprint', label: 'Sprint 4', color: '#35bd74' },
];

export default function BreadcrumbExample() {
  const [items, setItems] = useState<BreadcrumbItem[]>(TRAIL);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Breadcrumb items={items} onSelect={(_, index) => setItems(TRAIL.slice(0, index + 1))} />
      {items.length < TRAIL.length && (
        <div>
          <Button size="small" onClick={() => setItems(TRAIL)}>Reset trail</Button>
        </div>
      )}
    </div>
  );
}`,
    usage: 'Pass ordered items from the root board to the current board.',
    accessibility: 'Wraps links in a labeled nav element and marks the active board with aria-current="page".',
    props: [
      { name: 'items', type: 'readonly BreadcrumbItem[]', description: 'Ordered trail items from root to current.' },
      { name: 'onSelect', type: '(item: BreadcrumbItem, index: number) => void', description: 'Called when a trail item is clicked.' },
      { name: 'ariaLabel', type: 'string', defaultValue: `'Breadcrumb'`, description: 'Navigation landmark label.' },
    ],
  },
  {
    slug: 'card',
    name: 'Card',
    category: 'Layout & Surfaces',
    description: 'Present board items, notes, and color swatches with optional accent strips.',
    keywords: ['card', 'swatch', 'item', 'note'],
    exports: ['Card', 'CardHeader', 'CardBody', 'CardFooter', 'ColorSwatchCard'],
    cssClasses: ['.mila-card', '.mila-card-accent', '.mila-card-header', '.mila-card-body', '.mila-color-swatch-card'],
    tokens: ['--mila-surface', '--mila-card-border', '--mila-outline-strong'],
    galleryPreview: (
      <div className="mila-card" style={{ width: 190 }}>
        <div className="mila-card-accent" style={{ background: '#5882f8' }} />
        <div className="mila-card-header" style={{ fontSize: 13 }}>Design sprint</div>
        <div className="mila-card-body" style={{ fontSize: 12 }}>Card surface preview.</div>
      </div>
    ),
    Demo: CardDemo,
    usageCode: `<Card interactive selected={selected} accentColor="#5882f8">\n  <CardHeader>Design sprint</CardHeader>\n  <CardBody>Card content.</CardBody>\n  <CardFooter>Updated today</CardFooter>\n</Card>`,
    code: `import { useState } from 'react';
import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  ColorSwatchCard,
} from '@the-board-foundation/milaboard-design/react';

export default function CardExample() {
  const [selected, setSelected] = useState(true);

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'stretch' }}>
      <Card
        interactive
        selected={selected}
        accentColor="#5882f8"
        onClick={() => setSelected((current) => !current)}
        style={{ width: 220 }}
      >
        <CardHeader>Design sprint</CardHeader>
        <CardBody>Click to toggle selection frame.</CardBody>
        <CardFooter>Updated today</CardFooter>
      </Card>
      <ColorSwatchCard color="#f4511c" caption="Milaboard Coral" />
    </div>
  );
}`,
    usage: 'Use Card for board items and ColorSwatchCard for palette cards. Add accentColor for top strip highlights.',
    accessibility: 'ColorSwatchCard picks dark or light ink automatically with getContrastForeground.',
    props: [
      { name: 'selected', type: 'boolean', defaultValue: 'false', description: 'Draws the selection outline.' },
      { name: 'accentColor', type: 'string', description: 'Optional 4px top bar color.' },
      { name: 'backgroundColor', type: 'string', description: 'Custom card surface color.' },
      { name: 'interactive', type: 'boolean', defaultValue: 'false', description: 'Adds pointer hover cursor and border feedback.' },
    ],
  },
  {
    slug: 'choice-card',
    name: 'Choice card',
    category: 'Inputs & Controls',
    description: 'Select an option using a visual preview card.',
    keywords: ['preview', 'theme', 'size', 'card'],
    exports: ['ChoiceCard'],
    cssClasses: ['.mila-choice-card', '.mila-choice-card-preview', '.mila-choice-card-check'],
    tokens: ['--mila-edge', '--mila-outline-strong', '--mila-success'],
    galleryPreview: (
      <div className="mila-choice-card" style={{ width: 148 }}>
        <span className="mila-choice-card-preview" style={{ width: 148, height: 84, padding: 10 }}>
          <div style={{ width: '100%', height: '100%', borderRadius: 4, padding: 8, background: '#ffffff', border: '1px solid var(--mila-divider)', display: 'grid', gap: 5, alignContent: 'center' }}>
            <div style={{ width: '48%', height: 6, borderRadius: 2, background: '#f4511c' }} />
            <div style={{ width: '84%', height: 5, borderRadius: 2, background: '#cfd4da' }} />
            <div style={{ width: '64%', height: 5, borderRadius: 2, background: '#e2e5e9' }} />
          </div>
          <span className="mila-choice-card-check">✓</span>
        </span>
        <span className="mila-choice-card-label" style={{ fontSize: 12 }}>Light</span>
      </div>
    ),
    Demo: ChoiceCardDemo,
    usageCode: `<ChoiceCard\n  selected={theme === 'light'}\n  label="Light"\n  onClick={() => setTheme('light')}\n  preview={<span>Light theme preview</span>}\n/>`,
    code: `import { useState } from 'react';
import { ChoiceCard } from '@the-board-foundation/milaboard-design/react';

const THEMES = [
  { id: 'light', label: 'Light', bg: '#ffffff', line: '#cfd4da' },
  { id: 'dark', label: 'Dark', bg: '#2c2c2c', line: '#6b6b6b' },
] as const;

export default function ChoiceCardExample() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      {THEMES.map((option) => (
        <ChoiceCard
          key={option.id}
          selected={theme === option.id}
          label={option.label}
          onClick={() => setTheme(option.id)}
          preview={
            <div style={{ width: '100%', height: 64, borderRadius: 4, padding: 8, background: option.bg, border: '1px solid var(--mila-divider)', display: 'grid', gap: 5 }}>
              <div style={{ width: '50%', height: 6, borderRadius: 2, background: 'var(--mila-accent)' }} />
              <div style={{ width: '85%', height: 6, borderRadius: 2, background: option.line }} />
            </div>
          }
        />
      ))}
    </div>
  );
}`,
    usage: 'Use ChoiceCard for visual settings like theme mode or layout density.',
    accessibility: 'Uses a native button element with aria-pressed state.',
    props: [
      { name: 'label', type: 'ReactNode', description: 'Primary label shown below the preview.' },
      { name: 'caption', type: 'ReactNode', description: 'Optional secondary caption.' },
      { name: 'preview', type: 'ReactNode', description: 'Visual artwork shown inside the card frame.' },
      { name: 'selected', type: 'boolean', defaultValue: 'false', description: 'Highlights border and renders the checkmark badge.' },
    ],
  },
  {
    slug: 'collapsible',
    name: 'Collapsible',
    category: 'Layout & Surfaces',
    description: 'Expand and collapse secondary form controls smoothly.',
    keywords: ['accordion', 'expand', 'collapse', 'disclosure'],
    exports: ['Collapsible'],
    cssClasses: ['.mila-collapsible', '.mila-collapsible[data-open="true"]', '.mila-collapsible-inner'],
    tokens: ['--mila-duration-fast'],
    galleryPreview: (
      <div className="mila-panel mila-panel-elevated gallery-collapsible">
        <div className="mila-header gallery-collapsible-header">
          <span>Require password</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span className="mila-switch-track mila-switch-sm" data-checked="true" data-variant="success">
              <span className="mila-switch-knob" />
            </span>
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 10l4-4 4 4" />
            </svg>
          </span>
        </div>
        <div className="mila-section" style={{ padding: '8px 10px' }}>
          <span className="mila-input gallery-input">Enter password</span>
        </div>
      </div>
    ),
    Demo: CollapsibleDemo,
    usageCode: `<Switch checked={open} onCheckedChange={setOpen} label="Require password" />\n<Collapsible open={open}>\n  <PasswordInput placeholder="Enter a password" tabIndex={open ? 0 : -1} />\n</Collapsible>`,
    code: `import { useState } from 'react';
import { Collapsible, PasswordInput, PreferenceRow } from '@the-board-foundation/milaboard-design/react';

export default function CollapsibleExample() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 340 }}>
      <PreferenceRow
        title="Require a password"
        description="Protect this shared link with a password."
        checked={open}
        onCheckedChange={setOpen}
      />
      <Collapsible open={open}>
        <div style={{ paddingTop: 6 }}>
          <PasswordInput placeholder="Enter a password" tabIndex={open ? 0 : -1} />
        </div>
      </Collapsible>
    </div>
  );
}`,
    usage: 'Animates height using CSS grid rows without measuring DOM height in JavaScript.',
    accessibility: 'Sets aria-hidden={!open}. Remove interactive children from tab order with tabIndex={-1} when closed.',
    props: [
      { name: 'open', type: 'boolean', description: 'Controls expanded or collapsed state.' },
    ],
  },
  {
    slug: 'divider',
    name: 'Divider',
    category: 'Layout & Surfaces',
    description: 'Separate sections with a hairline or short centered label.',
    keywords: ['separator', 'rule', 'line'],
    exports: ['Divider'],
    cssClasses: ['.mila-divider', '.mila-divider-label', '.mila-divider-vertical'],
    tokens: ['--mila-divider', '--mila-text-muted'],
    galleryPreview: <div className="mila-divider-label css-divider">or</div>,
    Demo: DividerDemo,
    usageCode: `<Divider />\n<Divider label="or" />\n<Divider orientation="vertical" />`,
    code: `import { Divider } from '@the-board-foundation/milaboard-design/react';

export default function DividerExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 340 }}>
      <Divider />
      <Divider label="or" />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: 24 }}>
        <span className="mila-hint">Undo</span>
        <Divider orientation="vertical" />
        <span className="mila-hint">Redo</span>
      </div>
    </div>
  );
}`,
    cssExample: `<div class="mila-divider-label">or</div>`,
    usage: 'Use Divider between content groups, label="or" in auth forms, or orientation="vertical" inside flex bars.',
    props: [
      { name: 'label', type: 'ReactNode', description: 'Optional centered text inside horizontal dividers.' },
      { name: 'orientation', type: `'horizontal' | 'vertical'`, defaultValue: `'horizontal'`, description: 'Direction of the divider line.' },
    ],
  },
  {
    slug: 'empty-state',
    name: 'Empty state',
    category: 'Feedback & Data',
    description: 'Show empty, offline, or error notices with recovery actions.',
    keywords: ['error', 'crash', 'empty', 'fallback'],
    exports: ['EmptyState'],
    cssClasses: ['.mila-empty-state', '.mila-empty-state-title', '.mila-empty-state-desc', '.mila-empty-state-details'],
    tokens: ['--mila-surface', '--mila-divider', '--mila-text-heading'],
    galleryPreview: (
      <div className="mila-empty-state" style={{ padding: 12, gap: 4, width: 210 }}>
        <span className="mila-empty-state-title" style={{ fontSize: 13 }}>No boards found</span>
        <span className="mila-empty-state-desc" style={{ fontSize: 11 }}>Create a board to start.</span>
      </div>
    ),
    Demo: EmptyStateDemo,
    usageCode: `<EmptyState\n  title="Something went wrong"\n  description="Your saved work is safe."\n  details={error.message}\n  actions={<Button variant="primary">Reload</Button>}\n/>`,
    code: `import { Button, EmptyState } from '@the-board-foundation/milaboard-design/react';

export default function EmptyStateExample() {
  return (
    <EmptyState
      title="Something went wrong"
      description="Your saved work is safe. Reload the page to continue."
      details="TypeError: Failed to sync board state"
      detailsLabel="Error details"
      actions={
        <>
          <Button variant="primary">Reload</Button>
          <Button>Export backup</Button>
        </>
      }
    />
  );
}`,
    usage: 'Use EmptyState for zero-item views and recoverable error fallbacks. Expandable details stay collapsed by default.',
    props: [
      { name: 'title', type: 'ReactNode', description: 'Primary notice heading.' },
      { name: 'description', type: 'ReactNode', description: 'Supporting explanation.' },
      { name: 'details', type: 'string', description: 'Optional expandable monospace details.' },
      { name: 'actions', type: 'ReactNode', description: 'Action buttons rendered at the bottom.' },
    ],
  },
  {
    slug: 'panel',
    name: 'Panel',
    category: 'Layout & Surfaces',
    description: 'Group content on a flat or elevated shared surface.',
    keywords: ['card', 'surface', 'container'],
    exports: ['Panel', 'PanelHeader', 'PanelSection', 'PanelFooter'],
    cssClasses: ['.mila-panel', '.mila-panel-elevated', '.mila-header', '.mila-section', '.mila-footer'],
    tokens: ['--mila-surface', '--mila-divider', '--mila-ctx-shadow'],
    galleryPreview: (
      <div className="mila-panel mila-panel-elevated css-panel">
        <div className="mila-header">Board settings</div>
        <div className="mila-section">Manage this board.</div>
      </div>
    ),
    Demo: PanelDemo,
    usageCode: `<Panel elevated>\n  <PanelHeader>Board settings</PanelHeader>\n  <PanelSection>Manage this board.</PanelSection>\n  <PanelFooter><Button variant="primary" size="small">Save</Button></PanelFooter>\n</Panel>`,
    code: `import {
  Button,
  Panel,
  PanelFooter,
  PanelHeader,
  PanelSection,
} from '@the-board-foundation/milaboard-design/react';

export default function PanelExample() {
  return (
    <Panel elevated style={{ maxWidth: 340 }}>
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
}`,
    cssExample: `<div class="mila-panel mila-panel-elevated">\n  <div class="mila-header">Board settings</div>\n  <div class="mila-section">Manage this board.</div>\n</div>`,
    usage: 'Use elevated on page backgrounds and flat Panel inside popups or drawers. Adjacent PanelSection blocks separate automatically with hairlines.',
    props: [
      { name: 'elevated', type: 'boolean', defaultValue: 'false', description: 'Adds border, rounded corners, and elevation shadow.' },
    ],
  },
  {
    slug: 'row',
    name: 'Row',
    category: 'Layout & Surfaces',
    description: 'Show a selectable list row with a board tile or trailing meta.',
    keywords: ['list', 'item', 'board', 'tile'],
    exports: ['Row', 'BoardTile'],
    cssClasses: ['.mila-row', '.mila-row[data-selected="true"]', '.mila-board-tile'],
    tokens: ['--mila-row-hover', '--mila-surface-raised', '--mila-accent'],
    galleryPreview: (
      <div className="mila-row css-row" data-selected="true">
        <span className="mila-board-tile css-tile" />
        <span>My board</span>
      </div>
    ),
    Demo: RowDemo,
    usageCode: `<Row selected leading={<BoardTile color="#f4511c" />} trailing="14 items">\n  Home\n</Row>`,
    code: `import { useState } from 'react';
import { BoardTile, Row } from '@the-board-foundation/milaboard-design/react';

const BOARDS = [
  { id: 'home', label: 'Home', color: '#f4511c', count: '14 items' },
  { id: 'research', label: 'Research / Design', color: '#5882f8', count: '8 items' },
  { id: 'notes', label: 'Quick Notes', color: '#35bd74', count: '3 items' },
];

export default function RowExample() {
  const [selected, setSelected] = useState('home');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxWidth: 340 }}>
      {BOARDS.map((board) => (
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
}`,
    cssExample: `<button class="mila-row" data-selected="true">\n  <span class="mila-board-tile"></span>\n  Home\n</button>`,
    usage: 'Use Row in board pickers and compact lists. Pair with BoardTile for colored board icons.',
    props: [
      { name: 'selected', type: 'boolean', defaultValue: 'false', description: 'Applies active surface background and bold text.' },
      { name: 'leading', type: 'ReactNode', description: 'Optional leading slot such as BoardTile or an icon.' },
      { name: 'trailing', type: 'ReactNode', description: 'Optional right-aligned metadata.' },
    ],
  },
  {
    slug: 'scrollbar',
    name: 'Canvas scrollbars',
    category: 'Layout & Surfaces',
    description: 'Drag-enabled horizontal and vertical scrollbars for zoomed canvases.',
    keywords: ['scroll', 'pan', 'canvas', 'viewport'],
    exports: ['CanvasScrollbars'],
    cssClasses: ['.mila-canvas-scrollbar', '.mila-canvas-scrollbar-x', '.mila-canvas-scrollbar-y', '.mila-canvas-scrollbar-thumb'],
    tokens: ['--mila-scrollbar-track', '--mila-scrollbar-thumb'],
    galleryPreview: (
      <div className="gallery-scrollbar-stage">
        <div className="gallery-scrollbar-cards">
          <div className="gallery-scrollbar-card" />
          <div className="gallery-scrollbar-card" />
        </div>
        <div className="mila-canvas-scrollbar mila-canvas-scrollbar-x">
          <div className="mila-canvas-scrollbar-thumb" style={{ width: '48%', height: 8, transform: 'translateX(28px)' }} />
        </div>
        <div className="mila-canvas-scrollbar mila-canvas-scrollbar-y">
          <div className="mila-canvas-scrollbar-thumb" style={{ width: 8, height: '46%', transform: 'translateY(14px)' }} />
        </div>
      </div>
    ),
    Demo: ScrollbarDemo,
    usageCode: `<CanvasScrollbars\n  transform={transform}\n  documentSize={documentSize}\n  viewportSize={viewportSize}\n  onPanBy={(dx, dy) => panBy(dx, dy)}\n/>`,
    code: `import { useState } from 'react';
import { CanvasScrollbars } from '@the-board-foundation/milaboard-design/react';

export default function CanvasScrollbarsExample() {
  const [offset, setOffset] = useState({ x: -80, y: -40 });

  function panBy(dx: number, dy: number) {
    setOffset((current) => ({
      x: Math.max(-360, Math.min(0, current.x - dx)),
      y: Math.max(-220, Math.min(0, current.y - dy)),
    }));
  }

  return (
    <div style={{ position: 'relative', width: 320, height: 180, overflow: 'hidden', border: '1px solid var(--mila-divider)', borderRadius: 8 }}>
      <div style={{ width: 640, height: 400, padding: 20, transform: \`translate(\${offset.x}px, \${offset.y}px)\` }}>
        <span className="mila-hint">Drag scrollbar thumbs ({Math.round(-offset.x)}, {Math.round(-offset.y)})</span>
      </div>
      <CanvasScrollbars
        transform={{ x: offset.x, y: offset.y, scale: 1 }}
        documentSize={{ width: 640, height: 400 }}
        viewportSize={{ width: 320, height: 180 }}
        onPanBy={panBy}
      />
    </div>
  );
}`,
    usage: 'Place CanvasScrollbars inside a relative overflow-hidden viewport container.',
    props: [
      { name: 'transform', type: '{ x: number; y: number; scale: number }', description: 'Current viewport pan offset and zoom scale.' },
      { name: 'documentSize', type: '{ width: number; height: number } | null', description: 'Total canvas bounds.' },
      { name: 'viewportSize', type: '{ width: number; height: number }', description: 'Visible container dimensions.' },
      { name: 'onPanBy', type: '(dx: number, dy: number) => void', description: 'Called with scroll deltas as thumbs are dragged.' },
    ],
  },
  {
    slug: 'segmented-control',
    name: 'Segmented control',
    category: 'Inputs & Controls',
    description: 'Switch between two or more mutually exclusive choices.',
    keywords: ['toggle', 'radio', 'choice'],
    exports: ['SegmentedControl'],
    cssClasses: ['.mila-segmented', '.mila-segmented-full'],
    tokens: ['--mila-surface-raised', '--mila-surface', '--mila-shadow-sm'],
    galleryPreview: (
      <div className="mila-segmented css-segmented">
        <span>List</span>
        <span>Grid</span>
      </div>
    ),
    Demo: SegmentedDemo,
    usageCode: `<SegmentedControl\n  ariaLabel="Destination"\n  value={view}\n  onValueChange={setView}\n  options={[\n    { value: 'unsorted', label: 'Unsorted' },\n    { value: 'canvas', label: 'Canvas' },\n  ]}\n/>`,
    code: `import { useState } from 'react';
import { SegmentedControl } from '@the-board-foundation/milaboard-design/react';

export default function SegmentedControlExample() {
  const [view, setView] = useState('unsorted');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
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
}`,
    cssExample: `<div class="mila-segmented">\n  <button data-active="true">Unsorted</button>\n  <button>Canvas</button>\n</div>`,
    usage: 'Use SegmentedControl for compact mode toggles such as destination or view type.',
    accessibility: 'Implements role="radiogroup" with role="radio" buttons and Arrow, Home, and End keyboard movement.',
    props: [
      { name: 'options', type: 'readonly SegmentedOption[]', description: 'Options rendered as segmented buttons.' },
      { name: 'value', type: 'string', description: 'Controlled active option value.' },
      { name: 'fullWidth', type: 'boolean', defaultValue: 'false', description: 'Distributes equal width across options.' },
      { name: 'onValueChange', type: '(value: string) => void', description: 'Called when active option changes.' },
    ],
  },
  {
    slug: 'setting-row',
    name: 'Setting row',
    category: 'Layout & Surfaces',
    description: 'Align setting labels, descriptions, and controls in dialogs.',
    keywords: ['settings', 'preferences', 'form', 'row'],
    exports: ['SettingRow', 'PreferenceRow'],
    cssClasses: ['.mila-setting-row', '.mila-setting-label', '.mila-preference-row'],
    tokens: ['--mila-text-label', '--mila-text-body', '--mila-text-muted'],
    galleryPreview: (
      <div className="mila-preference-row" style={{ width: 210, gap: 12 }}>
        <span className="mila-preference-title" style={{ fontSize: 12 }}>Show dot grid</span>
        <span className="mila-switch-track mila-switch-sm" data-checked="true" data-variant="success">
          <span className="mila-switch-knob" />
        </span>
      </div>
    ),
    Demo: SettingRowDemo,
    usageCode: `<SettingRow label="Currency" htmlFor="currency">\n  <Select id="currency">...</Select>\n</SettingRow>\n<PreferenceRow title="Prevent overlap" description="Move nearby cards." checked={val} onCheckedChange={setVal} />`,
    code: `import { useState } from 'react';
import {
  Divider,
  PreferenceRow,
  Select,
  SettingRow,
} from '@the-board-foundation/milaboard-design/react';

export default function SettingRowExample() {
  const [currency, setCurrency] = useState('USD');
  const [overlap, setOverlap] = useState(true);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 460 }}>
      <SettingRow label="Currency" htmlFor="setting-currency" description="Default currency for new tables">
        <Select id="setting-currency" value={currency} onChange={(event) => setCurrency(event.currentTarget.value)}>
          <option value="USD">USD ($)</option>
          <option value="EUR">EUR (€)</option>
          <option value="GBP">GBP (£)</option>
        </Select>
      </SettingRow>
      <Divider />
      <PreferenceRow
        title="Prevent cards from overlapping"
        description="Automatically move nearby cards when editing causes a card to grow."
        checked={overlap}
        onCheckedChange={setOverlap}
      />
    </div>
  );
}`,
    usage: 'Use SettingRow for two-column form fields and PreferenceRow for toggle rows with descriptions.',
    props: [
      { name: 'label / title', type: 'ReactNode', description: 'Setting name shown on the left.' },
      { name: 'description', type: 'ReactNode', description: 'Optional supporting text.' },
      { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Dims row and disables toggle in PreferenceRow.' },
    ],
  },
  {
    slug: 'nav-list',
    name: 'Nav list',
    category: 'Navigation',
    description: 'A vertical list of links or section jumps, with optional group labels.',
    keywords: ['sidebar', 'navigation', 'sections', 'scroll spy', 'menu'],
    exports: ['NavList', 'NavListGroup', 'NavListItem', 'useScrollSpy'],
    cssClasses: ['.mila-nav-list', '.mila-nav-list-group', '.mila-nav-list-label', '.mila-nav-list-item', '.mila-nav-list-icon', '.mila-nav-list-trailing'],
    tokens: ['--mila-row-hover', '--mila-surface-raised', '--mila-text-body', '--mila-radius-lg'],
    galleryPreview: (
      <div className="mila-nav-list gallery-nav-list">
        <div className="mila-nav-list-group">
          <div className="mila-nav-list-label">Workspace</div>
          <span className="mila-nav-list-item" aria-current="page"><span className="mila-nav-list-text">Boards</span><span className="mila-nav-list-trailing">12</span></span>
          <span className="mila-nav-list-item"><span className="mila-nav-list-text">Activity</span></span>
          <span className="mila-nav-list-item"><span className="mila-nav-list-text">Trash</span></span>
        </div>
      </div>
    ),
    Demo: NavListDemo,
    usageCode: `<NavList aria-label="Settings">\n  <NavListGroup label="Settings">\n    <NavListItem href="/settings/account" current>Account</NavListItem>\n    <NavListItem href="/settings/appearance">Appearance</NavListItem>\n  </NavListGroup>\n</NavList>`,
    code: `import { useState } from 'react';
import { NavList, NavListGroup, NavListItem } from '@the-board-foundation/milaboard-design/react';

export default function NavListExample() {
  const [current, setCurrent] = useState('boards');
  return (
    <NavList aria-label="Workspace" style={{ width: 200 }}>
      <NavListGroup label="Workspace">
        <NavListItem current={current === 'boards'} trailing="12" onClick={() => setCurrent('boards')}>Boards</NavListItem>
        <NavListItem current={current === 'activity'} onClick={() => setCurrent('activity')}>Activity</NavListItem>
        <NavListItem current={current === 'trash'} onClick={() => setCurrent('trash')}>Trash</NavListItem>
      </NavListGroup>
      <NavListGroup label="Settings">
        <NavListItem current={current === 'account'} onClick={() => setCurrent('account')}>Account</NavListItem>
        <NavListItem current={current === 'appearance'} onClick={() => setCurrent('appearance')}>Appearance</NavListItem>
      </NavListGroup>
    </NavList>
  );
}`,
    cssExample: `<nav class="mila-nav-list" aria-label="Settings">\n  <div class="mila-nav-list-group">\n    <div class="mila-nav-list-label">Settings</div>\n    <a class="mila-nav-list-item" href="/settings/account" aria-current="page"><span class="mila-nav-list-text">Account</span></a>\n    <a class="mila-nav-list-item" href="/settings/appearance"><span class="mila-nav-list-text">Appearance</span></a>\n  </div>\n</nav>`,
    usage: 'Use NavList for page links and for jumps to sections of a long view. Use vertical Tabs instead when the list switches a panel in place. Items keep their highlight and focus ring inside their own box, so the list works inside a scroll container. To line up item text with content outside the list, move the whole list, not the items.',
    accessibility: 'Renders a nav landmark, so give each NavList an aria-label. The current item gets aria-current: "page" for page links and "location" for section jumps. Items with href render as links. Other items render as buttons.',
    examples: [
      {
        id: 'scroll-spy',
        title: 'Section jumps with scroll spy',
        description: 'useScrollSpy returns the id of the section at the top of a scroll container, so the list marks the section in view.',
        Demo: NavListScrollSpyDemo,
        code: `import { useRef } from 'react';
import { NavList, NavListItem, useScrollSpy } from '@the-board-foundation/milaboard-design/react';

const SECTIONS = [['general', 'General'], ['canvas', 'Canvas'], ['notes', 'Notes']] as const;

export default function ShortcutSections() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const active = useScrollSpy(SECTIONS.map(([id]) => id), { root: scrollRef });
  return (
    <div style={{ display: 'flex', gap: 12, height: 220 }}>
      <NavList aria-label="Shortcut sections" style={{ width: 140 }}>
        {SECTIONS.map(([id, label]) => (
          <NavListItem key={id} href={\`#\${id}\`} current={active === id ? 'location' : undefined}>{label}</NavListItem>
        ))}
      </NavList>
      <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto' }}>
        {SECTIONS.map(([id, label]) => <section key={id}><h4 id={id}>{label}</h4>...</section>)}
      </div>
    </div>
  );
}`,
      },
    ],
    props: [
      { name: 'NavList', type: `ComponentProps<'nav'>`, description: 'The nav landmark. Set aria-label.' },
      { name: 'NavListGroup label', type: 'ReactNode', description: 'Optional heading above a group of items.' },
      { name: 'NavListItem href', type: 'string', description: 'Renders the item as a link. Without href, the item is a button.' },
      { name: 'NavListItem current', type: `boolean | 'page' | 'location' | 'step'`, description: 'Marks the current item. true sets aria-current="page".' },
      { name: 'NavListItem icon', type: 'ReactNode', description: 'Icon before the label.' },
      { name: 'NavListItem trailing', type: 'ReactNode', description: 'Count or badge after the label.' },
      { name: 'useScrollSpy(ids, options)', type: '{ root?: RefObject<HTMLElement>; offset?: number }', defaultValue: 'offset: 16', description: 'Returns the id of the current section. Uses the window when root is not set.' },
    ],
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    category: 'Navigation',
    description: 'Organize related views into horizontal or vertical panels.',
    keywords: ['tablist', 'navigation', 'panel'],
    exports: ['Tabs', 'TabList', 'Tab', 'TabPanel'],
    cssClasses: ['.mila-tabs', '.mila-tab', '.mila-tabs-vertical', '.mila-tab-vertical'],
    tokens: ['--mila-accent', '--mila-divider', '--mila-surface-raised'],
    galleryPreview: (
      <div className="mila-tabs css-tabs">
        <span className="mila-tab" aria-selected="true">Boards</span>
        <span className="mila-tab">Activity</span>
      </div>
    ),
    Demo: TabsDemo,
    usageCode: `<Tabs defaultValue="boards">\n  <TabList>\n    <Tab value="boards">Boards</Tab>\n    <Tab value="activity">Activity</Tab>\n  </TabList>\n  <TabPanel value="boards">...</TabPanel>\n  <TabPanel value="activity">...</TabPanel>\n</Tabs>`,
    code: `import { Tab, TabList, TabPanel, Tabs } from '@the-board-foundation/milaboard-design/react';

export default function TabsExample() {
  return (
    <Tabs defaultValue="boards" style={{ maxWidth: 460, width: '100%' }}>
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
  );
}`,
    cssExample: `<div class="mila-tabs">\n  <button class="mila-tab" aria-selected="true">Boards</button>\n  <button class="mila-tab">Activity</button>\n</div>`,
    usage: 'Use horizontal tabs inside popups and orientation="vertical" inside settings dialogs.',
    accessibility: 'Automatically selects the first tab when uncontrolled and links each Tab to its TabPanel with aria-controls and aria-labelledby.',
    examples: [
      {
        id: 'vertical-tabs',
        title: 'Vertical orientation',
        Demo: TabsVerticalDemo,
        code: `import { Tab, TabList, TabPanel, Tabs } from '@the-board-foundation/milaboard-design/react';

export default function VerticalTabsExample() {
  return (
    <Tabs orientation="vertical" defaultValue="account" style={{ display: 'flex', gap: 16, maxWidth: 440 }}>
      <TabList style={{ width: 140, flexShrink: 0 }}>
        <Tab value="account">Account</Tab>
        <Tab value="appearance">Appearance</Tab>
        <Tab value="privacy">Privacy</Tab>
      </TabList>
      <div style={{ flex: 1 }}>
        <TabPanel value="account">
          <span className="mila-hint">Manage profile and email.</span>
        </TabPanel>
        <TabPanel value="appearance">
          <span className="mila-hint">Choose light or dark theme.</span>
        </TabPanel>
        <TabPanel value="privacy">
          <span className="mila-hint">Control history and backups.</span>
        </TabPanel>
      </div>
    </Tabs>
  );
}`,
      },
    ],
    props: [
      { name: 'value', type: 'string', description: 'Controlled active tab value.' },
      { name: 'defaultValue', type: 'string', description: 'Initial active tab value.' },
      { name: 'orientation', type: `'horizontal' | 'vertical'`, defaultValue: `'horizontal'`, description: 'Layout and arrow-key direction.' },
      { name: 'onValueChange', type: '(value: string) => void', description: 'Called when active tab changes.' },
    ],
  },
  {
    slug: 'toolbar',
    name: 'Toolbar',
    category: 'Navigation',
    description: 'Group icon buttons and labeled actions in a floating bar.',
    keywords: ['tools', 'drawing', 'actions', 'bar'],
    exports: ['Toolbar', 'ToolbarButton', 'ToolbarDivider', 'ToolbarAction'],
    cssClasses: ['.mila-toolbar', '.mila-toolbar-btn', '.mila-toolbar-divider', '.mila-toolbar-action'],
    tokens: ['--mila-menu-bg', '--mila-menu-hover', '--mila-ctx-shadow'],
    galleryPreview: (
      <div className="mila-toolbar">
        <span className="mila-toolbar-btn" aria-pressed="true">✎</span>
        <span className="mila-toolbar-btn">↖</span>
        <span className="mila-toolbar-divider" />
        <span className="mila-toolbar-btn">⌫</span>
      </div>
    ),
    Demo: ToolbarDemo,
    usageCode: `<Toolbar ariaLabel="Drawing tools">\n  <ToolbarButton pressed={tool === 'pen'} aria-label="Pen" onClick={() => setTool('pen')} />\n  <ToolbarDivider />\n  <ToolbarAction label="Color" icon={<Swatch />} onClick={openColors} />\n</Toolbar>`,
    code: `import { useState } from 'react';
import {
  Toolbar,
  ToolbarAction,
  ToolbarButton,
  ToolbarDivider,
} from '@the-board-foundation/milaboard-design/react';

export default function ToolbarExample() {
  const [tool, setTool] = useState('pen');

  return (
    <Toolbar ariaLabel="Drawing tools">
      <ToolbarButton pressed={tool === 'pen'} aria-label="Pen" onClick={() => setTool('pen')}>
        ✎
      </ToolbarButton>
      <ToolbarButton pressed={tool === 'select'} aria-label="Select" onClick={() => setTool('select')}>
        ↖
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
}`,
    usage: 'Use ToolbarButton for floating toolbars and ToolbarAction for vertical icon-and-label sidebars.',
    accessibility: 'Sets role="toolbar" on the container and aria-pressed on active tool buttons.',
    props: [
      { name: 'ariaLabel', type: 'string', defaultValue: `'Toolbar'`, description: 'Accessible label for the toolbar.' },
      { name: 'pressed', type: 'boolean', description: 'Active state on ToolbarButton or ToolbarAction.' },
    ],
  },
  {
    slug: 'top-bar',
    name: 'Top bar',
    category: 'Navigation',
    description: 'Display workspace breadcrumbs on the left and tool triggers on the right.',
    keywords: ['header', 'navbar', 'topbar', 'badge'],
    exports: ['TopBar', 'TopBarButton'],
    cssClasses: ['.mila-topbar', '.mila-topbar-bordered', '.mila-topbar-btn', '.mila-topbar-badge'],
    tokens: ['--mila-surface', '--mila-divider', '--mila-accent'],
    galleryPreview: (
      <div className="gallery-topbar-frame">
        <div className="mila-topbar mila-topbar-bordered" style={{ height: 36, padding: '0 10px' }}>
          <div className="mila-topbar-left" style={{ gap: 6, fontSize: 12, fontWeight: 600, color: 'var(--mila-text-heading)' }}>
            <span className="mila-board-tile mila-board-tile-sm" style={{ background: '#5882f8' }} />
            <span className="gallery-ellipsis">Home / Design</span>
          </div>
          <div className="mila-topbar-right">
            <span className="mila-topbar-btn" style={{ minWidth: 26, height: 26, padding: 0 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </span>
            <span className="mila-topbar-btn" style={{ minWidth: 26, height: 26, padding: 0 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span className="mila-topbar-badge">3</span>
            </span>
          </div>
        </div>
        <div className="gallery-topbar-canvas">
          <div className="gallery-scrollbar-card" style={{ height: 34 }} />
          <div className="gallery-scrollbar-card" style={{ height: 34 }} />
        </div>
      </div>
    ),
    Demo: TopBarDemo,
    usageCode: `<TopBar\n  left={<Breadcrumb items={crumbs} />}\n  right={<TopBarButton ariaLabel="Notifications" badgeCount={3} />}\n/>`,
    code: `import { useState } from 'react';
import {
  Breadcrumb,
  TopBar,
  TopBarButton,
  type BreadcrumbItem,
} from '@the-board-foundation/milaboard-design/react';

const CRUMBS: BreadcrumbItem[] = [
  { id: 'home', label: 'Home', color: '#4a5568' },
  { id: 'design', label: 'Design', color: '#5882f8' },
];

export default function TopBarExample() {
  const [count, setCount] = useState(3);

  return (
    <div className="mila-panel mila-panel-elevated" style={{ maxWidth: 460, width: '100%' }}>
      <TopBar
        left={<Breadcrumb items={CRUMBS} />}
        right={
          <>
            <TopBarButton ariaLabel="Search">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </TopBarButton>
            <TopBarButton ariaLabel="Notifications" badgeCount={count} onClick={() => setCount(0)}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </TopBarButton>
          </>
        }
      />
    </div>
  );
}`,
    usage: 'Combine TopBar with Breadcrumb on the left and TopBarButton actions on the right.',
    accessibility: 'TopBarButton supports ariaLabel, aria-expanded, and hides decorative badge counts from screen readers when summarized in ariaLabel.',
    props: [
      { name: 'left', type: 'ReactNode', description: 'Left-aligned slot, usually Breadcrumb.' },
      { name: 'right', type: 'ReactNode', description: 'Right-aligned actions slot.' },
      { name: 'showBottomBorder', type: 'boolean', defaultValue: 'true', description: 'Shows a 1px bottom hairline.' },
      { name: 'badgeCount', type: 'number', defaultValue: '0', description: 'Numeric count badge on TopBarButton.' },
    ],
  },
];
