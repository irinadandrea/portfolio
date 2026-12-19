"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ui } from "@/lib/content";
import { whatsappUrl } from "@/lib/links";
import { useLang } from "./LanguageProvider";
import { SparkIcon, WhatsAppIcon } from "./Icons";

type Msg = { role: "user" | "assistant"; text: string };

export function ChatAssistant() {
  const { lang, t } = useLang();
  const a = ui.assistant;
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || loading) return;
    const next: Msg[] = [...messages, { role: "user", text: q }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next, lang }),
      });
      const data = await res.json();
      setMessages([...next, { role: "assistant", text: res.ok && data.reply ? data.reply : t(a.error) }]);
    } catch {
      setMessages([...next, { role: "assistant", text: t(a.error) }]);
    } finally {
      setLoading(false);
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open && (
        <div
          role="dialog"
          aria-label={t(a.title)}
          className="flex h-[min(560px,calc(100dvh-7rem))] w-[calc(100vw-2rem)] flex-col overflow-hidden border border-line bg-bg-2 shadow-2xl shadow-black/40 sm:w-96"
        >
          <header className="flex items-center gap-3 bg-accent text-on-accent px-4 py-3">
            <span className="grid h-9 w-9 place-items-center bg-on-accent text-accent">
              <SparkIcon className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <p className="font-semibold leading-tight">{t(a.title)}</p>
              <p className="font-mono text-[11px] uppercase opacity-70">{t(a.subtitle)}</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label={t(a.close)} className="p-1 opacity-70 hover:opacity-100">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </header>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4 text-sm" aria-live="polite">
            <Bubble role="assistant" text={t(a.welcome)} />
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {a.suggestions[lang].map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="border border-line bg-bg px-3 py-1.5 font-mono text-[11px] text-muted hover:border-ink hover:text-ink"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            {messages.map((m, i) => (
              <Bubble key={i} role={m.role} text={m.text} />
            ))}
            {loading && (
              <div className="flex w-fit gap-1 border border-line bg-bg px-4 py-3">
                {[0, 150, 300].map((d) => (
                  <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${d}ms` }} />
                ))}
              </div>
            )}
          </div>

          <form onSubmit={onSubmit} className="flex gap-2 border-t border-line p-3">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t(a.placeholder)}
              maxLength={500}
              aria-label={t(a.placeholder)}
              className="flex-1 border border-line bg-bg px-3 py-2 text-base outline-none focus:border-ink sm:text-sm"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-accent px-4 font-mono text-xs font-bold uppercase text-on-accent transition hover:brightness-95 disabled:opacity-40"
            >
              {t(a.send)}
            </button>
          </form>
        </div>
      )}

      <div className="flex items-center gap-3">
        <a
          href={whatsappUrl(lang)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="grid h-12 w-12 place-items-center bg-[#25D366] text-[#06210f] shadow-lg shadow-black/40 transition hover:-translate-y-0.5"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
        <button
          onClick={() => setOpen(!open)}
          aria-label={t(a.open)}
          aria-expanded={open}
          className="grid h-14 w-14 place-items-center bg-accent text-on-accent shadow-lg shadow-black/40 transition hover:-translate-y-0.5"
        >
          <SparkIcon />
        </button>
      </div>
    </div>
  );
}

function Bubble({ role, text }: Msg) {
  const mine = role === "user";
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <p
        className={`max-w-[85%] whitespace-pre-line px-4 py-2.5 leading-relaxed ${
          mine ? "bg-ink text-bg" : "border border-line bg-bg text-ink"
        }`}
      >
        {text}
      </p>
    </div>
  );
}
