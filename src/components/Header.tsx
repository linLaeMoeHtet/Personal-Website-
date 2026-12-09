import React from 'react';
import { Sun, Moon, Share2 } from 'lucide-react';

interface HeaderProps {
  name: string;
  darkMode: boolean;
  onToggleTheme: () => void;
  onOpenShare: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  name,
  darkMode,
  onToggleTheme,
  onOpenShare,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-[#161617]/80 backdrop-blur-xl border-b border-black/[0.08] dark:border-white/[0.08] transition-colors">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="text-sm md:text-base font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7] hover:opacity-75 transition-opacity whitespace-nowrap shrink-0"
        >
          {name}
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-normal text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80">
          <a href="#github-account" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors whitespace-nowrap shrink-0">
            GitHub
          </a>
          <a href="#education" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors whitespace-nowrap shrink-0">
            Education
          </a>
          <a href="#future-goals" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors whitespace-nowrap shrink-0">
            Future Vision
          </a>
          <a href="#skills" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors whitespace-nowrap shrink-0">
            Skills &amp; Life
          </a>
          <a href="#contact" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors whitespace-nowrap shrink-0">
            Contact
          </a>
        </nav>

        {/* Zone 3: Primary Apple Blue CTA + subtle theme toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-full text-[#1d1d1f]/75 dark:text-[#f5f5f7]/75 hover:text-[#1d1d1f] dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-[#2997ff]" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenShare}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#0071e3] hover:bg-[#0077ed] rounded-full transition-colors whitespace-nowrap shrink-0"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share Profile</span>
          </button>
        </div>
      </div>
    </header>
  );
};
