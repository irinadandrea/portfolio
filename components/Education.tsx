"use client";

import { education, ui } from "@/lib/content";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Education() {
  const { t } = useLang();

  return (
    <section id="education" className="border-t border-line bg-bg-2/40">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeader n="05" label={t(ui.education.label)} title={t(ui.education.title)} />
        <ol className="border-t border-line">
          {education.map((e, i) => (
            <Reveal key={e.place + i}>
              <li className="grid grid-cols-[44px_1fr_auto] items-baseline gap-4 border-b border-line py-6 transition-colors hover:bg-bg-2 sm:grid-cols-[80px_1fr_auto] sm:px-3">
                <span className="font-mono text-sm text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="text-xl font-bold sm:text-2xl">{t(e.title)}</p>
                  <p className="mt-1 font-mono text-xs uppercase text-muted">{e.place}</p>
                  {e.cert && (
                    <a href={e.cert} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-mono text-xs uppercase text-accent-ink underline underline-offset-4">
                      {t(ui.education.cert)} ↗
                    </a>
                  )}
                </div>
                <span className="font-mono text-sm text-muted">{e.period}</span>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
