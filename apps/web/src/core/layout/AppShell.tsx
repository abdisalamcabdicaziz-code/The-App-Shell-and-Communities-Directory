import { Link, NavLink, Outlet } from 'react-router-dom';
import { getEnabledModules, PlatformModule } from '../modules';

interface AppShellProps {
  modules?: PlatformModule[];
  featureFlags?: Record<string, boolean>;
}

export function AppShell({ modules, featureFlags }: AppShellProps) {
  const enabledModules = getEnabledModules(modules, featureFlags);

  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/" className="brand-link">
          Communities Platform
        </Link>

        <nav aria-label="Primary Navigation" className="app-nav">
          <NavLink to="/communities">Communities</NavLink>
          {enabledModules.map((mod) => (
            <NavLink key={mod.id} to={mod.path}>
              {mod.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
