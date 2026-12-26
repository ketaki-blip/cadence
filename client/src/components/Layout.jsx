import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  BriefcaseIcon,
  CadenceMark,
  HomeIcon,
  LogOutIcon,
  PlusIcon,
} from './Icons';

function userInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase() || 'U';
}

export default function Layout() {
  const { user, logout } = useAuth();

  // Signed-out auth pages render their own full-bleed split studio layout.
  if (!user) {
    return <Outlet />;
  }

  return (
    <div className="shell">
      {/* Desktop Sidebar */}
      <aside className="sidebar">
        <NavLink to="/" className="sidebar-brand">
          <CadenceMark size={26} />
          <span>Cadence</span>
        </NavLink>

        <NavLink to="/applications/new" className="btn btn-primary sidebar-cta">
          <PlusIcon size={15} />
          <span>Add application</span>
        </NavLink>

        <nav className="sidebar-nav" aria-label="Primary navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <HomeIcon />
            <span>Overview</span>
          </NavLink>
          <NavLink
            to="/applications"
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <BriefcaseIcon />
            <span>Applications</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="user-chip" title={user.email}>
            <span className="user-avatar" aria-hidden="true">
              {userInitials(user.name)}
            </span>
            <div className="user-meta">
              <span className="user-name">{user.name}</span>
              <span className="user-email">{user.email}</span>
            </div>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={logout}
            aria-label="Log out"
            title="Log out"
          >
            <LogOutIcon />
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div>
        <header className="mobile-bar">
          <NavLink to="/" className="sidebar-brand" style={{ padding: 0 }}>
            <CadenceMark size={24} />
            <span>Cadence</span>
          </NavLink>
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <NavLink to="/" end className="btn btn-ghost btn-sm">Overview</NavLink>
            <NavLink to="/applications" className="btn btn-ghost btn-sm">Apps</NavLink>
            <NavLink to="/applications/new" className="btn btn-primary btn-sm" aria-label="Add application">
              <PlusIcon size={14} />
            </NavLink>
            <button type="button" className="icon-btn" onClick={logout} aria-label="Log out">
              <LogOutIcon size={15} />
            </button>
          </nav>
        </header>

        <main className="main-area">
          <div className="main-inner">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
