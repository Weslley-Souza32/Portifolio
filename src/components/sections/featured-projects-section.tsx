"use client";

import Link from "next/link";
import { featuredProjects } from "@/data/projects";
import { useLocale } from "@/components/providers/locale-provider";
import { ProjectAccent } from "@/types";

const accentStyles: Record<
  ProjectAccent,
  {
    glow: string;
    badge: string;
    dot: string;
  }
> = {
  emerald: {
    glow: "from-emerald-400/20 via-emerald-300/8 to-transparent",
    badge: "border-emerald-400/20 bg-emerald-400/10 text-emerald-200",
    dot: "bg-emerald-300",
  },
  cyan: {
    glow: "from-cyan-400/20 via-cyan-300/8 to-transparent",
    badge: "border-cyan-400/20 bg-cyan-400/10 text-cyan-200",
    dot: "bg-cyan-300",
  },
  amber: {
    glow: "from-amber-400/20 via-amber-300/8 to-transparent",
    badge: "border-amber-400/20 bg-amber-400/10 text-amber-200",
    dot: "bg-amber-300",
  },
};

export function FeaturedProjectsSection() {
  const { copy } = useLocale();

  return (
    <section id="projetos" className="border-t border-white/10 py-14 md:py-20">
      <div className="max-w-3xl opacity-0 animate-fade-up [animation-delay:120ms] [animation-fill-mode:forwards]">
        <span className="eyebrow">{copy.projects.eyebrow}</span>
        <h2 className="section-title mt-6">{copy.projects.title}</h2>
        <p className="section-copy mt-6">{copy.projects.description}</p>
      </div>

      <div className="mt-10 grid gap-5 opacity-0 animate-fade-up [animation-delay:220ms] [animation-fill-mode:forwards] lg:grid-cols-3">
        {featuredProjects.map((project) => {
          const accent = accentStyles[project.accent];

          return (
            <article
              key={project.name}
              className="project-card group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05] hover:shadow-soft md:p-6"
            >
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-40 bg-gradient-to-b ${accent.glow} opacity-80 transition-opacity duration-300 group-hover:opacity-100`}
              />

              <div className="relative">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${accent.badge}`}
                  >
                    {project.status}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-white/36">
                    {copy.projects.featured}
                  </span>
                </div>

                <div className="project-visual relative mt-5 overflow-hidden rounded-[24px] border border-white/10 bg-slate-950/85 p-5">
                  <div className="absolute inset-0 bg-hero-grid bg-[size:26px_26px] opacity-[0.08]" />
                  <div
                    className={`absolute -right-10 -top-10 h-32 w-32 rounded-full ${accent.dot} opacity-20 blur-3xl`}
                  />
                  <div className="relative">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/38">
                      {project.image.eyebrow}
                    </p>
                    <h3 className="mt-3 max-w-[14rem] text-2xl font-semibold tracking-tight text-white">
                      {project.image.title}
                    </h3>
                    <p className="mt-3 max-w-xs text-sm leading-7 text-white/58">
                      {project.image.caption}
                    </p>
                    <div className="mt-8 flex items-center gap-2">
                      <span className={`inline-flex h-2.5 w-2.5 rounded-full ${accent.dot}`} />
                      <span className="text-sm text-white/48">
                        {copy.projects.productIdentity}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-2xl font-semibold tracking-tight text-white">
                    {project.name}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-white/66">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-xs font-medium text-white/76"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    {copy.projects.repository}
                  </Link>
                  {project.demoUrl ? (
                    <Link
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-200"
                    >
                      {copy.projects.demo}
                    </Link>
                  ) : null}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
