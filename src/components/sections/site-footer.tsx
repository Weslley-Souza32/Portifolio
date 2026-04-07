"use client";

import Link from "next/link";
import { useLocale } from "@/components/providers/locale-provider";

const footerLinks = [
  { label: "GitHub", href: "https://github.com/Weslley-Souza32" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/weslleyms/" },
  { label: "E-mail", href: "mailto:weslley3032@gmail.com" },
];

export function SiteFooter() {
  const { copy } = useLocale();

  return (
    <footer className="border-t border-white/10 py-8 md:py-10">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/72">
            Weslley Junio
          </p>
          <p className="mt-2 text-sm text-white/48">{copy.footer.description}</p>
        </div>

        <div className="flex flex-wrap gap-4">
          {footerLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              aria-label={`Open ${item.label}`}
              className="text-sm text-white/62 transition-all duration-300 hover:-translate-y-0.5 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
