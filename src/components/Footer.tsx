import { Heart } from "lucide-react";
import Link from "next/link";
import CurrentYear from "./CurrentYear";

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

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center justify-between gap-5 px-6 py-8 text-xs text-text-muted sm:flex-row sm:px-8">
        <p className="flex items-center gap-1.5">
          © <CurrentYear /> Built with
          <Heart aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
          by Murli Pillamari
        </p>

        <div className="flex items-center gap-5">
          {/*
          <Link
            href="/uses"
            className="transition-colors hover:text-text-primary"
          >
            Uses
          </Link>
          */}
          <Link
            href="/resume#skills"
            className="transition-colors hover:text-text-primary"
          >
            Tech Stack
          </Link>
          <a
            href="https://github.com/murli-pillamari"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-text-primary"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
