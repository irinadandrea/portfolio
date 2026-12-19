"use client";

import { useState } from "react";
import { site, ui } from "@/lib/content";
import { useLang } from "./LanguageProvider";
import { ThemeToggle } from "./ThemeToggle";

const links = ["about", "experience", "projects", "stack", "education", "contact"] as const;

export function Navbar() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const n = ui.nav;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-accent focus:px-3 focus:py-2 focus:text-on-accent">
        {t(n.skip)}
      </a>
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8" aria-label="Principal">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center bg-accent font-mono text-xs font-bold text-on-accent">ID</span>
          <span className="font-mono text-sm font-semibold tracking-tight">
            irina<span className="text-accent-ink">.dev</span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l, i) => (
            <li key={l}>
              <a href={`#${l}`} className="group font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-ink">
                <span className="text-accent-ink">0{i + 1}.</span> {t(n[l])}
                <span className="block h-px origin-left scale-x-0 bg-accent transition-transform group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle label={t(n.theme)} />
          <div className="flex border border-line font-mono text-xs" role="group" aria-label="Idioma / Language">
            {(["es", "en"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`h-9 px-2.5 uppercase transition-colors ${lang === l ? "bg-ink text-bg" : "text-muted hover:text-ink"}`}
              >
                {l}
              </button>
            ))}
          </div>
          {site.cvUrl[lang] && (
            <a href={site.cvUrl[lang]} download className="hidden h-9 items-center bg-accent px-3 font-mono text-xs font-bold text-on-accent sm:flex">
              {t(n.cv)} ↓
            </a>
          )}
          <button
            onClick={() => setOpen(!open)}
            className="grid h-9 w-9 place-items-center border border-line lg:hidden"
            aria-label={t(n.menu)}
            aria-expanded={open}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <ul className="border-t border-line px-5 pb-4 lg:hidden">
          {links.map((l, i) => (
            <li key={l} className="border-b border-line last:border-0">
              <a href={`#${l}`} onClick={() => setOpen(false)} className="flex gap-3 py-3.5 font-mono text-sm uppercase">
                <span className="text-accent-ink">0{i + 1}</span> {t(n[l])}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
