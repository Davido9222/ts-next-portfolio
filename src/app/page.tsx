import Link from "next/link";

const projects = [
  {
    title: "Next.js TypeScript SaaS Starter",
    desc: "Full-stack app with API routes, Prisma, Postgres, and production-grade patterns.",
    href: "https://github.com/YOUR_GITHUB_USERNAME/nextjs-ts-saas-starter",
    tags: ["Next.js", "TypeScript", "Prisma", "Postgres"],
  },
  {
    title: "Portfolio Website ",
    desc: "Modern portfolio built with Next.js App Router + Tailwind + TypeScript.",
    href: "https://github.com/YOUR_GITHUB_USERNAME/ts-next-portfolio",
    tags: ["Next.js", "TypeScript", "Tailwind"],
  },
];

const skills = [
  "TypeScript", "Next.js", "React", "Node.js",
  "REST APIs", "PostgreSQL", "Prisma", "Docker",
  "CI/CD", "Testing", "Performance", "Security basics",
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <header className="flex flex-col gap-6">
        <div className="inline-flex items-center gap-2 text-sm text-zinc-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Available for TypeScript/Next.js full-stack roles
        </div>

        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          David Ayeni — Full-Stack Developer
          <span className="block text-zinc-300">
            Specialized in TypeScript / Next.js
          </span>
        </h1>

        <p className="max-w-2xl text-zinc-300 leading-relaxed">
          I build fast, reliable web apps end-to-end: UI, APIs, databases, and deployments.
          I focus on clean TypeScript, maintainable architecture, and great UX.
        </p>

        <div className="flex flex-wrap gap-3">
          <Link
            className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-zinc-950 hover:opacity-90"
            href="#contact"
          >
            Contact
          </Link>
          <Link
            className="rounded-xl border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-50 hover:bg-zinc-900"
            href="#projects"
          >
            Projects
          </Link>
          <Link
            className="rounded-xl border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-50 hover:bg-zinc-900"
            href="https://github.com/YOUR_GITHUB_USERNAME"
            target="_blank"
          >
            GitHub
          </Link>
          <Link
            className="rounded-xl border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-50 hover:bg-zinc-900"
            href="https://www.linkedin.com/in/YOUR_LINKEDIN"
            target="_blank"
          >
            LinkedIn
          </Link>
        </div>
      </header>

      <section className="mt-14">
        <h2 className="text-xl font-semibold">Core skills</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {skills.map((s) => (
            <span
              key={s}
              className="rounded-full border border-zinc-800 bg-zinc-900/50 px-3 py-1 text-sm text-zinc-200"
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      <section id="projects" className="mt-14">
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-semibold">Projects</h2>
          <span className="text-sm text-zinc-400">TypeScript-first</span>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {projects.map((p) => (
            <Link
              key={p.title}
              href={p.href}
              target="_blank"
              className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 hover:bg-zinc-900"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold group-hover:underline">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
                <span className="text-zinc-400">↗</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-zinc-950/50 px-2.5 py-1 text-xs text-zinc-300 border border-zinc-800"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="contact" className="mt-14">
        <h2 className="text-xl font-semibold">Contact</h2>
        <div className="mt-4 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
          <p className="text-zinc-300">
            Email:{" "}
            <a className="underline" href="mailto:ayenidavid92@gmail.com">
              ayenidavid92@gmail.com
            </a>
          </p>
          <p className="mt-2 text-zinc-400 text-sm">
            Replace links with your GitHub/LinkedIn
          </p>
        </div>
      </section>

      <footer className="mt-16 text-sm text-zinc-500">
        © {new Date().getFullYear()} David Ayeni — Built with Next.js + TypeScript
      </footer>
    </main>
  );
}
