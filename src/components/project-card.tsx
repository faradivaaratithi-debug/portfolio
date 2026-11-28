import { ArrowUpRight, GitHubIcon } from "@/components/icons";
import type { Project } from "@/data/portfolio";
import { cn } from "@/lib/cn";

const accents = {
  sky: {
    banner: "from-sky-400 via-sky-300 to-lavender-300",
    tag: "bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300",
    dot: "text-sky-500",
  },
  lavender: {
    banner: "from-lavender-400 via-lavender-300 to-sky-300",
    tag: "bg-lavender-50 dark:bg-lavender-900/40 text-lavender-700 dark:text-lavender-200",
    dot: "text-lavender-500",
  },
};

export function ProjectCard({ project }: { project: Project }) {
  const accent = accents[project.accent];

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-100 dark:hover:shadow-black/40">
      <div className={cn("relative h-24 overflow-hidden bg-gradient-to-br p-5", accent.banner)}>
        <span className="rounded-full bg-white/80 dark:bg-slate-900/80 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 backdrop-blur">
          {project.kind}
        </span>
        <span
          aria-hidden="true"
          className="absolute -bottom-5 right-5 text-7xl font-black text-white/40 transition group-hover:text-white/60"
        >
          {project.title.charAt(0)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{project.title}</h3>
        <p className="mt-2 text-slate-600 dark:text-slate-300">{project.description}</p>

        {project.highlights.length > 0 && (
          <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-2">
                <span className={accent.dot}>✦</span>
                {item}
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li key={tech} className={cn("rounded-full px-3 py-1 text-xs font-medium", accent.tag)}>
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-800 dark:bg-slate-100 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:text-slate-900 dark:hover:bg-white"
            >
              {project.liveLabel ?? "Live demo"} <ArrowUpRight />
            </a>
          )}
          {project.source && (
            <a
              href={project.source}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 transition hover:border-sky-300 hover:text-sky-700 dark:hover:text-sky-300"
            >
              <GitHubIcon className="h-4 w-4" /> Source code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
