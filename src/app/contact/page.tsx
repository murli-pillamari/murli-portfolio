import SquiggleDivider from "@/components/SquiggleDivider";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl py-10 sm:py-16">
      <header>
        <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
          Get in touch
        </h1>
        <p className="mt-7 text-base leading-8 text-text-secondary sm:text-lg">
          Have an interesting project or opportunity? I&apos;d love to connect,
          discuss ideas, and build something impactful together.
        </p>
        <SquiggleDivider className="mt-8" />
      </header>

      <section className="mt-14 space-y-5 text-base leading-8 text-text-secondary sm:mt-16 sm:text-lg">
        <p>
          You can reach me out anytime at{" "}
          <a
            href="mailto:murlipillamari6@gmail.com"
            className="font-bold text-text-primary underline decoration-amber-500 decoration-2 underline-offset-4"
          >
            murlipillamari6@gmail.com
          </a>
          .
        </p>
        <p>
          As a backup option, you can{" "}
          <a
            href="https://www.linkedin.com/in/murli-pillamari/"
            target="_blank"
            rel="noreferrer"
            className="font-bold text-text-primary underline decoration-amber-500 decoration-2 underline-offset-4"
          >
            message me on LinkedIn
          </a>
          .
        </p>
        <p className="pt-3 text-sm text-text-muted">
          Immediate Joiner (0 days notice) · Open to Remote, Hybrid, or On-site
          · Open to relocation.
        </p>
      </section>
    </div>
  );
}
