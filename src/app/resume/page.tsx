import Link from "next/link";
import SquiggleDivider from "@/components/SquiggleDivider";

const skillGroups = [
  {
    title: "Frontend",
    skills:
      "React.js, Next.js, TypeScript, JavaScript (ES6+), Tailwind CSS, Material UI, Mantine UI, React Native, Zod, i18n",
  },
  {
    title: "Backend & APIs",
    skills:
      "Node.js, Express.js, REST APIs, GraphQL, Hasura, WebSockets, Webhooks, JWT, RBAC, Razorpay",
  },
  {
    title: "Databases & ORMs",
    skills:
      "PostgreSQL, MongoDB, SQLite, Neon, Prisma, Drizzle ORM, SQL",
  },
  {
    title: "AI, Cloud & Tools",
    skills:
      "AWS (S3, IAM, EC2, SQS, SNS, DynamoDB), Docker, Git, GitHub, Vercel, Strapi CMS, Clerk, CI/CD, Postman, Figma",
  },
];

const roles = [
  {
    title: "Full Stack Developer",
    company: "Powerweave Software",
    location: "Contract",
    period: "Jun 2024 – May 2026",
    bullets: [
      "Developed and maintained full-stack SaaS applications using React.js, Next.js, TypeScript, Node.js, and PostgreSQL.",
      "Built sustainability reporting workflows (BRSR Core, emissions dashboards, Grid/Captive Power) and an AI-powered Document Repository backed by AWS S3 and Python extraction.",
      "Implemented an AI Chat module for document interaction with real-time processing status updates.",
      "Optimized PostgreSQL queries and API performance, achieving ~30% faster API response times.",
      "Worked on GraphQL/Hasura APIs, triggers, views, session management, Mantine pagination, and Zod validation.",
    ],
  },
  {
    title: "MERN Stack Developer",
    company: "Infusion Analysts",
    location: "Ahmedabad, Gujarat",
    period: "Jun 2022 – Jun 2024",
    bullets: [
      "Developed full-stack banking-domain applications using MongoDB, Express.js, React.js, and Node.js.",
      "Designed database schemas, REST APIs, and AWS integrations (S3, SQS, SNS, DynamoDB, IAM).",
      "Mentored 2–3 junior developers, reviewed pull requests, and collaborated directly with clients.",
    ],
  },
  {
    title: "Frontend Developer",
    company: "Actonet IT Solutions",
    location: "",
    period: "Sep 2021 – Apr 2022",
    bullets: [
      "Built responsive React.js and Next.js interfaces with Tailwind CSS, Figma-to-code, and i18n support.",
      "Integrated REST APIs, Strapi CMS, and Razorpay payment gateway workflows.",
    ],
  },
  {
    title: "Software Development Intern",
    company: "Biznoware Pvt Ltd",
    location: "",
    period: "Jan 2021 – Aug 2021 (approx.)",
    bullets: [
      "Built foundational software engineering experience working with Python and React Native.",
    ],
  },
];

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Parul University, Gujarat",
    period: "2021",
    detail: "CGPA: 8.59 / 10",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "ROFEL College of Applied Sciences (VNSGU), Vapi",
    period: "2019",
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
          I&apos;m a full-stack engineer with 5+ years of experience building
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
        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-border bg-surface p-5"
            >
              <h3 className="text-sm font-bold text-text-primary">
                {group.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-text-secondary">
                {group.skills}
              </p>
            </div>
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
            href="/Murli_Pillamari_Senior_Full_Stack_Engineer_Resume.pdf"
            className="text-text-primary underline decoration-accent decoration-2 underline-offset-4"
            target="_blank"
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
                    {role.company}
                    {role.location ? ` · ${role.location}` : ""}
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

      <section className="pt-16 sm:pt-20">
        <h2 className="text-2xl font-bold tracking-tight text-text-primary">
          Education
        </h2>
        <div className="mt-10 border-l border-border pl-7 sm:pl-9">
          {education.map((item) => (
            <article key={item.degree} className="relative pb-10 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[34px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_3px_rgba(245,158,11,0.25)] sm:-left-[42px]"
              />
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-bold text-text-primary">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-sm text-text-secondary">
                    {item.institution}
                  </p>
                  {item.detail ? (
                    <p className="mt-1 text-sm text-text-muted">{item.detail}</p>
                  ) : null}
                </div>
                <p className="shrink-0 text-sm text-text-muted">
                  {item.period}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
