# Milaboard Design

Framework-free design system for Milaboard web apps, browser extensions, and companion tools.

## Contents

- `src/tokens.css`: Canonical `--mila-*` color, surface, border, typography, radius, and shadow tokens for light and dark themes.
- `src/fonts.css`: `@font-face` rules for `Inter` (variable) and `RobotoMono`.
- `src/primitives.css`: Plain CSS primitives (`mila-*` classes) for flat panels, hairline dividers, buttons, inputs, tabs, rows, and banners.
- `src/index.css`: Combined entry stylesheet importing fonts, tokens, and primitives.
- `fonts/`: Bundled `InterVariable` and `RobotoMono` WOFF2 font files and license notices.
- `brand/`: Canonical Milaboard SVG mark assets.
- `preview.html`: Standalone static showcase page for light and dark surfaces.

See [docs/guidelines.md](docs/guidelines.md) for visual rules and [docs/usage.md](docs/usage.md) for integration instructions.
