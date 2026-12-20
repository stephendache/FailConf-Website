import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 border-[3px] border-text-main bg-card text-text-main rounded-none hover:border-accent hover:text-accent transition-all flex items-center justify-center cursor-pointer shadow-[2px_2px_0_0_#000] hover:shadow-[2px_2px_0_0_#E50C0A]"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5" />
      ) : (
        <Moon className="w-5 h-5" />
      )}
    </button>
  );
}
