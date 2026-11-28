import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Documentation, Home, groups } from './pages/content';
import '../src/index.css';
import './site.css';
import mark from '../brand/milaboard-mark-glyph.svg';

type Theme = 'system' | 'light' | 'dark';
const page = document.body.dataset.page || 'home';
const root = document.body.dataset.root || './';

function applyTheme(theme: Theme) {
  if (theme === 'system') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
}

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('milaboard-design-theme');
      if (saved === 'light' || saved === 'dark') { applyTheme(saved); return saved; }
    } catch { /* Storage may be unavailable. */ }
    return 'system';
  });
  function changeTheme(value: Theme) {
    setTheme(value);
    applyTheme(value);
    try { localStorage.setItem('milaboard-design-theme', value); } catch { /* Keep the current page usable. */ }
  }
  return <div className="layout">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="topbar"><a className="wordmark" href={root}><span className="mila-logo-badge"><img src={mark} alt="" /></span><span>Milaboard <span className="wordmark-muted">/ Design</span></span></a><nav className="top-nav" aria-label="Main navigation"><a href={`${root}docs/introduction/`}>Docs</a><a href={`${root}docs/button/`}>Components</a><a href="https://github.com/The-Board-Foundation/milaboard-design">GitHub</a></nav><div className="top-actions"><label htmlFor="theme">Theme</label><select id="theme" value={theme} onChange={event => changeTheme(event.target.value as Theme)}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></div></header>
    {page === 'home' ? <main id="main" className="home-content"><Home root={root} /><footer>Milaboard Design</footer></main> : <div className="shell"><aside className="sidebar"><nav aria-label="Documentation">{groups.map(group => <div className="nav-group" key={group.label}><p>{group.label}</p>{group.links.map(([label, path]) => <a key={path} href={`${root}${path}`} aria-current={path === `docs/${page}/` ? 'page' : undefined}>{label}</a>)}</div>)}</nav></aside><main id="main"><div className="content"><Documentation page={page} root={root} /><footer>Milaboard Design</footer></div></main></div>}
  </div>;
}

document.title = page === 'home' ? 'Milaboard Design' : `${groups.flatMap(group => group.links).find(([, path]) => path === `docs/${page}/`)?.[0] || 'Documentation'} | Milaboard Design`;
createRoot(document.getElementById('root')!).render(<App />);
