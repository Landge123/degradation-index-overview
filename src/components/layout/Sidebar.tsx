
import {
  Activity,
  BarChart3,
  BookOpen,
  Boxes,
  CircleHelp,
  Clock3,
} from "lucide-react";

const navigation = [
  { label: "Overview", path: "/", icon: Activity },
  { label: "Models", path: "/models", icon: Boxes },
  { label: "Results", path: "/results", icon: BarChart3 },
  { label: "History", path: "/history", icon: Clock3 },
  { label: "Methodology", path: "/methodology", icon: BookOpen },
  { label: "About", path: "/about", icon: CircleHelp },
];

export const pageTitleFromPath = (path: string) =>
  navigation.find((item) => item.path === path)?.label ?? "Overview";

interface SidebarProps {
  path: string;
  mobileOpen: boolean;
  onNavigate: (path: string) => void;
}

export default function Sidebar({
  path,
  mobileOpen,
  onNavigate,
}: SidebarProps) {
  return (
    <aside
      className={`sidebar ${mobileOpen ? "sidebar--open" : ""}`}
    >
      <div className="brand">
        <div className="brand-mark" aria-hidden="true">
          &gt;_
        </div>

        <div className="brand-name">
          The Degradation
          <br />
          Index
        </div>

        <p>
          Measuring the reliability
          <br />
          of AI assistants over time.
        </p>
      </div>

      <nav className="side-nav" aria-label="Main navigation">
        {navigation.map(({ label, path: target, icon: Icon }) => {
          const isActive = path === target;

          return (
            <button
              key={label}
              className={`nav-item ${
                isActive ? "nav-item--active" : ""
              }`}
              onClick={() => onNavigate(target)}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon size={18} strokeWidth={2.1} />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="version-card">
          <strong>v0.2.0</strong>
          <span>Benchmark · Week 1</span>
        </div>
      </div>
    </aside>
  );
}
