
import { Github, Menu, Moon, Sun } from "lucide-react";

interface TopbarProps {
  title: string;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onOpenMenu: () => void;
}

export default function Topbar({
  title,
  theme,
  onToggleTheme,
  onOpenMenu,
}: TopbarProps) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="mobile-menu-button"
          onClick={onOpenMenu}
          aria-label="Open navigation"
        >
          <Menu size={20} />
        </button>

        <div className="topbar-breadcrumb">
          <span>Workspace</span>
          <span className="breadcrumb-separator">/</span>
          <strong>{title}</strong>
        </div>
      </div>

      <div className="topbar-actions">
        <a
          href="https://github.com/Landge123/Degradation-index"
          target="_blank"
          rel="noopener noreferrer"
          className="github-link"
        >
          <Github size={16} />
          <span>View on GitHub</span>
        </a>

        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          {theme === "dark" ? (
            <Sun size={18} />
          ) : (
            <Moon size={18} />
          )}
        </button>
      </div>
    </header>
  );
}
