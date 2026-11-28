import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  componentCatalog,
  componentCategories,
  type ComponentCategory,
  type ComponentEntry,
} from './catalog';
import { CodeBlock } from './highlight';

export const groups = [
  { label: 'Get started', links: [['Introduction', 'docs/introduction/'], ['Installation', 'docs/installation/']] },
  { label: 'Foundations', links: [['Color', 'docs/color/'], ['Typography', 'docs/typography/']] },
  { label: 'Components', links: componentCatalog.map(item => [item.name, `docs/${item.slug}/`] as [string, string]) },
];

function CopyInlineButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  async function copyText() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setCopyError(false);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopyError(true);
    }
  }

  return (
    <>
      <button type="button" className="frame-copy" onClick={copyText}>
        {copied ? 'Copied' : 'Copy'}
      </button>
      {copyError && <span className="sr-only" role="status">Could not copy code.</span>}
    </>
  );
}

function ExampleFrame({ children, code }: { children: ReactNode; code: string }) {
  const [view, setView] = useState<'preview' | 'code'>('preview');

  return (
    <div className="frame">
      <div className="frame-bar">
        <div className="frame-tabs" role="tablist" aria-label="Example view">
          <button
            type="button"
            role="tab"
            aria-selected={view === 'preview'}
            className="frame-tab"
            onClick={() => setView('preview')}
          >
            Preview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'code'}
            className="frame-tab"
            onClick={() => setView('code')}
          >
            Code
          </button>
        </div>
        <CopyInlineButton text={code} />
      </div>
      {view === 'preview' ? (
        <div className="frame-preview">{children}</div>
      ) : (
        <div className="frame-code">
          <CodeBlock code={code} language="tsx" showLineNumbers />
        </div>
      )}
    </div>
  );
}

function formatReactImport(exportsList: string[]): string {
  const single = `import { ${exportsList.join(', ')} } from '@the-board-foundation/milaboard-design/react';`;
  if (exportsList.length <= 3 && single.length <= 76) return single;
  return `import {\n${exportsList.map(name => `  ${name},`).join('\n')}\n} from '@the-board-foundation/milaboard-design/react';`;
}

function InstallBlock({ component }: { component: ComponentEntry }) {
  const hasCss = Boolean(component.cssExample);
  const [tab, setTab] = useState<'react' | 'css'>('react');
  const reactCode = `import '@the-board-foundation/milaboard-design';\n${formatReactImport(component.exports)}`;
  const cssCode = `import '@the-board-foundation/milaboard-design';\n\n${component.cssExample || ''}`.trim();
  const activeCode = tab === 'css' && hasCss ? cssCode : reactCode;

  return (
    <div className="frame">
      <div className="frame-bar">
        <div className="frame-tabs" role="tablist" aria-label="Usage mode">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'react'}
            className="frame-tab"
            onClick={() => setTab('react')}
          >
            React
          </button>
          {hasCss && (
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'css'}
              className="frame-tab"
              onClick={() => setTab('css')}
            >
              HTML + CSS
            </button>
          )}
        </div>
        <CopyInlineButton text={activeCode} />
      </div>
      <div className="frame-code">
        <CodeBlock code={activeCode} language="tsx" />
      </div>
    </div>
  );
}

function Page({ group, title, description, children }: { group: string; title: string; description: string; children: ReactNode }) {
  return (
    <article className="guide-article">
      <div className="breadcrumbs">Documentation <span>/</span> {group}</div>
      <h1>{title}</h1>
      <p className="page-description">{description}</p>
      {children}
    </article>
  );
}

