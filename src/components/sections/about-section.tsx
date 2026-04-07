"use client";

import { SurfaceCard } from "@/components/ui/surface-card";
import { useLocale } from "@/components/providers/locale-provider";

export function AboutSection() {
  const { copy } = useLocale();

  return (
    <section
      id="sobre"
      className="grid gap-6 border-t border-white/10 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr]"
    >
      <div className="opacity-0 animate-fade-up [animation-delay:120ms] [animation-fill-mode:forwards]">
        <span className="eyebrow">{copy.about.eyebrow}</span>
        <h2 className="section-title mt-6 max-w-3xl">{copy.about.title}</h2>
        {copy.about.paragraphs.map((paragraph, index) => (
          <p key={index} className={`section-copy ${index === 0 ? "mt-6" : "mt-4"}`}>
            {paragraph}
          </p>
        ))}

        <div className="mt-8 flex flex-wrap gap-2">
          {copy.about.highlights.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white/72"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-4 opacity-0 animate-fade-up [animation-delay:220ms] [animation-fill-mode:forwards]">
        {copy.about.principles.map((item, index) => (
          <SurfaceCard key={item.title} className="about-card bg-white/[0.03] p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-white/38">
                  Pilar 0{index + 1}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
              </div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-sm font-semibold text-emerald-200">
                0{index + 1}
              </span>
            </div>
            <p className="mt-4 text-sm leading-7 text-white/68">{item.description}</p>
          </SurfaceCard>
        ))}
      </div>
    </section>
  );
}
