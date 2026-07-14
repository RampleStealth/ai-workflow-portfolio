const featuredProjects = [
  {
    title: "Resume Tailor AI",
    description:
      "Tailors resumes to a job description while preserving the candidate’s authentic experience.",
    tags: ["Next.js", "Groq", "AI"],
    status: "Live demo",
    href: "/projects/resume-tailor",
  },
  {
    title: "Email Organizer AI",
    description:
      "Classifies email content by category and priority, then provides a concise summary and next action.",
    tags: ["Next.js", "Groq", "AI"],
    status: "Live demo",
    href: "/projects/email-organizer",
  },
  {
    title: "Workflow Visualizer",
    description:
      "Makes automation workflows easier to understand with an interactive visual interface.",
    tags: ["React", "n8n", "UX"],
    status: "Planned build",
    href: null,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100">
      <div className="absolute inset-x-0 top-0 -z-0 h-[420px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-500/15 via-[#09090b] to-[#09090b]" />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-6 lg:px-8">
        <header className="flex items-center justify-between py-6">
          <a href="/" className="text-sm font-semibold tracking-tight text-white">
            Rameses Jay Wong
          </a>

          <nav aria-label="Main navigation" className="flex items-center gap-5">
            <a
              href="#projects"
              className="text-sm text-zinc-400 transition hover:text-white"
            >
              Projects
            </a>

            <a
              href="https://github.com/RampleStealth"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-zinc-400 transition hover:text-white"
            >
              GitHub
            </a>
          </nav>
        </header>

        <section className="flex flex-1 flex-col justify-center py-20">
          <p className="mb-6 inline-flex w-fit rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-200">
            AI Engineer · Software Developer
          </p>

          <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-balance text-white sm:text-6xl lg:text-7xl">
            Building practical AI systems that make work flow better.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400 sm:text-xl">
            I design and build AI-powered web applications, automation workflows,
            and reliable software systems that solve real business problems.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              Explore projects
            </a>

            <a
              href="mailto:rameseswong@gmail.com"
              className="rounded-lg border border-zinc-700 px-5 py-3 text-sm font-semibold text-white transition hover:border-zinc-500 hover:bg-zinc-900"
            >
              Get in touch
            </a>
          </div>

          <dl className="mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-zinc-800 pt-8">
            <div>
              <dt className="text-sm text-zinc-500">Focus</dt>
              <dd className="mt-2 font-medium text-white">AI products</dd>
            </div>
            <div>
              <dt className="text-sm text-zinc-500">Stack</dt>
              <dd className="mt-2 font-medium text-white">Next.js + Supabase</dd>
            </div>
            <div>
              <dt className="text-sm text-zinc-500">Automation</dt>
              <dd className="mt-2 font-medium text-white">n8n workflows</dd>
            </div>
          </dl>
        </section>

        <section id="projects" className="border-t border-zinc-800 py-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-cyan-300">Selected work</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">
                Projects built around real workflows.
              </h2>
            </div>
            <p className="text-sm text-zinc-500">More projects in progress</p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <article
                key={project.title}
                className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:-translate-y-1 hover:border-zinc-700 hover:bg-zinc-900"
              >
                <p className="text-sm font-medium text-cyan-300">{project.status}</p>
                <h3 className="mt-4 text-xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  {project.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                {project.href ? (
                  <a
                    href={project.href}
                    className="mt-6 inline-flex text-sm font-semibold text-white transition group-hover:text-cyan-300"
                  >
                    Open live demo →
                  </a>
                ) : (
                  <p className="mt-6 text-sm text-zinc-500">In development</p>
                )}
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
