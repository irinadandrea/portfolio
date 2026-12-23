"use client";

import Image from "next/image";
import { projects, ui } from "@/lib/content";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { ExternalIcon, GitHubIcon } from "./Icons";

export function Projects() {
  const { lang, t } = useLang();
  const p = ui.projects;
  const total = String(projects.length).padStart(2, "0");

  return (
    <section id="projects" className="border-t border-line bg-bg-2/40">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeader n="03" label={t(p.label)} title={t(p.title)} />
        <Reveal className="-mt-6 mb-14 max-w-2xl text-lg text-muted">{t(p.intro)}</Reveal>

        <ul className="border-t border-line">
          {projects.map((pr, i) => (
            <Reveal key={pr.slug}>
              <li className="group relative grid gap-6 border-b border-line py-10 transition-colors hover:bg-bg-2 md:grid-cols-[90px_minmax(0,1.1fr)_minmax(0,1fr)] md:gap-10 md:px-4">
                <span className="pointer-events-none absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100" />

                <p className="font-mono text-sm text-muted">
                  <span className="text-accent-ink">{String(i + 1).padStart(2, "0")}</span> / {total}
                </p>

                <div>
                  <p className="label">
                    {t(pr.category)} — {pr.year}
                  </p>
                  <h3 className="display mt-3 text-[clamp(1.6rem,6.5vw,3rem)] md:text-[clamp(1.5rem,3vw,3rem)]">{pr.title}</h3>
                  <p className="mt-4 max-w-lg leading-relaxed text-muted">{t(pr.description)}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    <span className="border border-ink px-2 py-0.5 font-mono text-[11px] uppercase">
                      {pr.team ? t(p.team) : t(p.solo)}
                    </span>
                    {pr.stack.map((s) => (
                      <span key={s} className="border border-line px-2 py-0.5 font-mono text-[11px] uppercase text-muted">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-6">
                  {pr.image && (
                    <Image
                      src={pr.image}
                      alt={`${t(p.shot)} ${pr.title}`}
                      width={1280}
                      height={800}
                      sizes="(min-width: 1400px) 560px, (min-width: 768px) 42vw, 100vw"
                      className="h-auto w-full border border-line"
                    />
                  )}
                  <ul className="space-y-2">
                    {pr.highlights[lang].map((h) => (
                      <li key={h} className="flex gap-3 text-sm">
                        <span className="text-accent-ink">+</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-3">
                    {pr.repo && (
                      <a
                        href={pr.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t(p.code)} — ${pr.title}`}
                        className="inline-flex items-center gap-2 border border-line px-4 py-2 font-mono text-xs uppercase transition hover:border-ink"
                      >
                        <GitHubIcon className="h-4 w-4" /> {t(p.code)}
                      </a>
                    )}
                    {pr.demo && (
                      <a
                        href={pr.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t(pr.demoLabel ?? p.demo)} — ${pr.title}`}
                        className="inline-flex items-center gap-2 bg-accent px-4 py-2 font-mono text-xs font-bold uppercase text-on-accent transition hover:brightness-95"
                      >
                        <ExternalIcon /> {t(pr.demoLabel ?? p.demo)}
                      </a>
                    )}
                  </div>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
