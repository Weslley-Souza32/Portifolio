"use client";

import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { SurfaceCard } from "@/components/ui/surface-card";
import { useLocale } from "@/components/providers/locale-provider";

const contactLinks = [
  {
    key: "GitHub",
    value: "github.com/Weslley-Souza32",
    href: "https://github.com/Weslley-Souza32",
  },
  {
    key: "LinkedIn",
    value: "linkedin.com/in/weslleyms",
    href: "https://www.linkedin.com/in/weslleyms/",
  },
  {
    key: "E-mail",
    value: "weslley3032@gmail.com",
    href: "mailto:weslley3032@gmail.com",
  },
];

export function ContactSection() {
  const { copy } = useLocale();

  return (
    <section id="contato" className="section-block">
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="opacity-0 animate-fade-up [animation-delay:120ms] [animation-fill-mode:forwards]">
          <span className="eyebrow">{copy.contact.eyebrow}</span>
          <h2 className="section-title mt-6 max-w-3xl">{copy.contact.title}</h2>
          <p className="section-copy mt-6">{copy.contact.description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="mailto:weslley3032@gmail.com">{copy.contact.primary}</ButtonLink>
            <ButtonLink
              href="https://www.linkedin.com/in/weslleyms/"
              variant="secondary"
            >
              {copy.contact.secondary}
            </ButtonLink>
          </div>
        </div>

        <SurfaceCard className="contact-card interactive-card bg-white/[0.03] p-6 opacity-0 animate-fade-up [animation-delay:220ms] [animation-fill-mode:forwards]">
          <p className="text-xs uppercase tracking-[0.22em] text-white/38">
            {copy.contact.cardEyebrow}
          </p>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">
            {copy.contact.cardTitle}
          </h3>
          <div className="mt-6 grid gap-3">
            {contactLinks.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={`${item.key}: ${item.value}`}
                className="rounded-2xl border border-white/10 bg-black/15 px-4 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.05]"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-white/35">{item.key}</p>
                <p className="mt-2 text-sm font-medium text-white/82">{item.value}</p>
              </Link>
            ))}
          </div>
        </SurfaceCard>
      </div>
    </section>
  );
}
