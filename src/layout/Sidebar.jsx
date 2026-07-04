import { NAV_ITEMS, APP_NAME, DEFAULT_USER } from '../constants';
import { useLayoutStore } from '../stores/useLayoutStore';
import { useThemeStore } from '../stores/useThemeStore';
import {
  BrandLogoIcon,
  CampaignNavIcon,
  LogoutIcon,
  MoonIcon,
  SidebarCollapseIcon,
  SidebarExpandIcon,
  SunIcon,
} from '../icons';
import './Sidebar.css';

export default function Sidebar() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const sidebarCollapsed = useLayoutStore((state) => state.sidebarCollapsed);
  const toggleSidebar = useLayoutStore((state) => state.toggleSidebar);

  return (
    <aside className={`sidebar${sidebarCollapsed ? ' sidebar--collapsed' : ''}`}>
      <div className="sidebar__brand">
        <BrandLogoIcon />
        <span className="sidebar__brand-name">{APP_NAME}</span>
        <button
          type="button"
          className="sidebar__collapse-btn"
          onClick={toggleSidebar}
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!sidebarCollapsed}
        >
          {sidebarCollapsed ? <SidebarExpandIcon /> : <SidebarCollapseIcon />}
        </button>
      </div>

      <nav className="sidebar__nav" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`sidebar__nav-item${item.active ? ' sidebar__nav-item--active' : ''}`}
            aria-current={item.active ? 'page' : undefined}
            title={sidebarCollapsed ? item.label : undefined}
          >
            <CampaignNavIcon />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar__footer">
        <div className="sidebar__user-card">
          <div className="sidebar__user-card-top">
            <div className="sidebar__avatar">
              <span className="sidebar__avatar-status" />
            </div>
            <div className="sidebar__user-info">
              <span className="sidebar__user-name">{DEFAULT_USER.name}</span>
              <span className="sidebar__user-role">{DEFAULT_USER.role}</span>
            </div>
            <button type="button" className="sidebar__logout-btn" aria-label="Log out">
              <LogoutIcon />
            </button>
          </div>
          <div className="sidebar__user-email-block">
            <span className="sidebar__user-email-label">Email</span>
            <span className="sidebar__user-email">{DEFAULT_USER.email}</span>
          </div>
        </div>

        {sidebarCollapsed ? (
          <button
            type="button"
            className="sidebar__theme-compact-btn"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? <SunIcon /> : <MoonIcon />}
          </button>
        ) : (
          <div className="sidebar__theme-toggle" role="group" aria-label="Theme selection">
            <button
              type="button"
              className={`sidebar__theme-btn${theme === 'light' ? ' sidebar__theme-btn--active' : ''}`}
              onClick={() => setTheme('light')}
              aria-pressed={theme === 'light'}
              title="Light mode"
            >
              <SunIcon />
              <span>Light</span>
            </button>
            <button
              type="button"
              className={`sidebar__theme-btn${theme === 'dark' ? ' sidebar__theme-btn--active' : ''}`}
              onClick={() => setTheme('dark')}
              aria-pressed={theme === 'dark'}
              title="Dark mode"
            >
              <MoonIcon />
              <span>Dark</span>
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
