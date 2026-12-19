import { NextResponse } from "next/server";
import { localAnswer, systemPrompt } from "@/lib/assistant";
import type { Lang } from "@/lib/content";

type Msg = { role: "user" | "assistant"; text: string };

const MAX_MESSAGES = 12;
const MAX_CHARS = 500;

// Rate limit simple en memoria: 15 mensajes por minuto por IP
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 15;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  let body: { messages?: Msg[]; lang?: Lang };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const lang: Lang = body.lang === "en" ? "en" : "es";
  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => (m?.role === "user" || m?.role === "assistant") && typeof m.text === "string" && m.text.trim())
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, text: m.text.slice(0, MAX_CHARS) }));

  const last = messages.at(-1);
  if (!last || last.role !== "user") {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ reply: localAnswer(last.text, lang), source: "local" });
  }

  const model = process.env.GEMINI_MODEL || "gemini-flash-lite-latest";

  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt(lang) }] },
        contents: messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.text }] })),
        generationConfig: { maxOutputTokens: 2048, temperature: 0.4 },
      }),
      signal: AbortSignal.timeout(15_000),
    });

    if (!res.ok) throw new Error(`Gemini ${res.status}: ${await res.text()}`);

    const data = await res.json();
    const candidate = data?.candidates?.[0];
    // Se ignoran las partes de "razonamiento" (thought) y se usa solo el texto final
    const reply: string | undefined = candidate?.content?.parts
      ?.filter((p: { text?: string; thought?: boolean }) => !p.thought)
      .map((p: { text?: string }) => p.text ?? "")
      .join("")
      .trim();

    if (!reply) {
      throw new Error(`Respuesta vacía de Gemini (finishReason: ${candidate?.finishReason ?? data?.promptFeedback?.blockReason ?? "desconocido"})`);
    }
    return NextResponse.json({ reply, source: "ai" });
  } catch (err) {
    console.error("[chat]", err);
    return NextResponse.json({ reply: localAnswer(last.text, lang), source: "local" });
  }
}
