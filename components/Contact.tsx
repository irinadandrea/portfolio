"use client";

import { useState } from "react";
import { site, ui } from "@/lib/content";
import { gmailUrl, whatsappUrl } from "@/lib/links";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./Reveal";
import { Clock } from "./Clock";
import { GitHubIcon, LinkedInIcon, MailIcon, WhatsAppIcon } from "./Icons";

export function Contact() {
  const { lang, t } = useLang();
  const c = ui.contact;
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const channels = [
    { href: gmailUrl(lang), label: t(c.gmail), sub: site.email, icon: <MailIcon className="h-6 w-6" />, primary: true },
    { href: whatsappUrl(lang), label: t(c.whatsapp), sub: "+54 9 11 2278-9089", icon: <WhatsAppIcon className="h-6 w-6" /> },
    { href: site.linkedin, label: "LinkedIn", sub: "in/irina-dandrea", icon: <LinkedInIcon className="h-6 w-6" /> },
    { href: site.github, label: "GitHub", sub: "@irinadandrea", icon: <GitHubIcon className="h-6 w-6" /> },
  ];

  return (
    <section id="contact" className="border-t border-line">
      <div className="mx-auto max-w-[1400px] px-5 pt-24 sm:px-8 sm:pt-32">
        <Reveal>
          <p className="label flex items-center gap-3">
            <span className="text-accent-ink">( 06 )</span>
            <span className="h-px w-8 bg-line" />
            <span>{t(c.label)}</span>
          </p>
          <h2 className="display mt-5 text-[min(10vw,10rem)]">
            {t(c.title)}
            <span className="text-accent-ink">_</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-muted">{t(c.text)}</p>
        </Reveal>

        <Reveal delay={100} className="mt-14 grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((ch) => (
            <a
              key={ch.label}
              href={ch.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex min-h-44 flex-col justify-between border-r border-b border-line p-6 transition-colors ${
                ch.primary ? "bg-accent text-on-accent" : "hover:bg-accent hover:text-on-accent"
              }`}
            >
              <span className="flex items-start justify-between">
                {ch.icon}
                <span className="font-mono text-lg transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
              </span>
              <span>
                <span className="block text-2xl font-bold">{ch.label}</span>
                <span className="mt-1 block font-mono text-xs opacity-70">{ch.sub}</span>
              </span>
            </a>
          ))}
        </Reveal>

        <Reveal delay={150} className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="label">Email</p>
            <p className="mt-2 flex flex-wrap items-center gap-3 font-mono text-sm">
              {site.email}
              <button onClick={copy} className="border border-line px-2.5 py-1 text-xs uppercase transition hover:border-ink">
                {copied ? t(c.copied) : t(c.copy)}
              </button>
            </p>
          </div>
          <div>
            <p className="label">CV</p>
            {site.cvUrl[lang] && (
              <a href={site.cvUrl[lang]} download className="mt-2 inline-block border border-line px-2.5 py-1 font-mono text-xs uppercase transition hover:border-ink">
                {t(ui.nav.cvFull)} (PDF) ↓
              </a>
            )}
          </div>
          <div>
            <p className="label">{t(c.status)}</p>
            <p className="mt-2 flex items-center gap-2 font-mono text-sm">
              <span className="h-2 w-2 rounded-full bg-accent" /> {t(c.statusValue)}
            </p>
          </div>
          <div>
            <p className="label">{t(ui.hero.time)}</p>
            <p className="mt-2 font-mono text-sm tabular-nums">
              <Clock /> (GMT-3)
            </p>
          </div>
        </Reveal>
      </div>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-5 py-6 font-mono text-xs uppercase text-muted sm:flex-row sm:justify-between sm:px-8">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>{t(ui.footer.built)}</span>
          <span>Florencio Varela, Buenos Aires, AR</span>
        </div>
      </footer>
    </section>
  );
}
