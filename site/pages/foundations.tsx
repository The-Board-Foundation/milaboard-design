import { useEffect, useState, type ReactNode } from 'react';
import { CodeBlock } from './highlight';
import { Page } from './page';

type Token = { token: string; label: string; note?: string };

export const foundationPages: Array<{ slug: string; title: string; summary: string }> = [
  { slug: 'color', title: 'Color', summary: 'Neutral surfaces, text roles, status colors, and the orange accent.' },
  { slug: 'typography', title: 'Typography', summary: 'Font families, the compact type scale, and font weights.' },
  { slug: 'radius', title: 'Radius', summary: 'Corner sizes for controls, rows, panels, and boards.' },
  { slug: 'elevation', title: 'Elevation', summary: 'Shadows for floating surfaces and the layer order for overlays.' },
  { slug: 'motion', title: 'Motion', summary: 'Transition durations and reduced-motion behavior.' },
];

/** Re-renders when the active theme changes, so computed token values stay current. */
function useThemeVersion() {
  const [version, setVersion] = useState(0);
  useEffect(() => {
    const bump = () => setVersion(value => value + 1);
    const observer = new MutationObserver(bump);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', bump);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', bump);
    };
  }, []);
  return version;
}

function readToken(token: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(token).trim();
}

function TokenValue({ token }: { token: string }) {
  useThemeVersion();
  const value = readToken(token);
  if (!value) return null;
  const short = value.startsWith('#') ? value : value.replace(/\s+/g, ' ');
  return <span className="fd-value" title={value}>{short}</span>;
}

function SwatchGrid({ tokens }: { tokens: Token[] }) {
  return (
    <div className="fd-swatches">
      {tokens.map(({ token, label, note }) => (
        <div className="fd-swatch" key={token}>
          <div className="fd-swatch-chip" style={{ background: `var(${token})` }} />
          <strong>{label}</strong>
          <code>{token}</code>
          <TokenValue token={token} />
          {note && <p>{note}</p>}
        </div>
      ))}
    </div>
  );
}

function Scale({ prefix, steps }: { prefix: string; steps: string[] }) {
  return (
    <div className="fd-scale">
      {steps.map(step => {
        const token = `--mila-${prefix}${step}`;
        return (
          <div key={token} className="fd-scale-step">
            <div style={{ background: `var(${token})` }} />
            <code>{step || prefix.replace(/-$/, '')}</code>
            <TokenValue token={token} />
          </div>
        );
      })}
    </div>
  );
}

