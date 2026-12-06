"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setIsLight(document.documentElement.classList.contains("light"));
    setMounted(true);
  }, []);

  function toggleTheme() {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {
      /* storage can be unavailable in private mode */
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="icon-btn relative overflow-hidden"
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      aria-pressed={isLight}
      title={isLight ? "Switch to dark theme" : "Switch to light theme"}
    >
      <span
        className={`absolute inset-0 grid place-items-center transition-all duration-300 ${
          mounted && isLight ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
        }`}
        aria-hidden="true"
      >
        <Sun className="h-[17px] w-[17px]" />
      </span>
      <span
        className={`grid place-items-center transition-all duration-300 ${
          mounted && isLight ? "translate-y-3 opacity-0" : "translate-y-0 opacity-100"
        }`}
        aria-hidden="true"
      >
        <Moon className="h-[17px] w-[17px]" />
      </span>
    </button>
  );
}
