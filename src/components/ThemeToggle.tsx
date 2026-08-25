"use client";

import { useState, useRef, useEffect } from "react";
import { Sun, Moon, Laptop, Sparkles } from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface ThemeToggleProps {
  variant?: "compact" | "full" | "dropdown";
  className?: string;
}

export default function ThemeToggle({ variant = "compact", className = "" }: ThemeToggleProps) {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [ripple, setRipple] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggleClick = () => {
    setRipple(true);
    setTimeout(() => setRipple(false), 600);
    toggleTheme();
  };

  if (variant === "full") {
    return (
      <div className={`flex items-center gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-slate-900/80 border border-slate-300/80 dark:border-slate-800 backdrop-blur-md ${className}`}>
        <button
          type="button"
          onClick={() => setTheme("light")}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-mono text-xs font-semibold transition-all duration-300 ${
            theme === "light"
              ? "bg-amber-400 text-slate-900 shadow-md shadow-amber-400/30 scale-105"
              : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
          }`}
          title="Light Mode"
        >
          <Sun className="w-3.5 h-3.5" />
          <span>Light</span>
        </button>
        <button
          type="button"
          onClick={() => setTheme("dark")}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-mono text-xs font-semibold transition-all duration-300 ${
            theme === "dark"
              ? "bg-neon-cyan text-slate-950 shadow-md shadow-cyan-400/30 scale-105"
              : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
          }`}
          title="Dark Mode"
        >
          <Moon className="w-3.5 h-3.5" />
          <span>Dark</span>
        </button>
        <button
          type="button"
          onClick={() => setTheme("system")}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-mono text-xs font-semibold transition-all duration-300 ${
            theme === "system"
              ? "bg-purple-500 text-white shadow-md shadow-purple-500/30 scale-105"
              : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
          }`}
          title="System Preference"
        >
          <Laptop className="w-3.5 h-3.5" />
          <span>Auto</span>
        </button>
      </div>
    );
  }

  return (
    <div ref={dropdownRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        onClick={handleToggleClick}
        onContextMenu={(e) => {
          e.preventDefault();
          setIsOpen(!isOpen);
        }}
        className="relative group p-2.5 rounded-xl bg-slate-100/90 dark:bg-slate-900/90 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300/80 dark:border-cyan-500/30 text-slate-700 dark:text-neon-cyan transition-all duration-300 shadow-sm dark:shadow-[0_0_15px_rgba(0,243,255,0.2)] hover:shadow-md dark:hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] active:scale-95 flex items-center justify-center overflow-hidden"
        aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
        title={`Current: ${theme.toUpperCase()} (Click to toggle, right-click for options)`}
      >
        {/* Ripple Effect Animation on Click */}
        {ripple && (
          <span className="absolute inset-0 rounded-xl bg-cyan-400/30 dark:bg-neon-cyan/40 animate-ping pointer-events-none" />
        )}

        {/* Ambient Glow Aura */}
        <span className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 dark:from-neon-cyan dark:to-neon-purple opacity-0 group-hover:opacity-30 blur transition-opacity duration-300 -z-10" />

        <div className="relative w-5 h-5 flex items-center justify-center">
          {/* Sun icon for light mode */}
          <Sun
            className={`w-5 h-5 text-amber-500 transition-all duration-500 absolute ${
              resolvedTheme === "light"
                ? "rotate-0 scale-100 opacity-100"
                : "-rotate-90 scale-0 opacity-0"
            }`}
          />
          {/* Moon icon for dark mode */}
          <Moon
            className={`w-5 h-5 text-neon-cyan transition-all duration-500 absolute ${
              resolvedTheme === "dark"
                ? "rotate-0 scale-100 opacity-100"
                : "rotate-90 scale-0 opacity-0"
            }`}
          />
        </div>
      </button>

      {/* Dropdown Menu for Theme Selector */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-36 py-2 rounded-2xl glass-panel border border-slate-200 dark:border-cyan-500/30 shadow-2xl z-50 animate-fadeIn font-mono text-xs">
          <button
            type="button"
            onClick={() => {
              setTheme("light");
              setIsOpen(false);
            }}
            className={`w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${
              theme === "light" ? "text-amber-500 font-bold" : "text-slate-700 dark:text-slate-300"
            }`}
          >
            <Sun className="w-4 h-4" />
            <span>Light</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTheme("dark");
              setIsOpen(false);
            }}
            className={`w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${
              theme === "dark" ? "text-neon-cyan font-bold" : "text-slate-700 dark:text-slate-300"
            }`}
          >
            <Moon className="w-4 h-4" />
            <span>Dark</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTheme("system");
              setIsOpen(false);
            }}
            className={`w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${
              theme === "system" ? "text-purple-400 font-bold" : "text-slate-700 dark:text-slate-300"
            }`}
          >
            <Laptop className="w-4 h-4" />
            <span>System</span>
          </button>
        </div>
      )}
    </div>
  );
}
