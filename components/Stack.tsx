"use client";

import { useState } from "react";
import { stack, stackCategories, ui, type StackCat } from "@/lib/content";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Stack() {
  const { t } = useLang();
  const s = ui.stack;
  const [active, setActive] = useState<StackCat | null>(null);

  return (
    <section id="stack" className="border-t border-line">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeader n="04" label={t(s.label)} title={t(s.title)} />

        <div className="grid gap-10 lg:grid-cols-[300px_1fr]">
          <Reveal>
            <ul className="border-t border-line">
              <li>
                <button
                  onClick={() => setActive(null)}
                  aria-pressed={active === null}
                  className={`flex w-full items-center justify-between border-b border-line px-1 py-4 font-mono text-sm uppercase transition-colors ${active === null ? "text-ink" : "text-muted hover:text-ink"}`}
                >
                  <span>
                    <span className="text-accent-ink">00</span> {t(s.all)}
                  </span>
                  <span>{String(stack.length).padStart(2, "0")}</span>
                </button>
              </li>
              {stackCategories.map((c, i) => {
                const count = stack.filter((x) => x.cat === c.id).length;
                const on = active === c.id;
                return (
                  <li key={c.id}>
                    <button
                      onClick={() => setActive(on ? null : c.id)}
                      aria-pressed={on}
                      className={`flex w-full items-center justify-between border-b border-line px-1 py-4 font-mono text-sm uppercase transition-colors ${on ? "bg-accent px-3 text-on-accent" : "text-muted hover:text-ink"}`}
                    >
                      <span>
                        <span className={on ? "" : "text-accent-ink"}>0{i + 1}</span> {t(c.label)}
                      </span>
                      <span>{String(count).padStart(2, "0")}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 font-mono text-xs text-muted">→ {t(s.hint)}</p>
          </Reveal>

          <Reveal delay={100}>
            <ul className="grid grid-cols-2 border-t border-l border-line sm:grid-cols-3 xl:grid-cols-4">
              {stack.map((x) => {
                const dim = active !== null && active !== x.cat;
                return (
                  <li
                    key={x.name}
                    className={`relative border-r border-b border-line px-4 py-6 transition-all duration-300 ${dim ? "opacity-20" : "hover:bg-bg-2"}`}
                  >
                    <span className="block text-lg font-semibold leading-tight sm:text-xl">{x.name}</span>
                    <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-accent-ink">{x.tag}</span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