function TokenTable({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="api-table-wrap">
      <table className="api-table">
        <thead><tr>{head.map(cell => <th key={cell}>{cell}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

function Rules({ items }: { items: ReactNode[] }) {
  return <ul className="fd-rules">{items.map((item, index) => <li key={index}>{item}</li>)}</ul>;
}

function ColorPage() {
  return (
    <Page group="Foundations" title="Color" description="Neutral gray surfaces and one restrained orange accent give Milaboard its visual language.">
      <p>Use the semantic tokens in components and app code. They change value with the active theme. The base scales exist so that the semantic tokens have a source. Do not use them directly in components. Values on this page show the current theme. Use the theme button in the top bar to compare light and dark.</p>

      <h2>Accent</h2>
      <SwatchGrid tokens={[
        { token: '--mila-accent', label: 'Accent', note: 'One primary action per view and active tab indicators.' },
        { token: '--mila-accent-hover', label: 'Accent hover', note: 'Hover state of accent controls.' },
        { token: '--mila-link-title', label: 'Link title', note: 'Accent text. Lighter in dark mode for contrast.' },
        { token: '--mila-highlight', label: 'Highlight', note: 'Search matches and marked text.' },
      ]} />
      <Rules items={[
        'Never show two full-width orange buttons at the same time.',
        <>Focused inputs use a neutral border (<code>--mila-edge-focus</code>), not orange.</>,
      ]} />

      <h2>Surfaces</h2>
      <SwatchGrid tokens={[
        { token: '--mila-page-bg', label: 'Page', note: 'App shell behind panels and boards.' },
        { token: '--mila-surface', label: 'Surface', note: 'Panels, cards, and dialogs.' },
        { token: '--mila-surface-raised', label: 'Raised', note: 'Raised controls on a surface.' },
        { token: '--mila-input-bg', label: 'Input', note: 'Text fields and selects.' },
        { token: '--mila-menu-bg', label: 'Menu', note: 'Menus, popovers, and palettes.' },
        { token: '--mila-row-hover', label: 'Row hover', note: 'Hover background for list rows.' },
      ]} />
      <Rules items={[
        <>Build popups, sidebars, and drawers as one flat surface. Separate sections with <code>1px solid var(--mila-divider)</code> lines, not nested bordered boxes.</>,
        <>Use elevated cards only on full-page views that sit on <code>--mila-page-bg</code>, such as settings or sign-in pages.</>,
        'Dark grays stay neutral. Do not use blue-tinted dark grays.',
      ]} />

      <h2>Text</h2>
      <div className="fd-text-roles">
        {[
          ['--mila-text-heading', 'Heading', 'Page and section titles'],
          ['--mila-text-primary', 'Primary', 'Main content and values'],
          ['--mila-text-label', 'Label', 'Form labels and row titles'],
          ['--mila-text-body', 'Body', 'Descriptions and secondary text'],
          ['--mila-text-muted', 'Muted', 'Hints, metadata, and placeholders'],
        ].map(([token, label, use]) => (
          <div key={token} className="fd-text-role">
            <span style={{ color: `var(${token})` }}>{label}</span>
            <code>{token}</code>
            <span className="fd-text-use">{use}</span>
            <TokenValue token={token} />
          </div>
        ))}
      </div>

      <h2>Borders</h2>
      <SwatchGrid tokens={[
        { token: '--mila-divider', label: 'Divider', note: 'Hairlines between sections and rows.' },
        { token: '--mila-edge', label: 'Edge', note: 'Borders of inputs and controls.' },
        { token: '--mila-edge-hover', label: 'Edge hover', note: 'Control border on hover.' },
        { token: '--mila-edge-focus', label: 'Edge focus', note: 'Control border and focus ring.' },
      ]} />

      <h2>Status</h2>
      <p>Each status has a background, a border, and a text token. Use the three together so that contrast stays correct in both themes.</p>
      <div className="fd-status">
        {[['ok', 'Success', 'Changes saved.'], ['warn', 'Warning', 'You are offline. Changes sync later.'], ['err', 'Error', 'Upload failed. Try again.']].map(([key, label, text]) => (
          <div key={key} className="fd-status-box" style={{ background: `var(--mila-${key}-bg)`, borderColor: `var(--mila-${key}-border)`, color: `var(--mila-${key}-text)` }}>
            <strong>{label}</strong>
            <span>{text}</span>
            <code>--mila-{key}-bg / -border / -text</code>
          </div>
        ))}
      </div>
      <SwatchGrid tokens={[
        { token: '--mila-success', label: 'Success', note: 'Status dots and icons.' },
        { token: '--mila-danger', label: 'Danger', note: 'Destructive icons and fills.' },
        { token: '--mila-danger-text', label: 'Danger text', note: 'Destructive menu items and errors.' },
      ]} />

      <h2>Tool and avatar colors</h2>
      <p>Board tools and avatars use these fixed colors. They do not change with the theme.</p>
      <SwatchGrid tokens={['blue', 'green', 'pink', 'sky', 'comment', 'red', 'yellow'].map(name => ({ token: `--mila-tool-${name}`, label: name[0].toUpperCase() + name.slice(1) }))} />

      <h2>Base scales</h2>
      <p>The neutral scale is the source for dark mode. The cool ink scale is the source for light mode text and dividers.</p>
      <h3>Neutral</h3>
      <Scale prefix="n-" steps={['50', '100', '150', '200', '300', '400', '500', '600', '700', '800', '850', '900']} />
      <h3>Cool ink</h3>
      <Scale prefix="c-" steps={['50', '100', '200', '300', '400', '500', '600', '700', '800', '950']} />

      <h2>Theme</h2>
      <p>Tokens follow the system preference by default. To select a theme, set <code>data-theme</code> on the document root, or add the <code>dark</code> or <code>light</code> class. The same selectors work on a Shadow DOM host.</p>
      <CodeBlock code={'<html data-theme="dark">'} language="html" />
    </Page>
  );
}

const typeScale: Array<[string, number, string]> = [
  ['--mila-text-2xs', 10, 'Badges and small metadata'],
  ['--mila-text-xs', 11, 'Captions, section labels, and hints'],
  ['--mila-text-sm', 12, 'Secondary rows and small controls'],
  ['--mila-text-md', 13, 'Default control and menu text'],
  ['--mila-text-lg', 14, 'Body text and larger controls'],
  ['--mila-text-board-title', 15, 'Board titles'],
  ['--mila-text-xl', 16, 'Panel titles'],
  ['--mila-text-header-title', 22, 'Header titles'],
  ['--mila-text-auth-heading', 24, 'Sign-in and welcome headings'],
];

function TypographyPage() {
  return (
    <Page group="Foundations" title="Typography" description="Type styles for clear, compact Milaboard interfaces.">
      <h2>Font families</h2>
      <div className="fd-fonts">
        <div className="fd-font">
          <span className="fd-font-aa">Aa</span>
          <div>
            <strong>Inter</strong> <code>--mila-font-sans</code>
            <p>All controls, labels, lists, and body text.</p>
            <p className="fd-font-glyphs">ABCDEFGHIJKLM abcdefghijklm 0123456789</p>
          </div>
        </div>
        <div className="fd-font">
          <span className="fd-font-aa" style={{ fontFamily: 'var(--mila-font-serif)' }}>Aa</span>
          <div>
            <strong>Georgia</strong> <code>--mila-font-serif</code>
            <p>Only prominent titles on sign-in and welcome screens.</p>
            <p className="fd-font-glyphs" style={{ fontFamily: 'var(--mila-font-serif)' }}>ABCDEFGHIJKLM abcdefghijklm 0123456789</p>
          </div>
        </div>
        <div className="fd-font">
          <span className="fd-font-aa" style={{ fontFamily: 'var(--mila-font-mono)' }}>Aa</span>
          <div>
            <strong>Roboto Mono</strong> <code>--mila-font-mono</code>
            <p>Code, keyboard shortcuts, and fixed-width values.</p>
            <p className="fd-font-glyphs" style={{ fontFamily: 'var(--mila-font-mono)' }}>ABCDEFGHIJKLM abcdefghijklm 0123456789</p>
          </div>
        </div>
      </div>
      <p>The package includes Inter and Roboto Mono. Import the shared stylesheet or <code>fonts.css</code> to load them. Georgia comes from the operating system.</p>

      <h2>Type scale</h2>
      <p>Compact interface text stays between 11px and 14px. Use the larger sizes only for titles.</p>
      <TokenTable head={['Token', 'Size', 'Sample', 'Use']}>
        {typeScale.map(([token, size, use]) => (
          <tr key={token}>
            <td><code>{token}</code></td>
            <td>{size}px</td>
            <td><span className="fd-type-sample" style={{ fontSize: `var(${token})` }}>Plan the next sprint</span></td>
            <td>{use}</td>
          </tr>
        ))}
      </TokenTable>

      <h2>Interface scale</h2>
      <p>Every size token multiplies its base size by <code>--mila-ui-scale</code>. The default is <code>1</code>. Change it on a container to make all text inside it larger or smaller.</p>
      <CodeBlock code={`.compact-panel {\n  --mila-ui-scale: 0.9;\n}`} language="css" />

      <h2>Weights</h2>
      <div className="fd-weights">
        {[[400, 'Regular', 'Body text and descriptions'], [500, 'Medium', 'Tabs, segmented controls, and field labels'], [600, 'Semibold', 'Buttons, titles, headings, and emphasis']].map(([weight, name, use]) => (
          <div key={weight}>
            <span style={{ fontWeight: weight as number }}>{name}</span>
            <code>{weight}</code>
            <p>{use}</p>
          </div>
        ))}
      </div>
    </Page>
  );
}

const radii: Array<[string, string]> = [
  ['--mila-radius-xs', 'Keyboard keys and color swatches'],
  ['--mila-radius-sm', 'Cards, segmented controls, and small icon buttons'],
  ['--mila-radius-md', 'Inputs, buttons, and small controls'],
  ['--mila-radius-lg', 'Menu items, list rows, and toolbar buttons'],
  ['--mila-radius-xl', 'Panels, modals, drawers, and the search palette'],
  ['--mila-radius-2xl', 'Menus and toolbars'],
  ['--mila-radius-board', 'Board surfaces. Not used by package components.'],
  ['--mila-radius-pill', 'Switches, sliders, avatars, and spinners'],
];

function RadiusPage() {
  return (
    <Page group="Foundations" title="Radius" description="Crisp corners on controls and softer corners on floating surfaces.">
      <p>Small elements use small corners. Corners get larger as surfaces get larger and float higher.</p>
      <div className="fd-radii">
        {radii.map(([token, use]) => (
          <div key={token} className="fd-radius">
            <div className="fd-radius-box" style={{ borderRadius: `var(${token})` }} />
            <code>{token}</code>
            <TokenValue token={token} />
            <p>{use}</p>
          </div>
        ))}
      </div>
      <Rules items={[
        <>Inputs, buttons, and small controls use <code>--mila-radius-md</code> (4px).</>,
        <>Hoverable rows and menu items use <code>--mila-radius-lg</code> (6px).</>,
        <>Floating panels use <code>--mila-radius-xl</code> (8px) or <code>--mila-radius-2xl</code> (12px), with <code>--mila-ctx-shadow</code>.</>,
      ]} />
    </Page>
  );
}

const layers: Array<[string, string]> = [
  ['--mila-z-raised', 'Elements raised inside a surface. For app code.'],
  ['--mila-z-sticky', 'Sticky headers and columns. For app code.'],
  ['--mila-z-bar', 'Sticky top bars. For app code.'],
  ['--mila-z-panel', 'Drawers and side panels'],
  ['--mila-z-float', 'Floating account menu'],
  ['--mila-z-modal', 'Modals, media viewer, and floating search palette'],
  ['--mila-z-toast', 'Toasts and the floating upload queue'],
  ['--mila-z-popover', 'Popovers'],
  ['--mila-z-menu', 'Context menus and menus opened from a trigger'],
  ['--mila-z-tooltip', 'Tooltips'],
];

function ElevationPage() {
  return (
    <Page group="Foundations" title="Elevation" description="Shadows show which surfaces float. The layer scale decides which surface is on top.">
      <h2>Shadows</h2>
      <p>Most surfaces are flat. Use a shadow only when a surface floats above other content.</p>
      <div className="fd-shadows">
        {[
          ['--mila-shadow-sm', 'Small', 'Cards, switch knobs, slider thumbs, and segmented controls.'],
          ['--mila-ctx-shadow', 'Floating', 'Popovers, the search palette, drawers, the account menu, and tooltips.'],
          ['--mila-shadow-modal', 'Modal', 'Dialogs above a dimmed background.'],
        ].map(([token, label, use]) => (
          <div key={token} className="fd-shadow">
            <div className="fd-shadow-card" style={{ boxShadow: `var(${token})` }}><strong>{label}</strong></div>
            <code>{token}</code>
            <p>{use}</p>
          </div>
        ))}
      </div>
      <p>In dark mode, shadows use black at a higher opacity, so floating surfaces stay visible on dark backgrounds. Modals also dim the page with <code>--mila-scrim</code>.</p>

      <h2>Layers</h2>
      <p>Use these tokens for <code>z-index</code> instead of raw numbers. The order keeps menus above modals and tooltips above everything else.</p>
      <TokenTable head={['Token', 'Value', 'Use']}>
        {layers.map(([token, use]) => (
          <tr key={token}>
            <td><code>{token}</code></td>
            <td><TokenValue token={token} /></td>
            <td>{use}</td>
          </tr>
        ))}
      </TokenTable>
    </Page>
  );
}

function MotionDemo({ token, label }: { token: string; label: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="fd-motion">
      <button type="button" className="mila-btn mila-btn-secondary" onClick={() => setOn(value => !value)}>Play {label.toLowerCase()}</button>
      <div className="fd-motion-track">
        <span className="fd-motion-dot" data-on={on} style={{ transitionDuration: `var(${token})` }} />
      </div>
    </div>
  );
}

function MotionPage() {
  return (
    <Page group="Foundations" title="Motion" description="Short, quiet transitions that confirm an action without slowing it down.">
      <h2>Durations</h2>
      <TokenTable head={['Token', 'Value', 'Use']}>
        <tr><td><code>--mila-duration-fast</code></td><td><TokenValue token="--mila-duration-fast" /></td><td>Switches, popovers, collapsibles, the copy button, and floating panels</td></tr>
        <tr><td><code>--mila-duration-normal</code></td><td><TokenValue token="--mila-duration-normal" /></td><td>Drawers, modals, and their backgrounds</td></tr>
      </TokenTable>
      <MotionDemo token="--mila-duration-fast" label="Fast" />
      <MotionDemo token="--mila-duration-normal" label="Normal" />
      <Rules items={[
        'Animate opacity and transform. Avoid animating size and layout.',
        'Do not add motion that only decorates. Motion must show a change of state or place.',
      ]} />

      <h2>Reduced motion</h2>
      <p>When the user sets <code>prefers-reduced-motion: reduce</code>, the stylesheet turns off component animations and transitions. Spinners show a still arc. Custom app animations must follow the same rule.</p>
      <CodeBlock code={`@media (prefers-reduced-motion: reduce) {\n  .my-panel {\n    animation: none;\n    transition: none;\n  }\n}`} language="css" />
    </Page>
  );
}

function OverviewPage({ root }: { root: string }) {
  return (
    <Page group="Foundations" title="Foundations" description="The tokens that every Milaboard component and app shares.">
      <p>Foundations are CSS custom properties in <code>tokens.css</code>. Components use them, and app code must use them too. Then a change to a token reaches every product that uses the package.</p>
      <div className="doc-cards">
        {foundationPages.map(page => (
          <a key={page.slug} href={`${root}docs/${page.slug}/`}><strong>{page.title}</strong><span>{page.summary}</span></a>
        ))}
      </div>
      <h2>Use the tokens</h2>
      <p>Import the tokens on their own, or with the full stylesheet.</p>
      <CodeBlock code={`import '@the-board-foundation/milaboard-design/tokens.css';\n\n.panel {\n  background: var(--mila-surface);\n  border: 1px solid var(--mila-divider);\n  border-radius: var(--mila-radius-xl);\n  color: var(--mila-text-primary);\n}`} language="css" />
      <p>Prefer a semantic token, such as <code>--mila-surface</code>, to a base token or a hex value. Semantic tokens change with the theme. Hex values do not.</p>
    </Page>
  );
}

export function FoundationPage({ page, root }: { page: string; root: string }) {
  switch (page) {
    case 'foundations': return <OverviewPage root={root} />;
    case 'color': return <ColorPage />;
    case 'typography': return <TypographyPage />;
    case 'radius': return <RadiusPage />;
    case 'elevation': return <ElevationPage />;
    case 'motion': return <MotionPage />;
    default: return null;
  }
}
