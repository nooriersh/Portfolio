import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Sun, Moon, Menu, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import '../styles/navigation.css';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Skills', path: '/skills' },
  { name: 'Projects', path: '/projects' },
  { name: 'Education', path: '/education' },
  { name: 'Blog', path: '/blog' },
  { name: 'Developer Lab', path: '/lab' },
  { name: 'Terminal', path: '/terminal' },
  { name: 'Now', path: '/now' },
  { name: 'Changelog', path: '/changelog' },
  { name: 'Certificates', path: '/certificates' },
  { name: 'Resume', path: '/resume' },
  { name: 'Contact', path: '/contact' },
  { name: 'Settings', path: '/settings' }
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const { theme, setTheme } = useTheme();

  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const updateSystemTheme = (event) => {
      setSystemDark(event.matches);
    };

    media.addEventListener('change', updateSystemTheme);

    return () => {
      media.removeEventListener('change', updateSystemTheme);
    };
  }, []);

  const isDark = theme === 'dark' || (theme === 'system' && systemDark);

  function toggleTheme() {
    setTheme(isDark ? 'light' : 'dark');
  }

  function closeMenus() {
    setMenuOpen(false);
  }

  return (
    <>
      {/* Mobile top bar */}
      <header className="mobile-topbar">
        <NavLink
          to="/"
          className="nav-brand"
          onClick={closeMenus}
          aria-label="Aanya Sharma - Home"
        >
          AS<span>.</span>
        </NavLink>

        <div className="mobile-topbar-actions">
          <button
            type="button"
            className="nav-theme-button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile backdrop */}
      {menuOpen && (
        <div
          className="sidebar-backdrop"
          onClick={closeMenus}
          aria-hidden="true"
        />
      )}

      {/* Vertical left sidebar */}
      <aside
        className={`editorial-sidebar ${menuOpen ? 'is-open' : ''} ${
          collapsed ? 'is-collapsed' : ''
        }`}
      >
        <button
          type="button"
          className="sidebar-slider-toggle"
          onClick={() => setCollapsed((prev) => !prev)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!collapsed}
          title={collapsed ? 'Show sidebar' : 'Hide sidebar'}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>

        <div className="sidebar-header">
          <NavLink
            to="/"
            className="nav-brand"
            onClick={closeMenus}
            aria-label="Aanya Sharma - Home"
          >
            AS<span>.</span>
          </NavLink>
          <span className="sidebar-subtitle">PORTFOLIO / 2026</span>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              onClick={closeMenus}
              className={({ isActive }) =>
                `sidebar-nav-link ${isActive ? 'is-active' : ''}`
              }
            >
              <span className="nav-link-label">{link.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <span className="sidebar-theme-label">
            {isDark ? 'DARK MODE' : 'LIGHT MODE'}
          </span>

          <button
            type="button"
            className="nav-theme-button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
      </aside>
    </>
  );
}

export default Navbar;
