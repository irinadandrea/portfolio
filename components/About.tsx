"use client";

import { site, ui } from "@/lib/content";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function About() {
  const { lang, t } = useLang();
  const a = ui.about;

  return (
    <section id="about" className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeader n="01" label={t(a.label)} title={t(ui.nav.about)} />

      <div className="grid gap-12 lg:grid-cols-[380px_1fr] lg:gap-20">
        <Reveal>
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden border border-line bg-bg-2">
              {site.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={site.photo}
                  alt={site.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="dots grid h-full w-full place-items-center">
                  <span className="display text-[9rem] text-accent-ink">ID</span>
                </div>
              )}
              {!site.photo && (
                <span className="absolute top-3 left-3 bg-bg/80 px-2 py-1 font-mono text-[10px] uppercase text-muted">// foto</span>
              )}
            </div>
            <figcaption className="label mt-3 flex justify-between">
              <span>{t(a.photoLabel)}</span>
              <span>©{new Date().getFullYear()}</span>
            </figcaption>
          </figure>
        </Reveal>

        <div>
          <Reveal>
            <h3 className="text-3xl font-bold leading-tight sm:text-5xl" style={{ fontVariationSettings: '"wdth" 110' }}>
              {t(a.title1)} <span className="text-muted">{t(a.title2)}</span>
            </h3>
          </Reveal>

          <Reveal delay={100} className="mt-10 border-l-2 border-accent pl-5">
            <p className="font-mono text-xs uppercase text-accent-ink">{t(a.nowTitle)}</p>
            <ul className="mt-3 space-y-2">
              {a.now[lang].map((n) => (
                <li key={n} className="flex gap-3">
                  <span className="text-accent-ink">→</span> {n}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={200} className="mt-10 grid gap-6 text-lg leading-relaxed text-muted md:grid-cols-2">
            <p>{t(a.p1)}</p>
            <p>{t(a.p2)}</p>
          </Reveal>

          <Reveal delay={250} className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-2 md:gap-6">
            <div>
              <h4 className="text-xl font-bold">{t(a.legalTitle)}</h4>
              <p className="mt-3 leading-relaxed text-muted">{t(a.legal)}</p>
            </div>
            <div>
              <h4 className="text-xl font-bold">{t(a.languagesTitle)}</h4>
              <dl className="mt-3 space-y-2">
                {a.languages[lang].map(([name, level]) => (
                  <div key={name} className="flex flex-wrap gap-x-3">
                    <dt>{name}</dt>
                    <dd className="text-muted">{level}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
