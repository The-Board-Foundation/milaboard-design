import { useState } from 'react';
import {
  AutoResizingTextarea,
  Button,
  Calendar,
  Checkbox,
  ColorPicker,
  CopyButton,
  CopyField,
  Dropzone,
  EmojiPicker,
  Field,
  Input,
  ITEM_ACCENT_PRESETS,
  PasswordInput,
  Select,
  Slider,
  Switch,
  Textarea,
  TextMarkPalette,
  TimeFields,
  ToggleIndicator,
} from '../../../react';
import type { ComponentEntry } from './types';

function ButtonDemo() {
  return (
    <div className="demo-row-wrap">
      <Button variant="primary">Save changes</Button>
      <Button>Cancel</Button>
      <Button variant="ghost">More options</Button>
      <Button variant="danger">Delete</Button>
      <Button variant="link">Learn more</Button>
    </div>
  );
}

function ButtonSizesDemo() {
  return (
    <div className="demo-stack demo-width-md">
      <div className="demo-row-wrap">
        <Button variant="primary" size="small">Small primary</Button>
        <Button size="small">Small secondary</Button>
        <Button disabled>Disabled</Button>
      </div>
      <Button variant="primary" fullWidth>Full width action</Button>
    </div>
  );
}

function CalendarDemo() {
  const [date, setDate] = useState('2026-11-18');
  const [time, setTime] = useState('09:30');
  const [use24Hour, setUse24Hour] = useState(false);

  return (
    <div className="demo-stack">
      <div className="demo-row-between">
        <span className="mila-hint">Selected: {date || 'None'}{time ? ` at ${time}` : ' (no time)'}</span>
        <Switch size="sm" checked={use24Hour} onCheckedChange={setUse24Hour} label="24-hour" />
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
          use24HourTime={use24Hour}
        />
      </div>
    </div>
  );
}

function CalendarCompactDemo() {
  const [date, setDate] = useState('2026-11-20');
  return (
    <Calendar
      compact
      showYearNavigation={false}
      defaultMonth={{ year: 2026, month: 11 }}
      today="2026-11-14"
      minDate="2026-11-14"
      selectedDate={date}
      onSelect={setDate}
    />
  );
}

