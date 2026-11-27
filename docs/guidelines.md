# Milaboard Visual Guidelines

Use these rules in every Milaboard web app, browser extension, and companion tool so all products feel like one family.

## 1. Neutral Gray Surfaces

- Light shell background: `#ebedee` (`--mila-page-bg`).
- Light panel surface: `#ffffff` (`--mila-surface`).
- Dark shell background: `#1d1d1d` (`--mila-page-bg`).
- Dark panel surface: `#2c2c2c` (`--mila-surface`), dark inputs `#292929` (`--mila-input-bg`), dark raised controls `#333333` (`--mila-surface-raised`), dark borders `#4a4a4a` (`--mila-edge`).
- Do not use blue-tinted dark grays (such as `#15171c` or `#1d1e22`).

## 2. Flat Panels Over Stacked Cards

- Build popups, sidebars, and drawers as one calm surface separated by `1px solid var(--mila-divider)` hairlines.
- Avoid wrapping every form group in nested bordered boxes inside a padded container.
- Use elevated cards only on full-page views sitting on `--mila-page-bg` (such as settings pages or login pages).

## 3. Typography

- Use `Inter` (`--mila-font-sans`) for all interface controls, labels, lists, and body text.
- Use `Georgia` (`--mila-font-serif`) only for prominent page titles on auth or welcome screens.
- Keep compact UI text sizes between `11px` (`--mila-text-xs`) and `14px` (`--mila-text-lg`).

## 4. Restrained Accent Color

- `#f4511c` (`--mila-accent`) is reserved for one clear primary action per view and active tab indicators.
- Never place two full-width orange buttons on screen at the same time.
- Focused text inputs use neutral gray (`--mila-edge-focus`), not orange.

## 5. Crisp Corners and Clean Rows

- Inputs, buttons, and small controls use `4px` (`--mila-radius-md`).
- Hoverable list rows and chips use `6px` (`--mila-radius-lg`).
- Floating panels and popovers use `8px` (`--mila-radius-xl`) to `12px` (`--mila-radius-2xl`) with `--mila-ctx-shadow`.
- Board picker rows are borderless with a subtle hover background (`--mila-row-hover`) and a rounded colored square tile (`--mila-board-tile`).

## 6. Brand Mark

- Use the white line-art mark from `brand/milaboard-mark-glyph.svg` inside a dark circular badge (`--mila-logo-bg`).
