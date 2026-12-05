
import { useEffect, useState } from "react";
import Sidebar, { pageTitleFromPath } from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import useTheme from "./hooks/useTheme";

import Overview from "./pages/Overview/Overview";
import ModelsPage from "./pages/Models/Models";
import ResultsPage from "./pages/Results/Results";
import History from "./pages/History/History";
import Methodology from "./pages/Methodology/Methodology";
import About from "./pages/About/About";

import "./styles/app.css";

const validPaths = [
  "/",
  "/models",
  "/results",
  "/history",
  "/methodology",
  "/about",
];

function readPath() {
  const normalized =
    window.location.pathname.replace(/\/+$/, "") || "/";

  return validPaths.includes(normalized) ? normalized : "/";
}

export default function App() {
  const [path, setPath] = useState(readPath);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const syncPath = () => {
      const nextPath = readPath();

      if (window.location.pathname !== nextPath) {
        window.history.replaceState({}, "", nextPath);
      }

      setPath(nextPath);
    };

    syncPath();

    window.addEventListener("popstate", syncPath);

    return () => {
      window.removeEventListener("popstate", syncPath);
    };
  }, []);

  const navigate = (nextPath: string) => {
    if (nextPath !== path) {
      window.history.pushState({}, "", nextPath);
      setPath(nextPath);
    }

    setMobileNavOpen(false);
  };

  let page;

  switch (path) {
    case "/models":
      page = <ModelsPage />;
      break;

    case "/results":
      page = <ResultsPage />;
      break;

    case "/history":
      page = <History />;
      break;

    case "/methodology":
      page = <Methodology />;
      break;

    case "/about":
      page = <About />;
      break;

    default:
      page = <Overview />;
  }

  return (
    <div className="app-shell">
      {mobileNavOpen && (
        <button
          className="mobile-scrim"
          aria-label="Close navigation"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      <Sidebar
        path={path}
        mobileOpen={mobileNavOpen}
        onNavigate={navigate}
      />

      <main className="main-area">
        <Topbar
          title={pageTitleFromPath(path)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenMenu={() => setMobileNavOpen(true)}
        />

        {page}
      </main>
    </div>
  );
}
