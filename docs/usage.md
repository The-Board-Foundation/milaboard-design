# Usage

## Install from a Sibling Repo or Git

Add the package to `package.json`:

```json
{
  "devDependencies": {
    "@the-board-foundation/milaboard-design": "file:../milaboard-design"
  }
}
```

Or install from a Git repository URL when hosted remotely.

## Standard Web Apps

Import the combined stylesheet once in your app entry:

```ts
import '@the-board-foundation/milaboard-design';
```

Or import only the tokens if your app uses Tailwind or custom component classes:

```css
@import '@the-board-foundation/milaboard-design/fonts.css';
@import '@the-board-foundation/milaboard-design/tokens.css';
```

Toggle dark mode by adding `.dark` or `data-theme="dark"` on `<html>`. If neither `.light` nor `.dark` is set, tokens follow `prefers-color-scheme: dark`.

## Browser Extensions

Copy `src/fonts.css`, `src/tokens.css`, `src/primitives.css`, and `fonts/*` into your extension build output (for example `dist/design/css/` and `dist/design/fonts/` so relative `../fonts/...` URLs resolve cleanly), then link them in `popup.html` or `options.html`:

```html
<link rel="stylesheet" href="design/css/fonts.css" />
<link rel="stylesheet" href="design/css/tokens.css" />
<link rel="stylesheet" href="design/css/primitives.css" />
<link rel="stylesheet" href="popup.css" />
```

## Shadow DOM Overlays

`src/tokens.css` targets both `:root` and `:host`. You can inline `tokens.css` directly into a Shadow DOM `<style>` tag so injected drawers and buttons inherit the exact Milaboard palette and system dark mode without leaking styles onto host pages.

## React Components

Build the package before consuming its React entry point, then import the shared styles and components:

```sh
bun install
bun run build:react
```

```tsx
import '@the-board-foundation/milaboard-design';
import { Button, Field, Input } from '@the-board-foundation/milaboard-design/react';

function Example() {
  return (
    <form>
      <Field label="Board name" htmlFor="board-name">
        <Input id="board-name" />
      </Field>
      <Button type="submit" variant="primary">Save</Button>
    </form>
  );
}
```

The React entry requires React 18 or 19. Portal-based overlays (`Modal`, `Drawer`, `MediaViewer`, `Popover`, `Tooltip`, `Toast`, `ContextMenu`, `MenuSubmenu`, and floating `SearchPalette`) also use `react-dom` as an optional peer dependency.

Exported components and helpers:

- Primitives: `Button`, `Input`, `PasswordInput`, `Textarea`, `AutoResizingTextarea`, `Select`, `Field`, `Badge`, `Banner`, `Divider`, `Spinner`, `Kbd`, `ShortcutHint`, `Chip`
- Layout and surfaces: `Panel`, `PanelHeader`, `PanelSection`, `PanelFooter`, `Row`, `BoardTile`, `Breadcrumb`, `Collapsible`, `Toolbar`, `ToolbarButton`, `ToolbarDivider`, `ToolbarAction`, `Card`, `CardHeader`, `CardBody`, `CardFooter`, `ColorSwatchCard`, `SettingRow`, `PreferenceRow`, `EmptyState`, `TopBar`, `TopBarButton`, `CanvasScrollbars`
- Controls: `Checkbox`, `ChoiceCard`, `ToggleIndicator`, `Switch`, `Tabs`, `TabList`, `Tab`, `TabPanel`, `SegmentedControl`, `Slider`, `CopyButton`, `CopyField`, `ColorPicker`, `DEFAULT_COLOR_PRESETS`, `ITEM_ACCENT_PRESETS`, `TextMarkPalette`, `NOTE_TEXT_COLORS`, `NOTE_HIGHLIGHT_COLORS`, `Dropzone`
- Navigation: `NavList`, `NavListGroup`, `NavListItem`, `useScrollSpy`
- Overlays: `Modal`, `ModalHeader`, `ModalBody`, `ModalFooter`, `Drawer`, `DrawerHeader`, `DrawerBody`, `DrawerFooter`, `MediaViewer`, `MediaNavigation`, `Popover`, `Tooltip`, `Toast`
- Menus: `ContextMenu`, `MenuSurface`, `MenuItem`, `MenuCheckboxItem`, `MenuSeparator`, `MenuSubmenu`, `MenuFooter`
- Date and time: `Calendar`, `TimeFields`, `isValidCalendarDate`, `parseCalendarDate`, `utcCalendarDate`
- Composite: `Avatar`, `AccountMenu`, `SearchPalette`, `Progress`, `UploadQueue`, `EmojiPicker`, `DEFAULT_EMOJI_GROUPS`
- Utilities: `getContrastForeground`, `usePopupPosition`, `focusFirstMenuControl`, `handleContextMenuKeyDown`

Components accept native element props and `className`; form controls, cards, rows, and buttons forward refs. Buttons default to `type="button"`. Provide labels for form controls and use `type="submit"` for form submission.

## Component Guide

Run `bun run dev` to view the local guide. Run `bun run build` to build both the React entry and the static guide in `dist/site`. The existing CSS exports and standalone `preview.html` remain available without React.
