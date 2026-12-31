import { useState } from "react";
import { Moon, Sun } from "lucide-react";

const root = document.documentElement;

// index.html applies the saved theme before the page shows; this button changes it
const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() => root.dataset.theme === "dark");
  const Icon = isDark ? Sun : Moon;

  const toggle = () => {
    const next = isDark ? "light" : "dark";
    root.dataset.theme = next;
    setIsDark(!isDark);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage is blocked: the theme still changes, it just isn't remembered
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="-mb-2 -ml-2.5 mt-2 grid size-11 cursor-pointer place-items-center rounded-full transition-opacity hover:opacity-70"
    >
      <Icon size={24} aria-hidden="true" />
    </button>
  );
};

export default ThemeToggle;
