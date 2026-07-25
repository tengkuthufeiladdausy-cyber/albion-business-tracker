import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Truck,
  Fish,
  Hammer,
  LineChart,
  Settings,
  PanelLeftClose,
  PanelLeftOpen
} from "lucide-react";

const mainItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/courier", label: "Courier", icon: Truck },
  { to: "/fishing", label: "Fishing", icon: Fish },
  { to: "/refining", label: "Refining / Crafting", icon: Hammer },
  { to: "/market", label: "Market Tracker", icon: LineChart }
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(
    () => localStorage.getItem("abt-sidebar-collapsed") === "1"
  );

  useEffect(() => {
    localStorage.setItem("abt-sidebar-collapsed", collapsed ? "1" : "0");
    document.documentElement.dataset.sidebarCollapsed = collapsed ? "1" : "0";
  }, [collapsed]);

  const navClass = ({ isActive }) =>
    `nav-item ${isActive ? "active" : ""}`;

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-brand-row">
        <div className="brand">
          <div className="brand-icon">⚔️</div>

          {!collapsed && (
            <div className="brand-copy">
              <div className="brand-title">Albion Tracker</div>
              <div className="brand-subtitle">Business & Profit Tracker</div>
            </div>
          )}
        </div>

        <button
          type="button"
          className="sidebar-toggle"
          onClick={() => setCollapsed((value) => !value)}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </button>
      </div>

      <nav className="nav-list">
        {mainItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={navClass}
            title={collapsed ? label : undefined}
          >
            <Icon size={19} />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <NavLink
          to="/settings"
          className={navClass}
          title={collapsed ? "Settings" : undefined}
        >
          <Settings size={19} />
          {!collapsed && <span>Settings</span>}
        </NavLink>
      </div>
    </aside>
  );
}
