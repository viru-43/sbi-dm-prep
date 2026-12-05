import { type ReactNode, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { useApp } from "../context.tsx";

export const PILOT_BANNER = "PILOT REVIEW: draft content";

export function Layout({ children }: { children: ReactNode }) {
  const { meta } = useApp();
  const location = useLocation();
  const pilot = meta.mode === "pilot_review";

  useEffect(() => {
    if (location.hash) {
      document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView?.();
    } else {
      window.scrollTo?.(0, 0);
    }
  }, [location.pathname, location.hash]);

  return (
    <div className={pilot ? "app pilot" : "app"}>
      {pilot && (
        <div className="pilot-banner" role="status">
          {PILOT_BANNER}
        </div>
      )}
      <header className="topbar">
        <Link to="/" className="brand">
          SBI DM study
        </Link>
        <nav aria-label="Main">
          <NavLink to="/" end>
            Modules
          </NavLink>
          <NavLink to="/review">Review due</NavLink>
          <NavLink to="/progress">Progress</NavLink>
          <NavLink to="/mistakes">Mistakes</NavLink>
          <NavLink to={`/modules/${meta.pilotModuleId}/guide`}>Guide</NavLink>
        </nav>
      </header>
      <main className="page">{children}</main>
    </div>
  );
}
