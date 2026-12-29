"use client";

import { Moon, Sun } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useTheme } from "@/context/ThemeContext";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
    >
      <path d="M12 .5A12 12 0 0 0 8.2 23.9c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.7.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2V23c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <header className="border-b border-border/70">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 w-full max-w-4xl items-center justify-between px-6 sm:px-8"
      >
        <Link
          href="/"
          aria-label="Murli Pillamari home"
          className="text-xl font-bold tracking-tight"
        >
          <span className="italic text-accent">{"//"}</span>{" "}
          <span className="text-text-primary">MP</span>
        </Link>

        <div className="flex items-center gap-5 sm:gap-7">
          <div className="hidden items-center gap-6 text-xs font-medium tracking-[0.18em] sm:flex">
            <Link
              href="/projects"
              className="text-text-secondary transition-colors hover:text-accent"
            >
              Projects
            </Link>
            <Link
              href="/resume"
              className="text-text-secondary transition-colors hover:text-accent"
            >
              Resume
            </Link>
            <Link
              href="/contact"
              className="text-text-secondary transition-colors hover:text-accent"
            >
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-3 border-l border-border pl-5 text-text-muted">
            <a
              href="https://github.com/murli-pillamari"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="transition-colors hover:text-text-primary"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title="Toggle theme"
              className="ml-1 inline-flex h-6 w-6 items-center justify-center text-accent transition-colors hover:text-text-primary cursor-pointer"
            >
              {mounted ? (
                theme === "dark" ? (
                  <Sun aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <Moon aria-hidden="true" className="h-4 w-4" />
                )
              ) : (
                <span aria-hidden="true" className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
