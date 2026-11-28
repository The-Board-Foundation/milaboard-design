import { useEffect, useRef, useState, type ReactNode } from 'react';
import { componentCatalog } from './demos';

export const groups = [
  { label: 'Get started', links: [['Introduction', 'docs/introduction/'], ['Installation', 'docs/installation/']] },
  { label: 'Foundations', links: [['Color', 'docs/color/'], ['Typography', 'docs/typography/']] },
  { label: 'Components', links: componentCatalog.map(item => [item.name, `docs/${item.slug}/`] as [string, string]) },
];

function Example({ children, code }: { children: ReactNode; code: string }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setCopyError(false);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopyError(true);
    }
  }

  return (
    <div className="example">
      <div className="example-label">Preview</div>
      <div className="example-preview">{children}</div>
      <div className="example-label code-label">
        <span>Code</span>
        <button type="button" onClick={copyCode}>{copied ? 'Copied' : 'Copy code'}</button>
      </div>
      {copyError && <p className="copy-error" role="status">Could not copy. Select the code below to copy it.</p>}
      <pre><code>{code}</code></pre>
    </div>
  );
}

function Page({ group, title, description, children }: { group: string; title: string; description: string; children: ReactNode }) {
  return (
    <article>
      <div className="breadcrumbs">Documentation <span>/</span> {group}</div>
      <h1>{title}</h1>
      <p className="page-description">{description}</p>
      {children}
    </article>
  );
}

