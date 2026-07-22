"use client";

import { useEffect, useState } from "react";
import { FiSun, FiMoon } from "react-icons/fi";

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("light-theme", isLight);
  }, [isLight]);

  return (
    <button
      data-cursor-hover
      onClick={() => setIsLight((v) => !v)}
      aria-label="Toggle theme"
      className="w-9 h-9 rounded-full glass flex items-center justify-center text-gold hover:bg-gold hover:text-obsidian transition-colors duration-300"
    >
      {isLight ? <FiMoon size={14} /> : <FiSun size={14} />}
    </button>
  );
}
