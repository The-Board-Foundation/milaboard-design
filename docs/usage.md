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
