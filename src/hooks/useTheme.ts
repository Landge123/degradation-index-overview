import { useEffect, useState } from "react";
export type Theme = "dark" | "light";
function readInitialTheme(): Theme {
  return window.localStorage.getItem("di-theme") === "light" ? "light" : "dark";
}
export default function useTheme() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("di-theme", theme);
  }, [theme]);
  const toggleTheme = () => setTheme((current) => current === "dark" ? "light" : "dark");
  return { theme, toggleTheme };
}
