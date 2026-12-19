"use client";

import { experience, ui } from "@/lib/content";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Experience() {
  const { lang, t } = useLang();

  return (
    <section id="experience" className="border-t border-line">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeader n="02" label={t(ui.experience.label)} title={t(ui.experience.title)} />
        <ol className="border-t border-line">
          {experience.map((e, i) => (
            <Reveal key={e.company + i}>
              <li className="grid gap-4 border-b border-line py-8 md:grid-cols-[220px_1fr_1fr] md:gap-10">
                <p className="font-mono text-xs uppercase text-muted">{t(e.period)}</p>
                <div>
                  <h3 className="text-2xl font-bold">{t(e.role)}</h3>
                  <p className="mt-1 font-mono text-sm uppercase text-accent-ink">{e.company}</p>
                </div>
                <ul className="space-y-1.5 text-muted">
                  {e.points[lang].map((p) => (
                    <li key={p}>— {p}</li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
