import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    const stored = localStorage.getItem("trf-theme");
    const initial = stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setIsDark(initial);
    document.documentElement.classList.toggle("dark", initial);
  }, []);
  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("trf-theme", next ? "dark" : "light");
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle day / night"
      className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card text-foreground shadow-sm transition-transform hover:scale-110 hover:rotate-12"
    >
      {isDark ? <Sun className="h-4 w-4 text-wheat" /> : <Moon className="h-4 w-4 text-primary" />}
    </button>
  );
}
