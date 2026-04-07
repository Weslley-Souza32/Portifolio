"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { SurfaceCard } from "@/components/ui/surface-card";
import { useLocale } from "@/components/providers/locale-provider";

export function Hero() {
  const { copy } = useLocale();

  return (
    <section
      id="inicio"
      className="grid gap-14 py-12 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center"
    >
      <div className="opacity-0 animate-fade-up [animation-delay:120ms] [animation-fill-mode:forwards]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="eyebrow">{copy.hero.eyebrow}</span>
          <Badge>{copy.hero.badge}</Badge>
        </div>

        <h1 className="mt-7 max-w-5xl text-balance text-5xl font-semibold tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl lg:leading-[0.92]">
          {copy.hero.title}
        </h1>

        <p className="mt-7 max-w-2xl text-lg leading-8 text-white/72 md:text-[1.08rem]">
          {copy.hero.subtitle}
        </p>

        <p className="mt-5 max-w-2xl text-base leading-8 text-white/56">
          {copy.hero.description}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="#projetos">{copy.hero.primaryCta}</ButtonLink>
          <ButtonLink href="#contato" variant="secondary">
            {copy.hero.secondaryCta}
          </ButtonLink>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {copy.hero.metrics.map((metric) => (
            <SurfaceCard
              key={metric.label}
              className="interactive-card bg-white/[0.03] p-4"
            >
              <p className="text-xs uppercase tracking-[0.18em] text-white/42">
                {metric.label}
              </p>
              <p className="mt-2 text-sm font-semibold text-white/88">
                {metric.value}
              </p>
            </SurfaceCard>
          ))}
        </div>
      </div>

      <div className="opacity-0 animate-fade-up [animation-delay:260ms] [animation-fill-mode:forwards]">
        <div className="hero-stage shell relative overflow-hidden rounded-[30px] border-white/10 p-6 md:p-7">
          <div aria-hidden="true" className="hero-particles absolute inset-0" />
          <div
            aria-hidden="true"
            className="hero-grid-mask absolute inset-0 bg-hero-grid bg-[size:34px_34px]"
          />

          <div className="relative min-h-[520px]">
            <div className="relative mx-auto mt-8 flex h-[420px] w-full max-w-[420px] items-center justify-center">
              <div className="hero-photo-glow absolute inset-0 rounded-full" />
              <div className="orbit-ring orbit-ring-1 absolute h-[360px] w-[360px] rounded-full border border-white/10" />
              <div className="orbit-ring orbit-ring-2 absolute h-[280px] w-[280px] rounded-full border border-white/8" />

              {copy.hero.orbitStacks.map((item, index) => {
                const angle = (360 / copy.hero.orbitStacks.length) * index;

                return (
                  <div
                    key={item}
                    className="orbit-item absolute left-1/2 top-1/2"
                    style={
                      {
                        "--orbit-angle": `${angle}deg`,
                        "--orbit-radius": index % 2 === 0 ? "180px" : "138px",
                        "--orbit-duration": index % 2 === 0 ? "20s" : "16s",
                      } as CSSProperties
                    }
                  >
                    <span className="orbit-label">{item}</span>
                  </div>
                );
              })}

              <div className="hero-photo-frame relative flex h-[220px] w-[220px] items-center justify-center rounded-full border border-emerald-300/35 bg-slate-950/80 shadow-[0_0_80px_rgba(52,211,153,0.18)]">
                <div className="absolute inset-[10px] overflow-hidden rounded-full border border-white/10 bg-slate-900">
                  <Image
                    src="/images/weslley.jpeg"
                    alt="Weslley Junio Moreira de Souza"
                    fill
                    sizes="220px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="absolute -bottom-5 rounded-full border border-white/10 bg-slate-950/88 px-4 py-2 text-center shadow-soft">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/38">
                    Weslley Junio
                  </p>
                  <p className="mt-1 text-sm font-medium text-white/78">
                    .NET / React / TypeScript
                  </p>
                </div>
              </div>
            </div>

            <SurfaceCard className="mx-auto mt-4 max-w-md bg-slate-950/72 p-5">
              <p className="text-xs uppercase tracking-[0.22em] text-white/38">
                {copy.hero.identityTitle}
              </p>
              <p className="mt-3 text-lg font-semibold text-white">
                {copy.hero.identityDescription}
              </p>
              <div className="mt-4 space-y-2">
                {copy.hero.focusAreas.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 text-sm text-white/68"
                  >
                    <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-emerald-300" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </SurfaceCard>
          </div>
        </div>
      </div>
    </section>
  );
}
