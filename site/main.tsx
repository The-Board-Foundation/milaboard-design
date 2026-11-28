import { useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { Badge, Banner, Button, Input, Select, Textarea } from '../react';
import '../src/index.css';
import './site.css';
import mark from '../brand/milaboard-mark-glyph.svg';

const importCode = `import '@the-board-foundation/milaboard-design';
import { Button } from '@the-board-foundation/milaboard-design/react';`;

function Example({ children, code }: { children: ReactNode; code: string }) {
  return <div className="example"><div className="example-preview">{children}</div><pre><code>{code}</code></pre></div>;
}

function App() {
  const [theme, setTheme] = useState<'system' | 'light' | 'dark'>('system');
  function changeTheme(value: 'system' | 'light' | 'dark') {
    setTheme(value);
    if (value === 'system') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = value;
  }
  return <div className="layout">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="topbar"><a className="wordmark" href="#top"><span className="mila-logo-badge"><img src={mark} alt="" /></span><span>Milaboard <span className="wordmark-muted">/ Design</span></span></a><div className="top-actions"><label htmlFor="theme">Theme</label><select id="theme" value={theme} onChange={event => changeTheme(event.target.value as typeof theme)}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></div></header>
    <div className="shell" id="top"><aside className="sidebar"><nav aria-label="Design system"><p>GET STARTED</p><a href="#introduction">Introduction</a><a href="#usage">Usage</a><p>FOUNDATIONS</p><a href="#colors">Color</a><a href="#typography">Typography</a><p>COMPONENTS</p><a href="#button">Button</a><a href="#fields">Fields</a><a href="#badge">Badge</a><a href="#banner">Banner</a></nav></aside>
    <main id="main"><div className="content"><section id="introduction" className="intro"><span className="eyebrow">MILABOARD DESIGN SYSTEM</span><h1>Build with clarity.</h1><p className="lead">A shared foundation for the interfaces that make up Milaboard. Use these styles and components to create familiar, focused experiences.</p><div className="intro-links"><a className="primary-link" href="#button">Explore components</a><a href="#usage">Get started <span aria-hidden="true">↗</span></a></div></section>
    <section id="usage"><div className="section-heading"><span className="eyebrow">GET STARTED</span><h2>Usage</h2><p>Import the shared styles once, then use the React components in your app. The CSS classes also work without React.</p></div><pre><code>{importCode}</code></pre><p>See docs/usage.md in the repository for installation and extension integration.</p></section>
    <section id="colors"><div className="section-heading"><span className="eyebrow">FOUNDATIONS</span><h2>Color</h2><p>Neutral surfaces keep the focus on your work. Orange marks the primary action.</p></div><div className="swatches">{[['Page', '--mila-page-bg'], ['Surface', '--mila-surface'], ['Raised', '--mila-surface-raised'], ['Border', '--mila-edge'], ['Accent', '--mila-accent']].map(([label, token]) => <div className="swatch" key={token}><div style={{ background: `var(${token})` }} /><strong>{label}</strong><code>{token}</code></div>)}</div></section>
    <section id="typography"><div className="section-heading"><h2>Typography</h2><p>Inter supports clear, compact interfaces. Georgia is reserved for prominent welcome and authentication headings.</p></div><div className="type-sample"><span>Aa</span><div><strong>Inter</strong><p>For controls, labels, lists, and body text.</p></div></div></section>
    <section id="button"><div className="section-heading"><span className="eyebrow">COMPONENTS</span><h2>Button</h2><p>Buttons initiate actions. Use one primary action per view.</p></div><Example code={'<Button variant="primary">Save changes</Button>\n<Button>Cancel</Button>\n<Button variant="ghost">More options</Button>'}><Button variant="primary">Save changes</Button><Button>Cancel</Button><Button variant="ghost">More options</Button><Button disabled>Disabled</Button></Example><p>Variants: <code>primary</code>, <code>secondary</code>, and <code>ghost</code>. Use <code>size="small"</code> for compact controls.</p></section>
    <section id="fields"><div className="section-heading"><h2>Fields</h2><p>Use clear labels to describe the information a person should enter.</p></div><Example code={'<label htmlFor="board-name">Board name</label>\n<Input id="board-name" placeholder="My board" />'}><div className="fields-demo"><label className="mila-field" htmlFor="board-name">Board name<Input id="board-name" placeholder="My board" /></label><label className="mila-field" htmlFor="visibility">Visibility<Select id="visibility" defaultValue="private"><option value="private">Private</option><option value="shared">Shared</option></Select></label><label className="mila-field" htmlFor="description">Description<Textarea id="description" placeholder="What is this board for?" rows={3} /></label></div></Example></section>
    <section id="badge"><div className="section-heading"><h2>Badge</h2><p>Badges add a short label or status to an item.</p></div><Example code={'<Badge>Draft</Badge>\n<Badge variant="accent">New</Badge>\n<Badge variant="ok">Active</Badge>\n<Badge variant="warn">Pending</Badge>'}><Badge>Draft</Badge><Badge variant="accent">New</Badge><Badge variant="ok">Active</Badge><Badge variant="warn">Pending</Badge></Example></section>
    <section id="banner"><div className="section-heading"><h2>Banner</h2><p>Banners provide feedback or information in context.</p></div><Example code={'<Banner variant="ok">Your changes have been saved.</Banner>\n<Banner variant="warn">Review your settings before sharing.</Banner>'}><div className="banner-demo"><Banner variant="ok">Your changes have been saved.</Banner><Banner variant="warn">Review your settings before sharing.</Banner><Banner variant="err">Could not save your changes.</Banner></div></Example></section>
    <footer>Milaboard Design</footer></div></main></div></div>;
}

createRoot(document.getElementById('root')!).render(<App />);
