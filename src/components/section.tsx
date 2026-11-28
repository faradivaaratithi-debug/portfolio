import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("px-5 py-20 sm:py-24", className)}>
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-lavender-600 dark:text-lavender-300">
          {eyebrow}
        </p>
        <h2 className="mb-12 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-slate-800 dark:text-slate-100 sm:text-4xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
