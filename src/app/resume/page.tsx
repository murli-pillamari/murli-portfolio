import Link from "next/link";
import SquiggleDivider from "@/components/SquiggleDivider";

const skills = [
  "Next.js",
  "React.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Redux / Zustand",
  "Node.js",
  "Express.js",
  "NestJS",
  "GraphQL",
  "PostgreSQL",
  "MongoDB",
  "SQLite",
  "Prisma",
  "Drizzle ORM",
  "Docker",
  "Git",
  "GitHub",
  "AWS (EC2, S3, IAM)",
  "Vercel",
  "Supabase",
  "Neon",
];

const roles = [
  {
    title: "Full Stack Developer",
    company: "Powerweave Software Pvt Ltd",
    location: "India",
    type: "Full-Time",
    period: "Jun 2024 – May 2026",
    bullets: [
      "Developed enterprise ESG compliance and carbon accounting modules for Snowkap.",
      "Built GHG analytics dashboards and AI-assisted BRSR assessment workflows with document parsing.",
      "Implemented 4-second DB auto-polling for real-time extraction status and optimized PostgreSQL queries, cutting API response times by ~30%.",
    ],
  },
  {
    title: "MERN Stack Developer",
    company: "Infusion Analysts Pvt Ltd",
    location: "India",
    type: "Full-Time",
    period: "Jun 2022 – Jun 2024",
    bullets: [
      "Architected RESTful APIs, backend microservices, and full-stack web features across MongoDB, Express, React, and Node.js.",
    ],
  },
  {
    title: "Frontend Developer",
    company: "Actonate Pvt Ltd",
    location: "India",
    type: "Full-Time",
    period: "Sep 2021 – Apr 2022",
    bullets: [
      "Integrated Strapi Headless CMS with React.js and Next.js applications.",
    ],
  },
  {
    title: "Software Engineering Intern",
    company: "Biznoware Solutions Pvt Ltd",
    location: "India",
    type: "Internship",
    period: "Jan 2021 – Jul 2021",
    bullets: [
      "Contributed to full-stack web development and core application features.",
    ],
  },
];

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-3xl py-10 sm:py-16">
      <header>
        <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
          My Resume / CV
        </h1>
        <p className="mt-7 max-w-2xl text-base leading-8 text-text-secondary sm:text-lg">
          I&apos;m a full-stack engineer with 4.5+ years of experience building
          modern web applications. On this page, you can learn more about my
          tech stack and previous work experience.
        </p>
        <SquiggleDivider className="mt-8" />
      </header>

      <section id="skills" className="scroll-mt-24 pt-16 sm:pt-20">
        <h2 className="text-2xl font-bold tracking-tight text-text-primary">
          Skills
        </h2>
        <p className="mt-3 text-sm leading-7 text-text-secondary sm:text-base">
          Here are the frameworks, libraries, services, and runtimes I work
          with regularly.
        </p>
        <div className="mt-7 flex flex-wrap gap-2.5">
          {skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-2 text-xs text-text-secondary sm:text-sm"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="pt-16 sm:pt-20">
        <h2 className="text-2xl font-bold tracking-tight text-text-primary">
          Work History
        </h2>
        <p className="mt-3 text-sm leading-7 text-text-secondary sm:text-base">
          Below you will find a summary of my past employment experience.
          Additionally, if you require, you can{" "}
          <Link
            href="/resume.pdf"
            className="text-text-primary underline decoration-accent decoration-2 underline-offset-4"
          >
            download my resume
          </Link>
          .
        </p>

        <div className="mt-10 border-l border-border pl-7 sm:pl-9">
          {roles.map((role) => (
            <article key={role.title} className="relative pb-12 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[34px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_3px_rgba(245,158,11,0.25)] sm:-left-[42px]"
              />

              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-bold text-text-primary">
                    {role.title}
                  </h3>
                  <p className="mt-1 text-sm text-text-secondary">
                    {role.company} · {role.location} · {role.type}
                  </p>
                </div>
                <p className="shrink-0 text-sm text-text-muted">
                  {role.period}
                </p>
              </div>

              <ul className="mt-5 space-y-3 text-sm leading-7 text-text-secondary">
                {role.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-text-muted"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
