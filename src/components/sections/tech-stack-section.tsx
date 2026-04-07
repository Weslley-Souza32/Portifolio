"use client";

import { SurfaceCard } from "@/components/ui/surface-card";
import { useLocale } from "@/components/providers/locale-provider";

export function TechStackSection() {
  const { copy } = useLocale();

  return (
    <section id="stack" className="border-t border-white/10 py-14 md:py-20">
      <div className="max-w-3xl opacity-0 animate-fade-up [animation-delay:120ms] [animation-fill-mode:forwards]">
        <span className="eyebrow">{copy.tech.eyebrow}</span>
        <h2 className="section-title mt-6">{copy.tech.title}</h2>
        <p className="section-copy mt-6">{copy.tech.description}</p>
      </div>

      <div className="mt-10 grid gap-4 opacity-0 animate-fade-up [animation-delay:220ms] [animation-fill-mode:forwards] md:grid-cols-2 xl:grid-cols-3">
        {copy.tech.groups.map((group) => (
          <SurfaceCard key={group.title} className="tech-group bg-white/[0.03] p-6">
            <p className="text-xs uppercase tracking-[0.22em] text-white/38">
              {group.title}
            </p>
            <p className="mt-3 text-sm leading-7 text-white/62">{group.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-sm font-medium text-white/78"
                >
                  {item}
                </span>
              ))}
            </div>
          </SurfaceCard>
        ))}
      </div>

      <div className="mt-10 grid gap-4 opacity-0 animate-fade-up [animation-delay:320ms] [animation-fill-mode:forwards] sm:grid-cols-2 xl:grid-cols-5">
        {copy.tech.technologies.map((tech) => {
          const isFeatured = "featured" in tech && tech.featured;

          return (
            <SurfaceCard
              key={tech.name}
              className={
                isFeatured
                  ? "tech-tile border-emerald-400/20 bg-emerald-400/[0.08] p-5"
                  : "tech-tile bg-white/[0.03] p-5"
              }
            >
              <p className="text-xs uppercase tracking-[0.2em] text-white/38">
                {tech.category}
              </p>
              <h3 className="mt-3 text-lg font-semibold text-white">{tech.name}</h3>
              <p className="mt-4 text-sm text-white/54">
                {isFeatured ? copy.tech.featuredLabel : copy.tech.secondaryLabel}
              </p>
            </SurfaceCard>
          );
        })}
      </div>
    </section>
  );
}
