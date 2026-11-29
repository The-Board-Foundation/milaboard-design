import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { createRoot } from 'react-dom/client';
import { Documentation, Home, groups } from './pages/content';
import { NavList, NavListGroup, NavListItem } from '../react';
import '../src/index.css';
import './site.css';
import mark from '../brand/milaboard-mark-glyph.svg';

type Theme = 'system' | 'light' | 'dark';
const root = new URL(document.body.dataset.root || './', window.location.href).pathname;
const pages = groups.flatMap(group => group.links);
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const themeOrder: Theme[] = ['system', 'light', 'dark'];
const themeNames: Record<Theme, string> = { system: 'System', light: 'Light', dark: 'Dark' };

const icon = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', viewBox: '0 0 24 24', 'aria-hidden': true } as const;
const SearchIcon = () => <svg {...icon}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>;
const SunIcon = () => <svg {...icon}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
const MoonIcon = () => <svg {...icon}><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>;
const SystemIcon = () => <svg {...icon}><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></svg>;
const GitHubIcon = () => <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" /></svg>;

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
  const [searchRequest, setSearchRequest] = useState(0);
  const pageRef = useRef(page);
  pageRef.current = page;
  function openSearch() {
    if (pageRef.current === 'home') {
      history.pushState(null, '', `${root}docs/introduction/`);
      setPage('introduction');
      window.scrollTo(0, 0);
    }
    setSearchRequest(count => count + 1);
  }
  useEffect(() => {
    if (searchRequest) document.querySelector<HTMLInputElement>('.sidebar-search input')?.focus();
  }, [searchRequest]);
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openSearch();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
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
    <header className="topbar"><div className="topbar-inner">
      <a className="wordmark" href={root}><span className="mila-logo-badge"><img src={mark} alt="" /></span><span>Milaboard <span className="wordmark-muted">/ Design</span></span></a>
      <div className="top-actions">
        <nav className="top-nav" aria-label="Main navigation"><a className="top-btn" href={`${root}docs/introduction/`} aria-current={page !== 'home' ? 'page' : undefined}>Docs</a></nav>
        <button type="button" className="top-btn top-search" aria-label="Search documentation" aria-keyshortcuts={isMac ? 'Meta+K' : 'Control+K'} onClick={openSearch}><span className="top-search-label"><SearchIcon /><span className="top-search-text">Search docs</span></span><kbd><span>{isMac ? '⌘' : 'Ctrl'}</span><span>K</span></kbd></button>
        <span className="top-sep" aria-hidden="true" />
        <a className="top-btn top-icon-btn" href="https://github.com/The-Board-Foundation/milaboard-design" target="_blank" rel="noreferrer" aria-label="GitHub repository"><GitHubIcon /></a>
        <button type="button" className="top-btn top-icon-btn" title={`Theme: ${themeNames[theme]}`} aria-label={`Theme: ${themeNames[theme]}. Switch to ${themeNames[themeOrder[(themeOrder.indexOf(theme) + 1) % themeOrder.length]]}.`} onClick={() => changeTheme(themeOrder[(themeOrder.indexOf(theme) + 1) % themeOrder.length])}>{theme === 'light' ? <SunIcon /> : theme === 'dark' ? <MoonIcon /> : <SystemIcon />}</button>
      </div>
    </div></header>
    {page === 'home' ? <main id="main" className="home-content" tabIndex={-1}><Home root={root} /><footer>Milaboard Design</footer></main> : <div className="shell"><aside className="sidebar"><NavList aria-label="Documentation" className="sidebar-nav"><label className="sidebar-search"><span>Search documentation</span><input type="search" placeholder="Search docs" value={search} onChange={event => setSearch(event.target.value)} /></label>{groups.map(group => {
      const links = group.links.filter(([label]) => label.toLowerCase().includes(search.trim().toLowerCase()));
      return links.length > 0 && <NavListGroup key={group.label} label={group.label}>{links.map(([label, path]) => <NavListItem key={path} href={`${root}${path}`} current={path === `docs/${page}/`}>{label}</NavListItem>)}</NavListGroup>;
    })}{search.trim() && !groups.some(group => group.links.some(([label]) => label.toLowerCase().includes(search.trim().toLowerCase()))) && <span className="search-empty" role="status">No pages found.</span>}</NavList></aside><main id="main" tabIndex={-1}><div className="content"><Documentation key={page} page={page} root={root} /><footer>Milaboard Design</footer></div></main></div>}
  </div>;
}

createRoot(document.getElementById('root')!).render(<App />);
