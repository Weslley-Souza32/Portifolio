"use client";

import { SurfaceCard } from "@/components/ui/surface-card";
import { useLocale } from "@/components/providers/locale-provider";

export function JourneySection() {
  const { copy } = useLocale();

  return (
    <section id="trajetoria" className="border-t border-white/10 py-14 md:py-20">
      <div className="max-w-3xl opacity-0 animate-fade-up [animation-delay:120ms] [animation-fill-mode:forwards]">
        <span className="eyebrow">{copy.journey.eyebrow}</span>
        <h2 className="section-title mt-6">{copy.journey.title}</h2>
        <p className="section-copy mt-6">{copy.journey.description}</p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <SurfaceCard className="journey-summary bg-white/[0.03] p-6 opacity-0 animate-fade-up [animation-delay:180ms] [animation-fill-mode:forwards]">
          <p className="text-xs uppercase tracking-[0.22em] text-white/38">
            {copy.journey.summaryEyebrow}
          </p>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">
            {copy.journey.summaryTitle}
          </h3>
          <p className="mt-4 text-sm leading-7 text-white/66">
            {copy.journey.summaryDescription}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {copy.journey.pillars.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-sm text-white/74"
              >
                {item}
              </span>
            ))}
          </div>
        </SurfaceCard>

        <div className="journey-timeline relative space-y-4 opacity-0 animate-fade-up [animation-delay:240ms] [animation-fill-mode:forwards]">
          {copy.journey.items.map((item, index) => (
            <article key={item.title} className="journey-node relative pl-10 md:pl-14">
              <span className="absolute left-0 top-6 inline-flex h-4 w-4 rounded-full border border-emerald-400/25 bg-emerald-300 shadow-[0_0_24px_rgba(52,211,153,0.45)] md:left-[5px]" />

              <SurfaceCard className="journey-card bg-white/[0.03] p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-white/38">
                      {item.phase}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">
                      {item.title}
                    </h3>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium text-white/64">
                    {item.emphasis}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-7 text-white/66">{item.description}</p>

                <div className="mt-5 grid gap-2">
                  {item.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/15 px-4 py-3 text-sm text-white/70"
                    >
                      <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-emerald-300" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                <span className="mt-5 inline-flex text-xs uppercase tracking-[0.22em] text-white/30">
                  {copy.journey.stageLabel} 0{index + 1}
                </span>
              </SurfaceCard>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
