"use client";

import Link from "next/link";
import { localeLabels, siteCopy } from "@/lib/site-copy";
import { useLocale } from "@/components/providers/locale-provider";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Weslley-Souza32",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.1c-3.34.73-4.04-1.41-4.04-1.41-.55-1.37-1.34-1.74-1.34-1.74-1.1-.73.08-.72.08-.72 1.21.09 1.85 1.23 1.85 1.23 1.08 1.82 2.84 1.3 3.53.99.11-.77.42-1.3.76-1.59-2.67-.3-5.47-1.31-5.47-5.86 0-1.29.47-2.34 1.23-3.17-.12-.3-.53-1.52.12-3.16 0 0 1.01-.32 3.3 1.21a11.6 11.6 0 0 1 6 0c2.29-1.53 3.29-1.21 3.29-1.21.66 1.64.25 2.86.13 3.16.77.83 1.23 1.88 1.23 3.17 0 4.56-2.8 5.55-5.48 5.85.43.36.81 1.09.81 2.2v3.27c0 .32.22.69.83.58A12 12 0 0 0 12 .5Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/weslleyms/",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M4.98 3.5a2.49 2.49 0 1 0 0 4.98 2.49 2.49 0 0 0 0-4.98ZM3 9h4v12H3zM9 9h3.83v1.71h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.72c0-1.36-.03-3.11-1.95-3.11-1.95 0-2.25 1.48-2.25 3.02V21H9z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:weslley3032@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm17 2.24-7.38 6.15a1 1 0 0 1-1.24 0L4 7.24V17h16V7.24Z" />
      </svg>
    ),
  },
];

const navMap = [
  { key: "home", href: "#inicio" },
  { key: "about", href: "#sobre" },
  { key: "projects", href: "#projetos" },
  { key: "contact", href: "#contato" },
] as const;

export function SiteHeader() {
  const { locale, toggleLocale, copy } = useLocale();
  const nextLocale = locale === "pt" ? "en" : "pt";

  return (
    <header className="fixed left-1/2 top-4 z-50 w-[calc(100%-1.5rem)] max-w-[1180px] -translate-x-1/2 rounded-[22px] border border-white/10 bg-slate-950/78 px-5 py-4 shadow-[0_18px_60px_rgba(0,0,0,0.32)] backdrop-blur-xl md:w-[calc(100%-3rem)] md:px-8">
      <div className="flex items-center justify-between gap-6">
        <Link href="#inicio" className="text-2xl font-semibold tracking-[-0.04em] text-white">
          Weslley
          <span className="text-emerald-300">.dev</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navMap.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="text-sm font-medium text-white/60 transition hover:text-white"
            >
              {copy.nav[item.key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <div className="hidden items-center gap-2 md:flex">
            {socialLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={item.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/72 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
              >
                {item.icon}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleLocale}
            aria-label={copy.header.switchLabel}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3.5 py-2 text-sm font-semibold text-emerald-100 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-300/16"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-300/15 text-xs">
              {localeLabels[nextLocale]}
            </span>
            {localeLabels[nextLocale]}
          </button>
        </div>
      </div>
    </header>
  );
}
