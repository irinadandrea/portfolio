"use client";

import { site, ui } from "@/lib/content";
import { whatsappUrl } from "@/lib/links";
import { useLang } from "./LanguageProvider";
import { Clock } from "./Clock";

export function Hero() {
  const { lang, t } = useLang();
  const h = ui.hero;

  const rows = [
    { k: t(h.role), v: t(h.roleValue) },
    { k: t(h.location), v: t(h.locationValue) },
    { k: t(h.studies), v: t(h.studiesValue) },
  ];

  const items = ui.marquee[lang];

  return (
    <section id="top" className="relative pt-[61px]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 lg:min-h-[calc(100svh-61px-52px)] lg:grid-cols-[minmax(0,1fr)_340px]">
        {/* Columna principal */}
        <div className="dots flex flex-col justify-between gap-12 px-5 py-12 sm:px-8 lg:py-16">
          <p className="label flex items-center gap-3">
            <span className="text-accent-ink">( 00 )</span>
            <span className="h-px w-8 bg-line" />
            <span>{t(h.kicker)}</span>
          </p>

          <h1 className="display text-[min(9.6vw,7.5rem)] lg:text-[min(calc((100vw-440px)/8.9),8rem)]">
            <span className="block">{t(h.line1)}</span>
            <span className="block">{t(h.line2)}</span>
            <span className="mt-2 inline-block -rotate-1 bg-accent px-3 pb-1 text-on-accent sm:px-4">{t(h.highlight)}.</span>
          </h1>

          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-xl text-lg leading-relaxed text-muted">{t(h.tagline)}</p>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a href="#projects" className="bg-ink px-5 py-3 font-mono text-sm font-semibold uppercase text-bg transition hover:bg-accent hover:text-on-accent">
                {t(ui.nav.projects)} →
              </a>
              {site.cvUrl[lang] ? (
                <a href={site.cvUrl[lang]} download className="border border-line px-5 py-3 font-mono text-sm font-semibold uppercase transition hover:border-ink">
                  {t(ui.nav.cvFull)} ↓
                </a>
              ) : (
                <a href="#contact" className="border border-line px-5 py-3 font-mono text-sm font-semibold uppercase transition hover:border-ink">
                  {t(ui.nav.contact)}
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Panel lateral */}
        <aside className="flex flex-col border-t border-line lg:border-t-0 lg:border-l">
          {rows.map((r) => (
            <div key={r.k} className="border-b border-line px-5 py-5 sm:px-6">
              <p className="label">{r.k}</p>
              <p className="mt-1.5 font-mono text-sm font-bold uppercase">{r.v}</p>
            </div>
          ))}
          <div className="border-b border-line px-5 py-5 sm:px-6">
            <p className="label">{t(h.time)} · BA</p>
            <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums">
              <Clock />
            </p>
          </div>
          <a
            href={whatsappUrl(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-1 flex-col justify-end gap-2 bg-accent px-5 py-6 text-on-accent sm:px-6 lg:min-h-48"
          >
            <span className="flex items-center gap-2 font-mono text-sm font-bold uppercase">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-on-accent opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-on-accent" />
              </span>
              {t(h.available)}
            </span>
            <span className="font-mono text-xs uppercase opacity-70 transition group-hover:opacity-100">{t(h.availableCta)} ↗</span>
          </a>
        </aside>
      </div>

      {/* Cinta */}
      <div className="overflow-hidden border-y border-line bg-bg-2 py-3.5" aria-hidden="true">
        <div className="marquee-track flex w-max gap-8 font-mono text-sm uppercase tracking-wider">
          {[...items, ...items, ...items, ...items].map((it, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap">
              {it} <span className="text-accent-ink">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