function CheckboxDemo() {
  const [keepContent, setKeepContent] = useState(true);
  const [selectAll, setSelectAll] = useState(false);
  return (
    <div className="demo-stack">
      <Checkbox checked={keepContent} onCheckedChange={setKeepContent} label="Keep example content" />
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

function ColorPickerDemo() {
  const [mode, setMode] = useState<'fill' | 'accent'>('fill');
  const [color, setColor] = useState<string | null>('#5882f8');
  return (
    <div className="demo-stack">
      <div className="demo-row-wrap">
        <Button size="small" variant={mode === 'fill' ? 'primary' : 'secondary'} onClick={() => setMode('fill')}>
          Background
        </Button>
        <Button size="small" variant={mode === 'accent' ? 'primary' : 'secondary'} onClick={() => setMode('accent')}>
          Top strip
        </Button>
      </div>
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

function CopyFieldDemo() {
  return (
    <div className="demo-stack demo-width-md">
      <CopyField value="https://milaboard.org/publish/board-123" ariaLabel="Public link" />
      <div>
        <CopyButton text="https://milaboard.org/publish/board-123" label="Copy URL" />
      </div>
    </div>
  );
}

function DropzoneDemo() {
  const [files, setFiles] = useState<string[]>([]);
  return (
    <div className="demo-stack demo-width-md">
      <Dropzone onFiles={picked => setFiles(picked.map(file => file.name))} />
      {files.length > 0 && <p className="mila-hint" role="status">Selected: {files.join(', ')}</p>}
    </div>
  );
}

function EmojiPickerDemo() {
  const [selected, setSelected] = useState<string | null>('🎨');
  return (
    <div className="demo-stack demo-width-lg">
      <EmojiPicker selectedEmoji={selected} onSelect={setSelected} />
      <span className="mila-hint">Selected emoji: {selected || 'None'}</span>
    </div>
  );
}

function FieldDemo() {
  const [value, setValue] = useState('');
  const error = value.length > 0 && value.length < 3 ? 'Use at least 3 characters.' : '';
  return (
    <div className="demo-width-md">
      <Field
        label="Board name"
        htmlFor="demo-field-name"
        hint="Visible to everyone invited to this board."
        error={error}
        required
      >
        <Input
          id="demo-field-name"
          value={value}
          onChange={event => setValue(event.currentTarget.value)}
          placeholder="Type fewer than 3 characters to test error"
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

function SelectDemo() {
  const [visibility, setVisibility] = useState('private');
  return (
    <div className="demo-stack demo-width-md">
      <Field label="Visibility" htmlFor="demo-select-visibility">
        <Select
          id="demo-select-visibility"
          value={visibility}
          onChange={event => setVisibility(event.currentTarget.value)}
        >
          <option value="private">Private</option>
          <option value="shared">Shared</option>
          <option value="public">Read-only link</option>
        </Select>
      </Field>
      <span className="mila-hint">Selected: {visibility}</span>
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

function SwitchDemo() {
  const [enabled, setEnabled] = useState(true);
  return (
    <Switch
      checked={enabled}
      onCheckedChange={setEnabled}
      variant="success"
      label="Enable read-only link"
    />
  );
}

function SwitchVariantsDemo() {
  const [alerts, setAlerts] = useState(false);
  return (
    <div className="demo-stack">
      <Switch checked={alerts} onCheckedChange={setAlerts} size="sm" variant="accent" label="Desktop alerts (small)" />
      <Switch disabled defaultChecked label="Disabled active switch" />
      <div className="demo-row-wrap">
        <span className="mila-hint">Passive indicator:</span>
        <ToggleIndicator checked={alerts} size="sm" variant="accent" />
      </div>
    </div>
  );
}

function TextMarkPaletteDemo() {
  const [textColor, setTextColor] = useState<string | null>('blue');
  const [highlight, setHighlight] = useState<string | null>('yellow');
  return (
    <div className="demo-stack">
      <TextMarkPalette
        textColor={textColor}
        highlight={highlight}
        onTextColor={setTextColor}
        onHighlight={setHighlight}
      />
      <span className="mila-hint">Text: {textColor ?? 'default'}, Highlight: {highlight ?? 'none'}</span>
    </div>
  );
}

function TextMarkTableDemo() {
  const [textColor, setTextColor] = useState<string | null>('orange');
  const [highlight, setHighlight] = useState<string | null>('blue');
  return (
    <TextMarkPalette
      variant="table"
      textColor={textColor}
      highlight={highlight}
      onTextColor={setTextColor}
      onHighlight={setHighlight}
    />
  );
}

function TextareaDemo() {
  const [note, setNote] = useState('First line of a note.\nSecond line grows as you type.');
  return (
    <div className="demo-stack demo-width-md">
      <Field label="Description" htmlFor="demo-textarea-desc">
        <Textarea id="demo-textarea-desc" rows={3} placeholder="What is this board for?" />
      </Field>
      <Field label="Auto-resizing note" htmlFor="demo-textarea-auto">
        <AutoResizingTextarea
          id="demo-textarea-auto"
          value={note}
          onChange={event => setNote(event.currentTarget.value)}
        />
      </Field>
    </div>
  );
}

export const inputEntries: ComponentEntry[] = [
  {
    slug: 'button',
    name: 'Button',
    category: 'Inputs & Controls',
    description: 'Start an action.',
    keywords: ['cta', 'action', 'submit', 'danger', 'link'],
    exports: ['Button'],
    cssClasses: ['.mila-btn', '.mila-btn-primary', '.mila-btn-secondary', '.mila-btn-ghost', '.mila-btn-danger', '.mila-btn-link', '.mila-btn-sm', '.mila-btn-full'],
    tokens: ['--mila-accent', '--mila-accent-hover', '--mila-edge', '--mila-err-bg', '--mila-err-text'],
    galleryPreview: (
      <>
        <span className="mila-btn mila-btn-primary">Save changes</span>
        <span className="mila-btn mila-btn-secondary">Cancel</span>
      </>
    ),
    Demo: ButtonDemo,
    usageCode: `<Button variant="primary">Save changes</Button>\n<Button>Cancel</Button>\n<Button variant="ghost">More options</Button>\n<Button variant="danger">Delete</Button>\n<Button variant="link">Learn more</Button>`,
    code: `import { Button } from '@the-board-foundation/milaboard-design/react';

export default function ButtonExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      <Button variant="primary">Save changes</Button>
      <Button>Cancel</Button>
      <Button variant="ghost">More options</Button>
      <Button variant="danger">Delete</Button>
      <Button variant="link">Learn more</Button>
    </div>
  );
}`,
    cssExample: `<button type="button" class="mila-btn mila-btn-primary">Save changes</button>`,
    usage: 'Reserve variant="primary" for one main action per view. Use secondary, ghost, danger, or link for supporting actions. Buttons default to type="button".',
    accessibility: 'Always use descriptive text or an aria-label on icon-only buttons. Pass type="submit" when submitting a form.',
    examples: [
      {
        id: 'sizes-and-disabled',
        title: 'Sizes, full width, and disabled state',
        Demo: ButtonSizesDemo,
        code: `import { Button } from '@the-board-foundation/milaboard-design/react';

export default function ButtonSizesExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 340 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        <Button variant="primary" size="small">Small primary</Button>
        <Button size="small">Small secondary</Button>
        <Button disabled>Disabled</Button>
      </div>
      <Button variant="primary" fullWidth>Full width action</Button>
    </div>
  );
}`,
      },
    ],
    props: [
      { name: 'variant', type: `'primary' | 'secondary' | 'ghost' | 'link' | 'danger'`, defaultValue: `'secondary'`, description: 'Visual style of the button.' },
      { name: 'size', type: `'small' | 'default'`, defaultValue: `'default'`, description: 'Height and padding size.' },
      { name: 'fullWidth', type: 'boolean', defaultValue: 'false', description: 'Expands button width to 100%.' },
      { name: 'type', type: `'button' | 'submit' | 'reset'`, defaultValue: `'button'`, description: 'HTML button behavior.' },
    ],
  },
  {
    slug: 'calendar',
    name: 'Calendar',
    category: 'Inputs & Controls',
    description: 'Pick a Gregorian calendar date and optional time of day.',
    keywords: ['date', 'time', 'picker', 'schedule'],
    exports: ['Calendar', 'TimeFields', 'isValidCalendarDate', 'parseCalendarDate', 'utcCalendarDate'],
    cssClasses: ['.mila-calendar', '.mila-calendar-grid', '.mila-calendar-day', '.mila-time-fields', '.mila-time-select'],
    tokens: ['--mila-accent', '--mila-surface', '--mila-surface-raised', '--mila-divider'],
    galleryPreview: (
      <div className="mila-calendar gallery-calendar">
        <div className="mila-calendar-nav"><span className="mila-calendar-title">November</span></div>
        <div className="mila-calendar-grid">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={i} className="mila-calendar-weekday">{d}</span>)}
          {[15, 16, 17, 18, 19, 20, 21].map(day => (
            <span key={day} className="mila-calendar-day mila-calendar-day-compact" aria-pressed={day === 18 ? 'true' : undefined}>{day}</span>
          ))}
        </div>
      </div>
    ),
    Demo: CalendarDemo,
    usageCode: `<Calendar selectedDate={date} onSelect={setDate} />\n<TimeFields value={time} onChange={setTime} onClear={() => setTime('')} />`,
    code: `import { useState } from 'react';
import { Calendar, Switch, TimeFields } from '@the-board-foundation/milaboard-design/react';

export default function CalendarExample() {
  const [date, setDate] = useState('2026-11-18');
  const [time, setTime] = useState('09:30');
  const [use24Hour, setUse24Hour] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <span className="mila-hint">
          Selected: {date || 'None'}{time ? \` at \${time}\` : ' (no time)'}
        </span>
        <Switch size="sm" checked={use24Hour} onCheckedChange={setUse24Hour} label="24-hour" />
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
          use24HourTime={use24Hour}
        />
      </div>
    </div>
  );
}`,
    usage: 'Calendar uses ISO YYYY-MM-DD date strings and handles month and year navigation. Pair with TimeFields when tasks include a specific time.',
    accessibility: 'Uses role="grid", column headers for weekdays, aria-pressed on the selected day, and full spoken date labels.',
    examples: [
      {
        id: 'compact-min-date',
        title: 'Compact mode with minimum date',
        description: 'Hide year buttons and disable days before today.',
        Demo: CalendarCompactDemo,
        code: `import { useState } from 'react';
import { Calendar } from '@the-board-foundation/milaboard-design/react';

export default function CompactCalendarExample() {
  const [date, setDate] = useState('2026-11-20');

  return (
    <Calendar
      compact
      showYearNavigation={false}
      defaultMonth={{ year: 2026, month: 11 }}
      today="2026-11-14"
      minDate="2026-11-14"
      selectedDate={date}
      onSelect={setDate}
    />
  );
}`,
      },
    ],
    props: [
      { name: 'month', type: 'CalendarMonth', description: 'Controlled visible year and 1-based month.' },
      { name: 'selectedDate', type: 'string | null', description: 'Selected ISO date (YYYY-MM-DD).' },
      { name: 'minDate', type: 'string | null', description: 'Earliest selectable ISO date.' },
      { name: 'compact', type: 'boolean', defaultValue: 'false', description: 'Uses smaller 28px day cells.' },
      { name: 'onSelect', type: '(isoDate: string) => void', description: 'Called when a day cell is chosen.' },
    ],
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    category: 'Inputs & Controls',
    description: 'Select one or more independent options.',
    keywords: ['check', 'boolean', 'indeterminate'],
    exports: ['Checkbox'],
    cssClasses: ['.mila-checkbox-label', '.mila-checkbox'],
    tokens: ['--mila-accent'],
    galleryPreview: (
      <div className="mila-checkbox-label">
        <span className="gallery-check" aria-hidden="true">✓</span>
        <span>Keep example content</span>
      </div>
    ),
    Demo: CheckboxDemo,
    usageCode: `<Checkbox checked={keepContent} onCheckedChange={setKeepContent} label="Keep example content" />`,
    code: `import { useState } from 'react';
import { Checkbox } from '@the-board-foundation/milaboard-design/react';

export default function CheckboxExample() {
  const [keepContent, setKeepContent] = useState(true);
  const [selectAll, setSelectAll] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Checkbox checked={keepContent} onCheckedChange={setKeepContent} label="Keep example content" />
      <Checkbox
        checked={selectAll}
        indeterminate={!selectAll}
        onCheckedChange={setSelectAll}
        label="Select all items"
      />
      <Checkbox disabled label="Locked setting" />
    </div>
  );
}`,
    cssExample: `<label class="mila-checkbox-label"><input type="checkbox" class="mila-checkbox" /> Keep example content</label>`,
    usage: 'Use Checkbox for independent boolean flags or multi-selection lists. Use Switch for settings that take effect immediately.',
    accessibility: 'Uses a native input[type="checkbox"] element and sets element.indeterminate when indeterminate is true.',
    props: [
      { name: 'checked', type: 'boolean', description: 'Controlled checked state.' },
      { name: 'indeterminate', type: 'boolean', defaultValue: 'false', description: 'Shows a mixed selection indicator.' },
      { name: 'onCheckedChange', type: '(checked: boolean) => void', description: 'Called when checked state changes.' },
      { name: 'label', type: 'ReactNode', description: 'Optional label rendered beside the checkbox.' },
    ],
  },
  {
    slug: 'color-picker',
    name: 'Color picker',
    category: 'Inputs & Controls',
    description: 'Choose preset, suggested, text, highlight, or custom colors.',
    keywords: ['palette', 'swatch', 'color', 'theme', 'text', 'highlight', 'formatting'],
    exports: [
      'ColorPicker',
      'DEFAULT_COLOR_PRESETS',
      'ITEM_ACCENT_PRESETS',
      'TextMarkPalette',
      'NOTE_TEXT_COLORS',
      'NOTE_HIGHLIGHT_COLORS',
    ],
    cssClasses: [
      '.mila-color-picker',
      '.mila-color-grid',
      '.mila-color-swatch',
      '.mila-color-custom',
      '.mila-text-mark-palette',
      '.mila-text-mark-grid',
      '.mila-text-mark-swatch',
    ],
    tokens: ['--mila-menu-border', '--mila-outline-strong', '--mila-menu-bg', '--mila-ctx-divider'],
    galleryPreview: (
      <div className="mila-color-grid gallery-color-grid">
        {ITEM_ACCENT_PRESETS.slice(0, 5).map(preset => (
          <span key={preset.value} className="mila-color-swatch" style={{ backgroundColor: preset.value }} />
        ))}
      </div>
    ),
    Demo: ColorPickerDemo,
    usageCode: `<ColorPicker\n  mode="fill"\n  value={color}\n  onChange={setColor}\n  suggestedColors={['#e8f5e9', '#fff3e0']}\n/>\n<TextMarkPalette textColor={textColor} highlight={highlight} onTextColor={setTextColor} onHighlight={setHighlight} />`,
    code: `import { useState } from 'react';
import { Button, ColorPicker } from '@the-board-foundation/milaboard-design/react';

export default function ColorPickerExample() {
  const [mode, setMode] = useState<'fill' | 'accent'>('fill');
  const [color, setColor] = useState<string | null>('#5882f8');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button size="small" variant={mode === 'fill' ? 'primary' : 'secondary'} onClick={() => setMode('fill')}>
          Background
        </Button>
        <Button size="small" variant={mode === 'accent' ? 'primary' : 'secondary'} onClick={() => setMode('accent')}>
          Top strip
        </Button>
      </div>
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
}`,
    usage: 'Use ColorPicker for card backgrounds or accent strips, and TextMarkPalette for rich-text foreground and highlight colors with shared rectangular swatches.',
    accessibility: 'All color and text-mark swatches expose aria-pressed states and text labels inside role="group" containers.',
    examples: [
      {
        id: 'text-and-highlight',
        title: 'Text color and highlight palette',
        description: 'Pick foreground ink and background highlight colors for rich-text notes.',
        Demo: TextMarkPaletteDemo,
        code: `import { useState } from 'react';
import { TextMarkPalette } from '@the-board-foundation/milaboard-design/react';

export default function TextHighlightPaletteExample() {
  const [textColor, setTextColor] = useState<string | null>('blue');
  const [highlight, setHighlight] = useState<string | null>('yellow');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <TextMarkPalette
        textColor={textColor}
        highlight={highlight}
        onTextColor={setTextColor}
        onHighlight={setHighlight}
      />
      <span className="mila-hint">
        Text: {textColor ?? 'default'}, Highlight: {highlight ?? 'none'}
      </span>
    </div>
  );
}`,
      },
      {
        id: 'table-cell-marks',
        title: 'Table cell marks',
        description: 'Use variant="table" for compact lettered tiles inside table menus.',
        Demo: TextMarkTableDemo,
        code: `import { useState } from 'react';
import { TextMarkPalette } from '@the-board-foundation/milaboard-design/react';

export default function TableCellMarksExample() {
  const [textColor, setTextColor] = useState<string | null>('orange');
  const [highlight, setHighlight] = useState<string | null>('blue');

  return (
    <TextMarkPalette
      variant="table"
      textColor={textColor}
      highlight={highlight}
      onTextColor={setTextColor}
      onHighlight={setHighlight}
    />
  );
}`,
      },
    ],
    props: [
      { name: 'value', type: 'string | null', description: 'Selected hex color, "transparent", or null.' },
      { name: 'mode', type: `'fill' | 'accent'`, defaultValue: `'fill'`, description: 'Draws full swatch fills or top accent bars in ColorPicker.' },
      { name: 'presets', type: 'readonly ColorPreset[]', defaultValue: 'ITEM_ACCENT_PRESETS', description: 'Preset color swatches.' },
      { name: 'suggestedColors', type: 'readonly string[]', defaultValue: '[]', description: 'Optional second row of up to 5 board colors.' },
      { name: 'allowTransparent', type: 'boolean', defaultValue: 'false', description: 'Adds a transparent swatch in fill mode.' },
      { name: 'onChange', type: '(value: string | null) => void', description: 'Called when a ColorPicker color is selected.' },
      { name: 'textColor', type: 'string | null', defaultValue: 'null', description: 'Selected text color key in TextMarkPalette.' },
      { name: 'highlight', type: 'string | null', defaultValue: 'null', description: 'Selected highlight color key in TextMarkPalette.' },
      { name: 'variant', type: `'note' | 'table'`, defaultValue: `'note'`, description: 'Standard swatches or compact lettered tiles in TextMarkPalette.' },
    ],
  },
  {
    slug: 'copy-field',
    name: 'Copy field',
    category: 'Inputs & Controls',
    description: 'Display a read-only link with a one-click copy button.',
    keywords: ['clipboard', 'share', 'url', 'copy'],
    exports: ['CopyField', 'CopyButton'],
    cssClasses: ['.mila-copy-field', '.mila-copy-btn'],
    tokens: ['--mila-edge', '--mila-success'],
    galleryPreview: (
      <div className="mila-copy-field gallery-copy">
        <span className="mila-input"><span className="gallery-ellipsis">milaboard.org/publish</span></span>
        <span className="mila-btn mila-copy-btn">Copy</span>
      </div>
    ),
    Demo: CopyFieldDemo,
    usageCode: `<CopyField value="https://milaboard.org/publish/board-123" />\n<CopyButton text="https://milaboard.org/publish/board-123" />`,
    code: `import { CopyButton, CopyField } from '@the-board-foundation/milaboard-design/react';

export default function CopyFieldExample() {
  const url = 'https://milaboard.org/publish/board-123';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 340 }}>
      <CopyField value={url} ariaLabel="Public link" />
      <div>
        <CopyButton text={url} label="Copy URL" />
      </div>
    </div>
  );
}`,
    usage: 'CopyField selects its read-only text on focus so users can still copy manually if clipboard access fails. CopyButton works standalone with rounded corners.',
    accessibility: 'Provides an aria-label on the read-only input and switches CopyButton label to copiedLabel after writing to clipboard.',
    props: [
      { name: 'value', type: 'string', description: 'Text shown in CopyField and copied on click.' },
      { name: 'label', type: 'string', defaultValue: `'Copy link'`, description: 'Default button text.' },
      { name: 'copiedLabel', type: 'string', defaultValue: `'Copied'`, description: 'Confirmation text shown after copy.' },
      { name: 'onCopy', type: '() => void', description: 'Called when clipboard write succeeds.' },
      { name: 'onCopyError', type: '(error: Error) => void', description: 'Called if clipboard access fails.' },
    ],
  },
  {
    slug: 'dropzone',
    name: 'Dropzone',
    category: 'Inputs & Controls',
    description: 'Upload files with drag-and-drop or a file picker button.',
    keywords: ['upload', 'file', 'drag', 'drop', 'image'],
    exports: ['Dropzone'],
    cssClasses: ['.mila-dropzone', '.mila-dropzone-title', '.mila-dropzone-tip'],
    tokens: ['--mila-edge', '--mila-accent', '--mila-surface'],
    galleryPreview: (
      <div className="mila-dropzone gallery-dropzone">
        <span className="mila-dropzone-title" style={{ fontSize: 12 }}>Drop files here</span>
        <span className="mila-btn mila-btn-primary mila-btn-sm">Upload files</span>
      </div>
    ),
    Demo: DropzoneDemo,
    usageCode: `<Dropzone accept="image/*" onFiles={(files) => uploadFiles(files)} />`,
    code: `import { useState } from 'react';
import { Dropzone } from '@the-board-foundation/milaboard-design/react';

export default function DropzoneExample() {
  const [files, setFiles] = useState<string[]>([]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 340 }}>
      <Dropzone accept="image/*" onFiles={(picked) => setFiles(picked.map((file) => file.name))} />
      {files.length > 0 && (
        <p className="mila-hint" role="status">
          Selected: {files.join(', ')}
        </p>
      )}
    </div>
  );
}`,
    usage: 'Tracks nested drag-enter and drag-leave events to avoid highlight flicker and opens a native file picker when the button is clicked.',
    accessibility: 'Renders a visible primary button and a labeled file input for keyboard and screen reader users.',
    props: [
      { name: 'onFiles', type: '(files: File[]) => void', description: 'Called with selected or dropped files.' },
      { name: 'accept', type: 'string', defaultValue: `'image/*'`, description: 'File types accepted by the file input.' },
      { name: 'multiple', type: 'boolean', defaultValue: 'true', description: 'Allows selecting multiple files.' },
      { name: 'buttonLabel', type: 'string', defaultValue: `'Upload files'`, description: 'Label for the trigger button.' },
    ],
  },
  {
    slug: 'emoji-picker',
    name: 'Emoji picker',
    category: 'Inputs & Controls',
    description: 'Browse, search, and pick emojis with skin tone options.',
    keywords: ['emoji', 'reaction', 'callout', 'icon'],
    exports: ['EmojiPicker', 'DEFAULT_EMOJI_GROUPS'],
    cssClasses: ['.mila-emoji-picker', '.mila-emoji-sidebar', '.mila-emoji-grid', '.mila-emoji-btn'],
    tokens: ['--mila-menu-bg', '--mila-menu-hover', '--mila-accent'],
    galleryPreview: (
      <div className="gallery-emoji-shell">
        <span className="mila-input gallery-emoji-bar">Search emojis...</span>
        <div className="gallery-emoji-body">
          <div className="gallery-emoji-tabs">
            <span data-active="true">Smileys</span>
            <span>Objects</span>
            <span>Symbols</span>
          </div>
          <div className="gallery-emoji-grid">
            {['😀', '😁', '😂', '🎨', '🚀', '👍', '💡', '✅', '⚠️', '🎯'].map(emoji => (
              <span
                key={emoji}
                className="mila-emoji-btn"
                aria-pressed={emoji === '🎨' ? 'true' : undefined}
              >
                {emoji}
              </span>
            ))}
          </div>
        </div>
        <div className="gallery-emoji-tones">
          <span>✋</span><span>✋🏻</span><span>✋🏽</span><span>✋🏿</span>
        </div>
      </div>
    ),
    Demo: EmojiPickerDemo,
    usageCode: `<EmojiPicker selectedEmoji={emoji} onSelect={setEmoji} />`,
    code: `import { useState } from 'react';
import { EmojiPicker } from '@the-board-foundation/milaboard-design/react';

export default function EmojiPickerExample() {
  const [selected, setSelected] = useState<string | null>('🎨');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 460 }}>
      <EmojiPicker selectedEmoji={selected} onSelect={setSelected} />
      <span className="mila-hint">Selected emoji: {selected || 'None'}</span>
    </div>
  );
}`,
    usage: 'Includes starter emoji groups and skin tone controls. Pass a larger catalog via the groups prop for full board reactions or callout icons.',
    accessibility: 'Uses role="dialog", labeled category navigation, aria-pressed tone and emoji buttons, and Escape to close when onClose is provided.',
    props: [
      { name: 'groups', type: 'readonly EmojiGroup[]', defaultValue: 'DEFAULT_EMOJI_GROUPS', description: 'Categories and emoji entries.' },
      { name: 'selectedEmoji', type: 'string | null', defaultValue: 'null', description: 'Currently active emoji.' },
      { name: 'showSkinTones', type: 'boolean', defaultValue: 'true', description: 'Shows skin tone selector buttons.' },
      { name: 'onSelect', type: '(emoji: string) => void', description: 'Called when an emoji is picked.' },
    ],
  },
  {
    slug: 'field',
    name: 'Field',
    category: 'Inputs & Controls',
    description: 'Pair a form control with a label, hint, and error message.',
    keywords: ['form', 'label', 'hint', 'validation', 'error'],
    exports: ['Field'],
    cssClasses: ['.mila-field', '.mila-field-label-row', '.mila-field-required', '.mila-field-error'],
    tokens: ['--mila-text-label', '--mila-text-muted', '--mila-err-text'],
    galleryPreview: (
      <div className="mila-field gallery-input">
        <span className="mila-field-label-row">Board name <span className="mila-field-required">*</span></span>
        <span className="mila-input">Roadmap</span>
        <span className="mila-hint">Visible to members.</span>
      </div>
    ),
    Demo: FieldDemo,
    usageCode: `<Field label="Board name" htmlFor="board" hint="Visible to members." error={error} required>\n  <Input id="board" />\n</Field>`,
    code: `import { useState } from 'react';
import { Field, Input } from '@the-board-foundation/milaboard-design/react';

export default function FieldExample() {
  const [value, setValue] = useState('');
  const error = value.length > 0 && value.length < 3 ? 'Use at least 3 characters.' : '';

  return (
    <div style={{ maxWidth: 340 }}>
      <Field
        label="Board name"
        htmlFor="board-name"
        hint="Visible to everyone invited to this board."
        error={error}
        required
      >
        <Input
          id="board-name"
          value={value}
          onChange={(event) => setValue(event.currentTarget.value)}
          placeholder="Enter board name"
        />
      </Field>
    </div>
  );
}`,
    usage: 'Pass htmlFor matching the child control id, or omit htmlFor to wrap a single form control inside a label element.',
    accessibility: 'Renders validation errors inside an alert region (role="alert") and associates the label with the control.',
    props: [
      { name: 'label', type: 'ReactNode', description: 'Visible field label.' },
      { name: 'htmlFor', type: 'string', description: 'ID of the target form control.' },
      { name: 'hint', type: 'ReactNode', description: 'Helper text rendered below the control.' },
      { name: 'error', type: 'ReactNode', description: 'Validation error rendered with role="alert".' },
      { name: 'required', type: 'boolean', defaultValue: 'false', description: 'Shows a required indicator beside the label.' },
    ],
  },
  {
    slug: 'input',
    name: 'Input',
    category: 'Inputs & Controls',
    description: 'Enter a single line of text or toggle password visibility.',
    keywords: ['text', 'password', 'form'],
    exports: ['Input', 'PasswordInput'],
    cssClasses: ['.mila-input', '.mila-password-wrap', '.mila-password-input', '.mila-password-toggle'],
    tokens: ['--mila-input-bg', '--mila-edge', '--mila-edge-hover', '--mila-edge-focus'],
    galleryPreview: <span className="mila-input gallery-input">Board name</span>,
    Demo: InputDemo,
    usageCode: `<Field label="Board name" htmlFor="board-name">\n  <Input id="board-name" placeholder="My board" />\n</Field>\n<PasswordInput placeholder="Password" />`,
    code: `import { Field, Input, PasswordInput } from '@the-board-foundation/milaboard-design/react';

export default function InputExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 340 }}>
      <Field label="Board name" htmlFor="board-input">
        <Input id="board-input" placeholder="My board" />
      </Field>
      <Field label="Password" htmlFor="password-input">
        <PasswordInput id="password-input" defaultValue="secret-value" />
      </Field>
    </div>
  );
}`,
    cssExample: `<input class="mila-input" type="text" placeholder="My board" />`,
    usage: 'Use Input for single-line values and PasswordInput when users need a visibility toggle.',
    accessibility: 'Always pair Input and PasswordInput with a visible label. PasswordInput manages aria-pressed on its toggle button.',
    props: [
      { name: 'className', type: 'string', description: 'Additional classes merged with .mila-input.' },
      { name: 'showLabel', type: 'string', defaultValue: `'Show password'`, description: 'Aria label for PasswordInput toggle when hidden.' },
      { name: 'hideLabel', type: 'string', defaultValue: `'Hide password'`, description: 'Aria label for PasswordInput toggle when shown.' },
    ],
  },
  {
    slug: 'select',
    name: 'Select',
    category: 'Inputs & Controls',
    description: 'Choose one option from a native dropdown list.',
    keywords: ['dropdown', 'picker', 'option'],
    exports: ['Select'],
    cssClasses: ['.mila-select'],
    tokens: ['--mila-input-bg', '--mila-edge', '--mila-edge-focus'],
    galleryPreview: (
      <span className="mila-select gallery-input">
        Private <span className="gallery-chevron">⌄</span>
      </span>
    ),
    Demo: SelectDemo,
    usageCode: `<Field label="Visibility" htmlFor="visibility">\n  <Select id="visibility" defaultValue="private">\n    <option value="private">Private</option>\n    <option value="shared">Shared</option>\n  </Select>\n</Field>`,
    code: `import { useState } from 'react';
import { Field, Select } from '@the-board-foundation/milaboard-design/react';

export default function SelectExample() {
  const [visibility, setVisibility] = useState('private');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 340 }}>
      <Field label="Visibility" htmlFor="visibility-select">
        <Select
          id="visibility-select"
          value={visibility}
          onChange={(event) => setVisibility(event.currentTarget.value)}
        >
          <option value="private">Private</option>
          <option value="shared">Shared</option>
          <option value="public">Read-only link</option>
        </Select>
      </Field>
      <span className="mila-hint">Selected: {visibility}</span>
    </div>
  );
}`,
    cssExample: `<select class="mila-select"><option>Private</option></select>`,
    usage: 'Provide native option elements as children. Forwards refs and all standard HTML select attributes.',
    accessibility: 'Always label Select with Field or an external label element.',
    props: [
      { name: 'className', type: 'string', description: 'Additional classes merged with .mila-select.' },
      { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Prevents user interaction.' },
    ],
  },
  {
    slug: 'slider',
    name: 'Slider',
    category: 'Inputs & Controls',
    description: 'Adjust a numeric value along a track with an optional detent.',
    keywords: ['range', 'zoom', 'scale'],
    exports: ['Slider'],
    cssClasses: ['.mila-slider', '.mila-slider-track', '.mila-slider-detent', '.mila-slider-thumb'],
    tokens: ['--mila-edge', '--mila-text-heading', '--mila-accent'],
    galleryPreview: (
      <div className="mila-slider gallery-slider">
        <div className="mila-slider-track">
          <span className="mila-slider-detent" style={{ left: '50%' }} />
          <span className="mila-slider-thumb" style={{ left: '62%' }} />
        </div>
      </div>
    ),
    Demo: SliderDemo,
    usageCode: `<Slider ariaLabel="Zoom" value={zoom} min={40} max={160} step={5} centerDetent={100} onValueChange={setZoom} />`,
    code: `import { useState } from 'react';
import { Button, Slider } from '@the-board-foundation/milaboard-design/react';

export default function SliderExample() {
  const [zoom, setZoom] = useState(100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 340 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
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
        formatValueText={(value) => \`\${value}%\`}
      />
    </div>
  );
}`,
    usage: 'Supports pointer dragging, track clicks, and stepped values. Use centerDetent to mark a natural default such as 100% zoom.',
    accessibility: 'Implements role="slider" with aria-valuemin, aria-valuemax, aria-valuenow, aria-valuetext, and Arrow, PageUp/PageDown, Home, and End keys.',
    props: [
      { name: 'value', type: 'number', description: 'Controlled numeric value.' },
      { name: 'min', type: 'number', defaultValue: '0', description: 'Minimum allowed value.' },
      { name: 'max', type: 'number', defaultValue: '100', description: 'Maximum allowed value.' },
      { name: 'step', type: 'number', defaultValue: '1', description: 'Step increment.' },
      { name: 'centerDetent', type: 'number', description: 'Optional marker dot position along the track.' },
      { name: 'onValueChange', type: '(value: number) => void', description: 'Called as the slider moves.' },
    ],
  },
  {
    slug: 'switch',
    name: 'Switch',
    category: 'Inputs & Controls',
    description: 'Toggle an immediate on or off setting.',
    keywords: ['toggle', 'boolean', 'setting'],
    exports: ['Switch', 'ToggleIndicator'],
    cssClasses: ['.mila-switch', '.mila-switch-track', '.mila-switch-knob', '.mila-switch-sm', '.mila-switch-md'],
    tokens: ['--mila-toggle-off', '--mila-knob-off', '--mila-accent', '--mila-success'],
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
    usageCode: `<Switch checked={enabled} onCheckedChange={setEnabled} variant="success" label="Enable read-only link" />`,
    code: `import { useState } from 'react';
import { Switch } from '@the-board-foundation/milaboard-design/react';

export default function SwitchExample() {
  const [enabled, setEnabled] = useState(true);

  return (
    <Switch
      checked={enabled}
      onCheckedChange={setEnabled}
      variant="success"
      label="Enable read-only link"
    />
  );
}`,
    usage: 'Use Switch for settings that apply immediately. Use ToggleIndicator only inside another interactive control such as a custom button or menu item.',
    accessibility: 'Sets role="switch", aria-checked, and connects the optional label via aria-labelledby.',
    examples: [
      {
        id: 'variants-and-indicator',
        title: 'Sizes, disabled state, and passive indicator',
        Demo: SwitchVariantsDemo,
        code: `import { useState } from 'react';
import { Switch, ToggleIndicator } from '@the-board-foundation/milaboard-design/react';

export default function SwitchVariantsExample() {
  const [alerts, setAlerts] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Switch
        checked={alerts}
        onCheckedChange={setAlerts}
        size="sm"
        variant="accent"
        label="Desktop alerts (small)"
      />
      <Switch disabled defaultChecked label="Disabled active switch" />
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span className="mila-hint">Passive indicator:</span>
        <ToggleIndicator checked={alerts} size="sm" variant="accent" />
      </div>
    </div>
  );
}`,
      },
    ],
    props: [
      { name: 'checked', type: 'boolean', description: 'Controlled switch state.' },
      { name: 'defaultChecked', type: 'boolean', defaultValue: 'false', description: 'Initial state when uncontrolled.' },
      { name: 'size', type: `'sm' | 'md'`, defaultValue: `'md'`, description: 'Track and knob dimensions.' },
      { name: 'variant', type: `'accent' | 'success'`, defaultValue: `'accent'`, description: 'Active track color.' },
      { name: 'onCheckedChange', type: '(checked: boolean) => void', description: 'Called when toggled.' },
    ],
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    category: 'Inputs & Controls',
    description: 'Enter multiple lines of text, with optional auto-resize.',
    keywords: ['multiline', 'note', 'comment', 'autoresize'],
    exports: ['Textarea', 'AutoResizingTextarea'],
    cssClasses: ['.mila-textarea'],
    tokens: ['--mila-input-bg', '--mila-edge', '--mila-edge-focus'],
    galleryPreview: <span className="mila-textarea gallery-input gallery-textarea">Description</span>,
    Demo: TextareaDemo,
    usageCode: `<Textarea rows={3} placeholder="Description" />\n<AutoResizingTextarea value={note} onChange={(e) => setNote(e.target.value)} />`,
    code: `import { useState } from 'react';
import { AutoResizingTextarea, Field, Textarea } from '@the-board-foundation/milaboard-design/react';

export default function TextareaExample() {
  const [note, setNote] = useState('First line of a note.');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 340 }}>
      <Field label="Description" htmlFor="description-input">
        <Textarea id="description-input" rows={3} placeholder="What is this board for?" />
      </Field>
      <Field label="Auto-resizing note" htmlFor="auto-note-input">
        <AutoResizingTextarea
          id="auto-note-input"
          value={note}
          onChange={(event) => setNote(event.currentTarget.value)}
        />
      </Field>
    </div>
  );
}`,
    cssExample: `<textarea class="mila-textarea" rows="3" placeholder="Description"></textarea>`,
    usage: 'Use Textarea for fixed multi-line fields and AutoResizingTextarea when height should match typed content.',
    accessibility: 'Associate every textarea with a visible label.',
    props: [
      { name: 'autoResize', type: 'boolean', defaultValue: 'false', description: 'Adjusts height to fit content as the user types.' },
      { name: 'onContentHeightChange', type: '(height: number) => void', description: 'Reports updated scrollHeight when autoResize is enabled.' },
    ],
  },
];