export function Home({ root }: { root: string }) {
  const [query, setQuery] = useState('');
  const normalized = query.trim().toLowerCase();
  const filtered = componentCatalog.filter((component) => {
    if (!normalized) return true;
    return component.name.toLowerCase().includes(normalized)
      || component.description.toLowerCase().includes(normalized)
      || component.keywords.some(keyword => keyword.toLowerCase().includes(normalized));
  });

  return (
    <div className="home">
      <div className="home-intro">
        <span className="eyebrow">MILABOARD DESIGN SYSTEM</span>
        <h1>Milaboard components.</h1>
        <p className="lead">Components and styles for Milaboard apps and browser extensions.</p>
        <div className="intro-links">
          <a className="primary-link" href={`${root}docs/introduction/`}>Read the docs</a>
          <a href="#components">Explore components</a>
        </div>
      </div>

      <section className="component-gallery" id="components">
        <div className="gallery-heading">
          <span className="eyebrow">COMPONENTS</span>
          <h2>Explore the components</h2>
          <p>See how each component looks and learn how to use it.</p>
        </div>
        <label className="gallery-search">
          <span>Search components</span>
          <input
            type="search"
            placeholder="Search components"
            value={query}
            onChange={event => setQuery(event.target.value)}
          />
        </label>
        {filtered.length === 0 && <p role="status">No components found.</p>}
        <div className="gallery-grid">
          {filtered.map(component => (
            <a className="gallery-card" key={component.slug} href={`${root}docs/${component.slug}/`}>
              <div className="gallery-preview" aria-hidden="true">{component.galleryPreview}</div>
              <div className="gallery-info">
                <h3>{component.name}</h3>
                <p>{component.description}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

const importStyles = `import '@the-board-foundation/milaboard-design';`;

export function Documentation({ page, root }: { page: string; root: string }) {
  const component = componentCatalog.find(item => item.slug === page);
  if (component) {
    const Demo = component.Demo;
    return (
      <Page group="Components" title={component.name} description={component.description}>
        <Example code={component.code}>
          <Demo />
        </Example>
        <h2>Usage</h2>
        <pre><code>{`import '@the-board-foundation/milaboard-design';\nimport { ... } from '@the-board-foundation/milaboard-design/react';`}</code></pre>
        <p>{component.usage}</p>
        {component.cssNote && <p>{component.cssNote}</p>}
      </Page>
    );
  }

  switch (page) {
    case 'introduction':
      return (
        <Page group="Get started" title="Introduction" description="A shared design system for Milaboard apps, browser extensions, and companion tools.">
          <h2>What is included</h2>
          <p>Milaboard Design provides CSS tokens, fonts, visual primitives, and 32 documented component patterns for React and plain HTML. Use the CSS on its own or import the React components.</p>
          <div className="doc-cards">
            <a href={`${root}docs/installation/`}><strong>Installation</strong><span>Add the design system to a project.</span></a>
            <a href={`${root}docs/color/`}><strong>Foundations</strong><span>Explore the shared visual language.</span></a>
            <a href={`${root}docs/button/`}><strong>Components</strong><span>Use and adapt the available controls.</span></a>
          </div>
          <h2>Design principles</h2>
          <p>Keep surfaces calm, use clear labels, and reserve the orange accent for the primary action. See the <a href="https://github.com/The-Board-Foundation/milaboard-design/blob/main/docs/guidelines.md">visual guidelines</a> for the full set of rules.</p>
        </Page>
      );
    case 'installation':
      return (
        <Page group="Get started" title="Installation" description="Add the shared styles and components to your project.">
          <h2>Install the package</h2>
          <p>For a sibling repository, add this dependency to your package.json:</p>
          <pre><code>{`"@the-board-foundation/milaboard-design": "file:../milaboard-design"`}</code></pre>
          <p>Build the React entry in the design repository before using it from a React project.</p>
          <pre><code>{`bun install\nbun run build:react`}</code></pre>
          <h2>Import the styles</h2>
          <p>Import the combined stylesheet once in your app entry.</p>
          <pre><code>{importStyles}</code></pre>
          <h2>Use a component</h2>
          <pre><code>{`import { Button } from '@the-board-foundation/milaboard-design/react';\n\n<Button variant="primary">Save changes</Button>`}</code></pre>
          <p>The React entry requires React 18 or 19, and React DOM when using portal overlays such as Modal, Popover, Tooltip, Toast, ContextMenu, and floating SearchPalette. The CSS also works without React. For extension and Shadow DOM setup, see the <a href="https://github.com/The-Board-Foundation/milaboard-design/blob/main/docs/usage.md">usage guide</a>.</p>
        </Page>
      );
    case 'color':
      return (
        <Page group="Foundations" title="Color" description="Neutral surfaces and a restrained orange accent give Milaboard its visual language.">
          <h2>Semantic colors</h2>
          <p>Use semantic tokens so surfaces, text, and borders adapt to the active theme.</p>
          <div className="swatches">
            {[['Page', '--mila-page-bg'], ['Surface', '--mila-surface'], ['Raised', '--mila-surface-raised'], ['Border', '--mila-edge'], ['Accent', '--mila-accent']].map(([label, token]) => (
              <div className="swatch" key={token}>
                <div style={{ background: `var(${token})` }} />
                <strong>{label}</strong>
                <code>{token}</code>
              </div>
            ))}
          </div>
          <h2>Theme</h2>
          <p>Tokens follow the system preference by default. Set <code>data-theme="light"</code> or <code>data-theme="dark"</code> on the document root to select a theme.</p>
          <pre><code>{`<html data-theme="dark">`}</code></pre>
          <p>Reserve the accent for one primary action per view and active tab indicators.</p>
        </Page>
      );
    case 'typography':
      return (
        <Page group="Foundations" title="Typography" description="Type styles for clear, compact Milaboard interfaces.">
          <div className="type-sample"><span>Aa</span><div><strong>Inter</strong><p>Controls, labels, lists, and body text.</p></div></div>
          <div className="type-sample serif-sample"><span>Aa</span><div><strong>Georgia</strong><p>Prominent welcome and authentication headings.</p></div></div>
          <h2>Font tokens</h2>
          <pre><code>{`font-family: var(--mila-font-sans);\nfont-family: var(--mila-font-serif);\nfont-family: var(--mila-font-mono);`}</code></pre>
          <p>The package includes Inter and Roboto Mono. Import the shared stylesheet or <code>fonts.css</code> to load them.</p>
        </Page>
      );
    default:
      return (
        <Page group="Get started" title="Page not found" description="This page is not part of the guide.">
          <a href={root}>Return to the home page</a>
        </Page>
      );
  }
}
