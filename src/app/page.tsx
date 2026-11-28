import Image from "next/image";
import { ArrowUpRight, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { Navbar } from "@/components/navbar";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import {
  designPrinciples,
  education,
  experience,
  profile,
  projects,
  skillGroups,
} from "@/data/portfolio";

const stats = [
  { value: projects.length, label: "Projects built" },
  {
    value: projects.filter((project) => project.live?.includes("vercel.app")).length,
    label: "Apps live on Vercel",
  },
  { value: new Set(projects.flatMap((project) => project.tech)).size, label: "Technologies used" },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />

        <Section id="about" eyebrow="About me" title={<>Building things that feel <span className="text-gradient">simple to use.</span></>}>
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-5 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <dl className="grid grid-cols-3 gap-4 self-start lg:grid-cols-1">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-3xl bg-gradient-to-br from-sky-50 dark:from-sky-950/60 to-lavender-50 dark:to-lavender-950/60 p-6">
                  <dt className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</dt>
                  <dd className="text-gradient text-4xl font-extrabold">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section id="design" eyebrow="How I design" title={<>Interfaces that feel <span className="text-gradient">clear and calm.</span></>} className="bg-gradient-to-b from-white dark:from-slate-950 via-lavender-50/60 dark:via-lavender-950/40 to-white dark:to-slate-950">
          <ol className="grid gap-6 sm:grid-cols-2">
            {designPrinciples.map((principle, index) => (
              <li key={principle.title} className="rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 shadow-sm">
                <span className="text-gradient text-sm font-extrabold">0{index + 1}</span>
                <h3 className="mt-2 text-lg font-bold text-slate-800 dark:text-slate-100">{principle.title}</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">{principle.text}</p>
                <p className="mt-4 rounded-2xl bg-sky-50 dark:bg-sky-950/60 px-4 py-3 text-sm text-sky-800 dark:text-sky-200">{principle.example}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" eyebrow="Skills" title="Tools I reach for." className="bg-gradient-to-b from-white dark:from-slate-950 via-sky-50/60 dark:via-sky-950/30 to-white dark:to-slate-950">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <div key={group.title} className="rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
                <h3 className="mb-4 font-bold text-slate-800 dark:text-slate-100">{group.title}</h3>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="rounded-full bg-lavender-50 dark:bg-lavender-900/40 px-3 py-1 text-sm text-lavender-700 dark:text-lavender-200">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" eyebrow="Projects" title={<>Things I&apos;ve <span className="text-gradient">designed and built.</span></>}>
          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
          <p className="mt-10 text-center text-slate-600 dark:text-slate-300">
            More on GitHub:{" "}
            <a href={profile.github} target="_blank" rel="noreferrer" className="font-semibold text-sky-600 dark:text-sky-400 hover:underline">
              projects
            </a>{" "}
            ·{" "}
            <a href={profile.githubCoursework} target="_blank" rel="noreferrer" className="font-semibold text-lavender-600 dark:text-lavender-300 hover:underline">
              coursework
            </a>
          </p>
        </Section>

        <Section id="experience" eyebrow="Experience & achievements" title={<>Leading, writing and <span className="text-gradient">showing up.</span></>} className="bg-gradient-to-b from-white dark:from-slate-950 via-sky-50/60 dark:via-sky-950/30 to-white dark:to-slate-950">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {experience.map((item) => (
              <li key={item.role} className="rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
                <span className="rounded-full bg-lavender-50 dark:bg-lavender-900/40 px-3 py-1 text-xs font-semibold text-lavender-700 dark:text-lavender-200">
                  {item.type}
                </span>
                <h3 className="mt-4 font-bold text-slate-800 dark:text-slate-100">{item.role}</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.org}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="education" eyebrow="Education" title="Academic background." className="bg-gradient-to-b from-white dark:from-slate-950 via-lavender-50/60 dark:via-lavender-950/40 to-white dark:to-slate-950">
          <ol className="relative max-w-3xl space-y-6 border-l-2 border-sky-100 dark:border-slate-800 pl-8">
            {education.map((item) => (
              <li key={item.degree} className="relative rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 shadow-sm">
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.6rem] top-8 h-4 w-4 rounded-full border-4 border-white dark:border-slate-950 bg-gradient-to-br from-sky-400 to-lavender-500 shadow"
                />
                <p className="text-sm font-semibold text-lavender-600 dark:text-lavender-300">{item.years}</p>
                <h3 className="mt-1 text-lg font-bold text-slate-800 dark:text-slate-100">{item.degree}</h3>
                <p className="text-slate-500 dark:text-slate-400">{item.detail}</p>
                <p className="mt-1 font-medium text-sky-700 dark:text-sky-300">{item.school}</p>
                {item.coursework.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {item.coursework.map((course) => (
                      <li key={course} className="rounded-full bg-sky-50 dark:bg-sky-950/60 px-3 py-1 text-sm text-sky-700 dark:text-sky-300">
                        {course}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </Section>

        <Contact />
      </main>

      <footer className="border-t border-slate-100 dark:border-slate-800 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
        © {new Date().getFullYear()} {profile.name} · Built with Next.js &amp; Tailwind CSS
      </footer>
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-24 pt-16 sm:pt-24">
      {/* Soft background blobs */}
      <div aria-hidden="true" className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-sky-200/60 dark:bg-sky-500/15 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-lavender-200/70 dark:bg-lavender-500/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-200 dark:border-sky-800 bg-white/70 dark:bg-slate-900/70 px-4 py-1.5 text-sm font-medium text-sky-700 dark:text-sky-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {profile.availability}
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-800 dark:text-slate-100 sm:text-6xl">
            Hi, I&apos;m <span className="text-gradient">{profile.name}</span>
          </h1>
          <p className="mt-3 text-xl font-semibold text-slate-500 dark:text-slate-400">{profile.role}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">{profile.tagline}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-lavender-500 px-6 py-3 font-semibold text-white shadow-lg shadow-sky-200 dark:shadow-sky-950/50 transition hover:opacity-90"
            >
              View my work <ArrowUpRight />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-6 py-3 font-semibold text-slate-700 dark:text-slate-200 transition hover:border-lavender-300 hover:text-lavender-700 dark:hover:text-lavender-300"
            >
              Get in touch
            </a>
            {profile.cv && (
              <a
                href={profile.cv}
                download
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-6 py-3 font-semibold text-slate-700 dark:text-slate-200 transition hover:border-sky-300 hover:text-sky-700 dark:hover:text-sky-300"
              >
                <DownloadIcon /> Download CV
              </a>
            )}
          </div>
        </div>

        <aside className="rounded-[2rem] border border-white/80 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 p-8 shadow-xl shadow-lavender-100 dark:shadow-black/40 backdrop-blur">
          <div className="flex items-center gap-4">
            <span className="shrink-0 rounded-3xl bg-gradient-to-br from-sky-400 to-lavender-500 p-1">
              {/* Zoomed in so the face fills the frame */}
              <span className="block h-28 w-28 overflow-hidden rounded-[1.25rem]">
                <Image
                  src={profile.photo}
                  alt={`Photo of ${profile.name}`}
                  width={320}
                  height={400}
                  priority
                  className="h-full w-full origin-[50%_30%] scale-[1.9] object-cover object-top"
                />
              </span>
            </span>
            <div>
              <p className="font-bold text-slate-800 dark:text-slate-100">{profile.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{profile.role}</p>
            </div>
          </div>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-lavender-600 dark:text-lavender-300">
            A quick introduction
          </p>
          <dl className="mt-2 divide-y divide-slate-100 dark:divide-slate-800">
            {profile.facts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-[6rem_1fr] gap-4 py-3 text-sm">
                <dt className="text-slate-500 dark:text-slate-400">{fact.label}</dt>
                <dd className="font-medium text-slate-800 dark:text-slate-100">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex items-center justify-between rounded-2xl bg-gradient-to-r from-sky-50 dark:from-sky-950/60 to-lavender-50 dark:to-lavender-950/60 px-4 py-3 text-xs font-medium text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {profile.availability}
            </span>
            <a href="#contact" className="text-sky-700 dark:text-sky-300 hover:underline">
              Say hello →
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Contact() {
  const links = [
    { href: `mailto:${profile.email}`, label: profile.email, icon: <MailIcon />, show: Boolean(profile.email) },
    { href: profile.github, label: "GitHub", icon: <GitHubIcon />, show: Boolean(profile.github) },
    { href: profile.linkedin, label: "LinkedIn", icon: <LinkedInIcon />, show: Boolean(profile.linkedin) },
    { href: profile.cv, label: "Download CV", icon: <DownloadIcon className="h-5 w-5" />, show: Boolean(profile.cv) },
  ].filter((link) => link.show);

  return (
    <section id="contact" className="px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-4xl rounded-[2.5rem] bg-gradient-to-br from-sky-500 via-sky-400 to-lavender-500 p-10 text-center shadow-2xl shadow-sky-200 dark:shadow-sky-950/50 sm:p-16">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">Contact</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Let&apos;s build something together.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">
          {profile.contactNote}
        </p>
        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-slate-900 px-5 py-3 font-semibold text-slate-700 dark:text-slate-200 shadow-md transition hover:-translate-y-0.5 hover:text-lavender-700 dark:hover:text-lavender-300"
              >
                {link.icon}
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
