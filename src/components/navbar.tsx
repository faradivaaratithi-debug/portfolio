import { MobileMenu } from "@/components/mobile-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/data/portfolio";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#publication", label: "Publication" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-sky-100/70 dark:border-slate-800 bg-white/75 dark:bg-slate-950/75 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="text-xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100">
          {profile.shortName}
          <span className="text-gradient">.</span>
        </a>

        <ul className="hidden items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition hover:text-sky-600 dark:hover:text-sky-300">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden rounded-full bg-gradient-to-r from-sky-500 to-lavender-500 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-sky-200 dark:shadow-sky-950/50 transition hover:opacity-90 md:inline-block"
          >
            Hire me
          </a>
          <MobileMenu links={links} />
        </div>
      </nav>
    </header>
  );
}
