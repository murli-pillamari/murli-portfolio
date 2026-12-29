import { Mail } from "lucide-react";
import SquiggleDivider from "@/components/SquiggleDivider";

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

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
    >
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932L18.901 1.153Zm-1.291 19.5h2.039L6.486 3.24H4.298l13.312 17.413Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/murli-pillamari",
    icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: LinkedInIcon,
  },
  {
    label: "X / Twitter",
    href: "https://x.com/",
    icon: XIcon,
  },
  {
    label: "Email",
    href: "mailto:hello@example.com",
    icon: Mail,
  },
];

export default function Home() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center py-12 text-center sm:py-20">
      <section className="w-full">
        <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-6xl">
          Hey, I&apos;m <span className="text-accent">Murli Pillamari</span>!
        </h1>

        <div className="mt-8 space-y-1 text-base leading-8 text-text-secondary sm:text-lg sm:leading-9">
          <p>
            A full-stack software engineer based in Vapi, Gujarat, India.
          </p>
          <p>
            I specialize in building scalable web apps using{" "}
            <span className="underline decoration-text-muted underline-offset-4">
              React
            </span>
            ,{" "}
            <span className="underline decoration-text-muted underline-offset-4">
              Next.js
            </span>{" "}
            &amp;{" "}
            <span className="underline decoration-text-muted underline-offset-4">
              Node.js
            </span>
            .
          </p>
          <p>
            Previously engineered ESG &amp; AI platforms at{" "}
            <span className="underline decoration-text-muted underline-offset-4">
              Powerweave Software
            </span>
            .
          </p>
        </div>

        <SquiggleDivider className="mx-auto mt-10" />
      </section>

      <section className="mt-16 w-full sm:mt-20">
        <h2 className="mb-6 text-sm font-bold text-text-primary">Find me on</h2>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-5">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
              className="flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-accent"
            >
              <Icon aria-hidden="true" className="h-4 w-4" />
              {label}
            </a>
          ))}
        </div>
      </section>

      <section className="mt-16 w-full sm:mt-20">
        <h2 className="mb-5 text-sm font-bold text-text-primary">Contact</h2>
        <p className="text-sm leading-7 text-text-secondary sm:text-base">
          You can reach me out anytime at{" "}
          <a
            // Replace this placeholder address with your real email address.
            href="mailto:hello@example.com"
            className="font-bold text-text-primary underline decoration-accent decoration-2 underline-offset-4"
          >
            hello@example.com
          </a>
        </p>
      </section>
    </div>
  );
}
