import { useLayoutStore } from '../stores/useLayoutStore';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import './AppLayout.css';

export default function AppLayout({ breadcrumbs, children, contentFlush = false }) {
  const sidebarCollapsed = useLayoutStore((state) => state.sidebarCollapsed);

  return (
    <div className={`app-layout${sidebarCollapsed ? ' app-layout--sidebar-collapsed' : ''}`}>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Sidebar />
      <div className="app-layout__main">
        <Navbar breadcrumbs={breadcrumbs} />
        <main
          id="main-content"
          className={`app-layout__content${contentFlush ? ' app-layout__content--flush' : ''}`}
          tabIndex={-1}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
