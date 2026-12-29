import { ArrowUpRight } from "lucide-react";
import SquiggleDivider from "@/components/SquiggleDivider";

type Project = {
  title: string;
  description: string;
  tags: string[];
  link?: {
    label: string;
    href: string;
  };
};

const personalProjects: Project[] = [
  {
    title: "Chat With Your Documents (RAG App)",
    description:
      "Multi-tenant Retrieval-Augmented Generation web app featuring table-aware PDF/DOCX ingestion, atomic document versioning, auto-discovery summaries, grounded Q&A with verified [SRC-N] citations, and transactional hard deletion.",
    tags: [
      "Next.js",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "pgvector",
      "Gemini API",
      "Docker",
    ],
    link: {
      label: "Live Demo",
      href: "https://chat-with-documents-v2.vercel.app/",
    },
  },
  {
    title: "Quicklink",
    description:
      "SaaS web application built with Next.js App Router, Drizzle ORM, and Neon PostgreSQL featuring auth modal and active-status handling.",
    tags: ["Next.js", "TypeScript", "Drizzle ORM", "Neon PostgreSQL"],
    link: {
      label: "Live Demo",
      href: "https://quicklink-snowy.vercel.app/",
    },
  },
  {
    title: "SevaSetu",
    description:
      "Gujarati-first income certificate workflow supporting role-based access (Clerk, Talati, Deputy Mamlatdar, Mamlatdar), audit history, and AI-assisted checklist/metadata suggestions.",
    tags: ["Next.js", "TypeScript", "Prisma", "Clerk", "Vercel"],
    link: {
      label: "Live Demo",
      href: "https://sevasetu-git-main-murli-pillamaris-projects.vercel.app/",
    },
  },
  {
    title: "Quality Inspection Tracker",
    description:
      "Web application for tracking fabric quality inspections and defects with offline-first LocalStorage support and sync workflows.",
    tags: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "SQLite",
    ],
    link: {
      label: "GitHub Repo",
      href: "https://github.com/murli-pillamari/quality-inspection-tracker",
    }
  },
];

const professionalProjects: Project[] = [
  {
    title: "Snowkap – Sustainability Management SaaS",
    description:
      "ESG and BRSR Core reporting platform with emissions dashboards, AI-powered Document Repository (AWS S3 + Python extraction), AI Chat, and ~30% faster PostgreSQL APIs.",
    tags: [
      "Next.js",
      "TypeScript",
      "Hasura",
      "GraphQL",
      "PostgreSQL",
      "AWS S3",
    ],
  },
  {
    title: "Sleek – Banking Application",
    description:
      "MERN-stack banking application featuring webhook-based backend integrations and AWS IAM role-based access.",
    tags: ["React", "Node.js", "Express", "MongoDB", "AWS"],
  },
  {
    title: "X0PA – Recruitment / Talent Platform",
    description:
      "Talent management platform with automated candidate email notifications powered by scheduled midnight cron jobs.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Cron Jobs"],
  },
];

function ProjectCard({
  project,
  privateProject = false,
}: {
  project: Project;
  privateProject?: boolean;
}) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-border bg-surface p-6">
      {privateProject ? (
        <span className="mb-4 w-fit rounded-full border border-border px-2.5 py-1 text-[0.65rem] font-medium tracking-wide text-text-muted">
          Client Work · Private Repo
        </span>
      ) : null}

      <h3 className="text-xl font-bold tracking-tight text-text-primary">
        {project.title}
      </h3>
      <p className="mt-4 flex-1 text-sm leading-7 text-text-secondary">
        {project.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-background px-2.5 py-1 text-[0.68rem] text-text-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      {project.link ? (
        <a
          href={project.link.href}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-text-primary"
        >
          {project.link.label}
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      ) : (
        <span className="mt-6 w-fit text-sm font-semibold text-text-muted">
          Local / Private
        </span>
      )}
    </article>
  );
}

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-4xl py-10 sm:py-16">
      <header>
        <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
          Projects
        </h1>
        <p className="mt-7 max-w-2xl text-base leading-8 text-text-secondary sm:text-lg">
          A selection of personal SaaS projects and professional client
          platforms I've built.
        </p>
        <SquiggleDivider className="mt-8" />
      </header>

      <section className="pt-16 sm:pt-20">
        <h2 className="text-2xl font-bold tracking-tight text-text-primary">
          Personal Projects
        </h2>
        <div className="mt-7 grid gap-6 md:grid-cols-2">
          {personalProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section className="pt-16 sm:pt-20">
        <h2 className="text-2xl font-bold tracking-tight text-text-primary">
          Professional / Client Platforms
        </h2>
        <div className="mt-7 grid gap-6 md:grid-cols-2">
          {professionalProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              privateProject
            />
          ))}
        </div>
      </section>
    </div>
  );
}