export function Home({ root }: { root: string }) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | ComponentCategory>('All');
  const normalized = query.trim().toLowerCase();

  const filtered = componentCatalog.filter((component) => {
    if (activeCategory !== 'All' && component.category !== activeCategory) return false;
    if (!normalized) return true;
    return component.name.toLowerCase().includes(normalized)
      || component.description.toLowerCase().includes(normalized)
      || component.category.toLowerCase().includes(normalized)
      || component.exports.some(name => name.toLowerCase().includes(normalized))
      || component.keywords.some(keyword => keyword.toLowerCase().includes(normalized));
  });

  return (
    <div className="home">
      <div className="home-intro">
        <span className="eyebrow">MILABOARD DESIGN SYSTEM</span>
        <h1>Milaboard components.</h1>
        <p className="lead">Components, CSS primitives, and tokens for Milaboard apps and browser extensions.</p>
        <div className="intro-links">
          <a className="primary-link" href={`${root}docs/introduction/`}>Read the docs</a>
          <a href="#components">Explore {componentCatalog.length} components</a>
        </div>
      </div>

      <section className="component-gallery" id="components">
        <div className="gallery-heading">
          <span className="eyebrow">COMPONENTS</span>
          <h2>Explore all {componentCatalog.length} components</h2>
          <p>Filter by category or search by name, export, or role.</p>
        </div>

        <div className="gallery-controls">
          <label className="gallery-search">
            <span>Search components</span>
            <input
              type="search"
              placeholder="Search components"
              value={query}
              onChange={event => setQuery(event.target.value)}
            />
          </label>
          <div className="gallery-filters" role="group" aria-label="Filter by category">
            {(['All', ...componentCategories] as const).map(category => (
              <button
                key={category}
                type="button"
                className="gallery-filter-btn"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <p className="gallery-count" role="status">
          Showing {filtered.length} of {componentCatalog.length} components
        </p>

        {filtered.length === 0 && <p role="status">No components match your filter.</p>}

        <div className="gallery-grid">
          {filtered.map(component => (
            <a className="gallery-card" key={component.slug} href={`${root}docs/${component.slug}/`}>
              <div className="gallery-preview" aria-hidden="true">{component.galleryPreview}</div>
              <div className="gallery-info">
                <div className="gallery-meta">
                  <h3>{component.name}</h3>
                  <span>{component.category}</span>
                </div>
                <p>{component.description}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

function ComponentDocPage({ component, root }: { component: ComponentEntry; root: string }) {
  const index = componentCatalog.findIndex(item => item.slug === component.slug);
  const previous = index > 0 ? componentCatalog[index - 1] : null;
  const next = index >= 0 && index < componentCatalog.length - 1 ? componentCatalog[index + 1] : null;
  const Demo = component.Demo;

  const tocLinks: Array<[string, string]> = [
    ['installation', 'Installation'],
    ['usage', 'Usage'],
    ...(component.examples?.length ? [['examples', 'Examples'] as [string, string]] : []),
    ['api-reference', 'API reference'],
  ];

  return (
    <div className="doc-layout">
      <article className="doc-article">
        <div className="breadcrumbs">
          Components <span>/</span> {component.category}
        </div>
        <h1>{component.name}</h1>
        <p className="page-description">{component.description}</p>

        <ExampleFrame code={component.code}>
          <Demo />
        </ExampleFrame>

        <h2 id="installation">Installation</h2>
        <p>Import the shared styles once in your app entry, then import the component exports:</p>
        <InstallBlock component={component} />

        <h2 id="usage">Usage</h2>
        <p>{component.usage}</p>
        {component.usageCode && (
          <div className="code-snippet">
            <CopyInlineButton text={component.usageCode} />
            <CodeBlock code={component.usageCode} language="tsx" />
          </div>
        )}
        {component.accessibility && (
          <>
            <h3>Accessibility</h3>
            <p>{component.accessibility}</p>
          </>
        )}

        {component.examples && component.examples.length > 0 && (
          <>
            <h2 id="examples">Examples</h2>
            {component.examples.map(example => {
              const ExampleDemo = example.Demo;
              return (
                <div key={example.id} className="doc-example-block">
                  <h3>{example.title}</h3>
                  {example.description && <p>{example.description}</p>}
                  <ExampleFrame code={example.code}>
                    <ExampleDemo />
                  </ExampleFrame>
                </div>
              );
            })}
          </>
        )}

        <h2 id="api-reference">API reference</h2>
        <p>Exported symbols: {component.exports.map((name, i) => (
          <span key={name}>
            {i > 0 && ', '}
            <code>{name}</code>
          </span>
        ))}</p>

        {component.props.length > 0 && (
          <div className="api-table-wrap">
            <table className="api-table">
              <thead>
                <tr>
                  <th>Prop</th>
                  <th>Type</th>
                  <th>Default</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {component.props.map(prop => (
                  <tr key={prop.name}>
                    <td><code>{prop.name}</code></td>
                    <td><code>{prop.type}</code></td>
                    <td>{prop.defaultValue ? <code>{prop.defaultValue}</code> : 'None'}</td>
                    <td>{prop.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="api-meta-grid">
          <div>
            <h3>CSS classes</h3>
            <div className="token-list">
              {component.cssClasses.map(cls => <code key={cls}>{cls}</code>)}
            </div>
          </div>
          {component.tokens && component.tokens.length > 0 && (
            <div>
              <h3>Tokens</h3>
              <div className="token-list">
                {component.tokens.map(token => <code key={token}>{token}</code>)}
              </div>
            </div>
          )}
        </div>

        <nav className="doc-pager" aria-label="Component pagination">
          {previous ? (
            <a href={`${root}docs/${previous.slug}/`} className="doc-pager-link">
              <span>Previous</span>
              <strong>{previous.name}</strong>
            </a>
          ) : <span />}
          {next ? (
            <a href={`${root}docs/${next.slug}/`} className="doc-pager-link doc-pager-next">
              <span>Next</span>
              <strong>{next.name}</strong>
            </a>
          ) : <span />}
        </nav>
      </article>

      <aside className="toc" aria-label="On this page">
        <p className="toc-title">On this page</p>
        <ul>
          {tocLinks.map(([id, label]) => (
            <li key={id}><a href={`#${id}`}>{label}</a></li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

const importStyles = `import '@the-board-foundation/milaboard-design';`;

export function Documentation({ page, root }: { page: string; root: string }) {
  const component = componentCatalog.find(item => item.slug === page);
  if (component) return <ComponentDocPage component={component} root={root} />;

  switch (page) {
    case 'introduction':
      return (
        <Page group="Get started" title="Introduction" description="A shared design system for Milaboard apps, browser extensions, and companion tools.">
          <h2>What is included</h2>
          <p>Milaboard Design provides CSS tokens, fonts, visual primitives, and {componentCatalog.length} documented UI components for React and plain HTML. Use the CSS on its own or import the React components.</p>
          <div className="doc-cards">
            <a href={`${root}docs/installation/`}><strong>Installation</strong><span>Add the design system to a project.</span></a>
            <a href={`${root}docs/color/`}><strong>Foundations</strong><span>Explore the shared visual language.</span></a>
            <a href={`${root}docs/button/`}><strong>Components</strong><span>Browse all {componentCatalog.length} controls.</span></a>
          </div>
          <h2>Component coverage</h2>
          <p>All reusable interface controls, overlays, menus, calendars, upload queues, and surfaces live here. App-specific canvas math, TipTap editors, and server state stay in the Milaboard application and compose these components.</p>
          <div className="intro-categories">
            {componentCategories.map((category) => {
              const items = componentCatalog.filter(entry => entry.category === category);
              return (
                <div key={category} className="intro-category-card">
                  <h3>{category} ({items.length})</h3>
                  <div className="intro-category-links">
                    {items.map(item => (
                      <a key={item.slug} href={`${root}docs/${item.slug}/`}>{item.name}</a>
                    ))}
                  </div>
                </div>
              );
            })}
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
          <CodeBlock code={`"@the-board-foundation/milaboard-design": "file:../milaboard-design"`} language="json" />
          <p>Build the React entry in the design repository before using it from a React project.</p>
          <CodeBlock code={`bun install\nbun run build:react`} language="bash" />
          <h2>Import the styles</h2>
          <p>Import the combined stylesheet once in your app entry.</p>
          <CodeBlock code={importStyles} language="tsx" />
          <h2>Use a component</h2>
          <CodeBlock code={`import { Button } from '@the-board-foundation/milaboard-design/react';\n\n<Button variant="primary">Save changes</Button>`} language="tsx" />
          <p>The React entry requires React 18 or 19, and React DOM when using portal overlays such as Modal, Drawer, MediaViewer, Popover, Tooltip, Toast, ContextMenu, and floating SearchPalette. The CSS also works without React. For extension and Shadow DOM setup, see the <a href="https://github.com/The-Board-Foundation/milaboard-design/blob/main/docs/usage.md">usage guide</a>.</p>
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
          <CodeBlock code={'<html data-theme="dark">'} language="html" />
          <p>Reserve the accent for one primary action per view and active tab indicators.</p>
        </Page>
      );
    case 'typography':
      return (
        <Page group="Foundations" title="Typography" description="Type styles for clear, compact Milaboard interfaces.">
          <div className="type-sample"><span>Aa</span><div><strong>Inter</strong><p>Controls, labels, lists, and body text.</p></div></div>
          <div className="type-sample serif-sample"><span>Aa</span><div><strong>Georgia</strong><p>Prominent welcome and authentication headings.</p></div></div>
          <h2>Font tokens</h2>
          <CodeBlock code={`font-family: var(--mila-font-sans);\nfont-family: var(--mila-font-serif);\nfont-family: var(--mila-font-mono);`} language="css" />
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
