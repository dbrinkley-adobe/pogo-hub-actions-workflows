import { NavLink } from "react-router-dom";
import "./TopNav.css";

const navItems = [
  { label: "Apps", to: "/apps" },
  { label: "Quick actions", to: "/quick-actions" },
  { label: "Workflows", to: "/workflows" },
  { label: "Projects", to: "/projects" },
  { label: "Discover", to: "/discover" },
];

export function TopNav() {
  return (
    <nav className="top-nav">
      <div className="top-nav-logo">
        <svg width="24" height="20" viewBox="0 0 24 20" fill="none">
          <path
            d="M9.5 0H0V20L9.5 0ZM14.5 0H24V20L14.5 0ZM12 7.4L17 20H13.6L12 16H8L12 7.4Z"
            fill="#EB1000"
          />
        </svg>
        <span className="top-nav-logo-text">Adobe Firefly</span>
      </div>
      <div className="top-nav-links">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `top-nav-link${isActive ? " top-nav-link--active" : ""}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
