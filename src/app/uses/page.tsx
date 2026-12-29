// TODO: Re-enable /uses page later

import { redirect } from "next/navigation";

/*
import SquiggleDivider from "@/components/SquiggleDivider";

type Item = {
  label: string;
  value: string;
};

function ItemList({ items }: { items: Item[] }) {
  return (
    <dl className="mt-6 space-y-5">
      {items.map((item) => (
        <div key={item.label}>
          <dt className="text-sm text-text-muted">{item.label}</dt>
          <dd className="mt-1.5 text-base leading-7 text-text-primary">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

const hardwareItems: Item[] = [
  { label: "Laptop", value: "Lenovo LOQ 15IAX9 (Windows)" },
  { label: "Smartphone", value: "Realme 15T" },
  { label: "Audio", value: "Boult Audio AirBass PowerBuds" },
];

const devToolItems: Item[] = [
  { label: "IDE", value: "Visual Studio Code" },
  {
    label: "AI Assistants",
    value: "Cursor, GitHub Copilot, Claude AI",
  },
  {
    label: "Stack",
    value: "TypeScript, Next.js, Node.js, PostgreSQL",
  },
  { label: "Containers & Cloud", value: "Docker, AWS, Vercel" },
];

const databaseItems: Item[] = [
  {
    label: "Relational",
    value: "PostgreSQL (Neon, Supabase), SQLite",
  },
  { label: "NoSQL", value: "MongoDB" },
  { label: "ORMs", value: "Prisma, Drizzle ORM, Mongoose" },
];

export default function UsesPage() {
  return (
    <div className="mx-auto max-w-3xl py-10 sm:py-16">
      <header>
        <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
          Uses
        </h1>
        <p className="mt-7 text-base leading-8 text-text-secondary sm:text-lg">
          The hardware and software I use on a day-to-day basis.
        </p>
        <SquiggleDivider className="mt-8" />
      </header>

      <div className="mt-14 space-y-6 sm:mt-16">
        <section className="rounded-xl border border-border bg-surface p-6">
          <h2 className="text-xl font-bold text-text-primary">Hardware</h2>
          <ItemList items={hardwareItems} />
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-xl border border-border bg-surface p-6">
            <h2 className="text-xl font-bold text-text-primary">Dev Tools</h2>
            <ItemList items={devToolItems} />
          </section>

          <section className="rounded-xl border border-border bg-surface p-6">
            <h2 className="text-xl font-bold text-text-primary">
              Databases &amp; ORMs
            </h2>
            <ItemList items={databaseItems} />
          </section>
        </div>
      </div>
    </div>
  );
}
*/

export default function UsesPage() {
  redirect("/");
}
