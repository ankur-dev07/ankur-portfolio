"use client";

import ThemeToggle from "@/components/ui/ThemeToggle";
import { FiGithub, FiInstagram, FiYoutube } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-12 px-6 md:px-[6vw]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <span className="font-display text-lg">
          Ankur<span className="text-gold">.</span>
        </span>

        <div className="flex items-center gap-5 text-mist">
          <a href="#" data-cursor-hover aria-label="GitHub" className="hover:text-gold transition-colors">
            <FiGithub size={18} />
          </a>
          <a href="#" data-cursor-hover aria-label="Instagram" className="hover:text-gold transition-colors">
            <FiInstagram size={18} />
          </a>
          <a href="#" data-cursor-hover aria-label="YouTube" className="hover:text-gold transition-colors">
            <FiYoutube size={18} />
          </a>
          <ThemeToggle />
        </div>

        <span className="text-xs text-mist/60">
          © {new Date().getFullYear()} Ankur. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
