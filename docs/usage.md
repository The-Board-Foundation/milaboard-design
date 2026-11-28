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
import { Button, Input } from '@the-board-foundation/milaboard-design/react';

function Example() {
  return <form><label className="mila-field">Board name<Input /></label><Button type="submit" variant="primary">Save</Button></form>;
}
```

The React entry requires React 18 or 19. It includes `Button`, `Input`, `Textarea`, `Select`, `Badge`, and `Banner`. Components accept native element props and `className`; form controls and buttons also forward refs. Buttons default to `type="button"`. Provide labels for form controls and use `type="submit"` for form submission.

## Component Guide

Run `bun run dev` to view the local guide. Run `bun run build` to build both the React entry and the static guide in `dist/site`. The existing CSS exports and standalone `preview.html` remain available without React.
