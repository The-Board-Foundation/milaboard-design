import { useEffect, useState, type MouseEvent } from 'react';
import { createRoot } from 'react-dom/client';
import { Documentation, Home, groups } from './pages/content';
import '../src/index.css';
import './site.css';
import mark from '../brand/milaboard-mark-glyph.svg';

type Theme = 'system' | 'light' | 'dark';
const root = new URL(document.body.dataset.root || './', window.location.href).pathname;
const pages = groups.flatMap(group => group.links);

function pageForPath(pathname: string) {
  const path = pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
  if (path === root) return 'home';
  return pages.find(([, link]) => `${root}${link}` === path)?.[1].split('/')[1];
}

function applyTheme(theme: Theme) {
  if (theme === 'system') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
}

function App() {
  const [page, setPage] = useState(() => pageForPath(location.pathname) || document.body.dataset.page || 'home');
  const [search, setSearch] = useState('');
  useEffect(() => {
    function syncPage() {
      const next = pageForPath(location.pathname);
      if (next) { setPage(next); setSearch(''); }
    }
    window.addEventListener('popstate', syncPage);
    return () => window.removeEventListener('popstate', syncPage);
  }, []);
  useEffect(() => {
    document.title = page === 'home' ? 'Milaboard Design' : `${pages.find(([, path]) => path === `docs/${page}/`)?.[0] || 'Documentation'} | Milaboard Design`;
  }, [page]);
  function navigate(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element).closest('a');
    if (!link || link.target || link.hasAttribute('download')) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || url.search || url.pathname === location.pathname) return;
    const next = pageForPath(url.pathname);
    if (!next) return;
    event.preventDefault();
    history.pushState(null, '', url.href);
    setPage(next);
    setSearch('');
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      if (url.hash) document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView();
      else document.getElementById('main')?.focus({ preventScroll: true });
    });
  }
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
  return <div className="layout" onClick={navigate}>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="topbar"><a className="wordmark" href={root}><span className="mila-logo-badge"><img src={mark} alt="" /></span><span>Milaboard <span className="wordmark-muted">/ Design</span></span></a><nav className="top-nav" aria-label="Main navigation"><a href={`${root}docs/introduction/`}>Docs</a><a href="https://github.com/The-Board-Foundation/milaboard-design">GitHub</a></nav><div className="top-actions"><label htmlFor="theme">Theme</label><select id="theme" value={theme} onChange={event => changeTheme(event.target.value as Theme)}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></div></header>
    {page === 'home' ? <main id="main" className="home-content" tabIndex={-1}><Home root={root} /><footer>Milaboard Design</footer></main> : <div className="shell"><aside className="sidebar"><nav aria-label="Documentation"><label className="sidebar-search"><span>Search documentation</span><input type="search" placeholder="Search docs" value={search} onChange={event => setSearch(event.target.value)} /></label>{groups.map(group => {
      const links = group.links.filter(([label]) => label.toLowerCase().includes(search.trim().toLowerCase()));
      return links.length > 0 && <div className="nav-group" key={group.label}><p>{group.label}</p>{links.map(([label, path]) => <a key={path} href={`${root}${path}`} aria-current={path === `docs/${page}/` ? 'page' : undefined}>{label}</a>)}</div>;
    })}{search.trim() && !groups.some(group => group.links.some(([label]) => label.toLowerCase().includes(search.trim().toLowerCase()))) && <span className="search-empty" role="status">No pages found.</span>}</nav></aside><main id="main" tabIndex={-1}><div className="content"><Documentation key={page} page={page} root={root} /><footer>Milaboard Design</footer></div></main></div>}
  </div>;
}

createRoot(document.getElementById('root')!).render(<App />);
