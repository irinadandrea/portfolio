// Lógica del asistente de IA: arma el contexto a partir de content.ts
// y tiene respuestas locales de respaldo para cuando no hay API key o la API falla.

import { education, experience, projects, site, stack, stackCategories, ui, type Lang } from "./content";

export function buildProfileContext(): string {
  const lines: string[] = [];
  lines.push(`Nombre: ${site.name}`);
  lines.push(`Rol: ${ui.hero.kicker.es}. Ubicación: Florencio Varela, Buenos Aires, Argentina.`);
  lines.push(`Disponibilidad: disponible para trabajar, remoto o híbrido.`);
  lines.push(`Sobre ella: ${ui.about.p1.es} ${ui.about.p2.es} ${ui.about.legal.es}`);
  lines.push(`Actualmente: ${ui.about.now.es.join("; ")}.`);
  lines.push(`Idiomas: español nativo, inglés intermedio (oral y escrito).`);
  lines.push(`CV descargable: ${site.url}${site.cvUrl.es} (español) y ${site.url}${site.cvUrl.en} (inglés). También hay un botón "Descargar CV" en el portfolio.`);
  lines.push(`Además desarrolla sitios WordPress (incluida una red Multisite con PHP).`);
  lines.push(`Contacto: email ${site.email}, WhatsApp +${site.whatsapp}, LinkedIn ${site.linkedin}, GitHub ${site.github}`);

  lines.push("\nTecnologías:");
  for (const c of stackCategories)
    lines.push(`- ${c.label.es}: ${stack.filter((s) => s.cat === c.id).map((s) => s.name).join(", ")}`);

  lines.push("\nProyectos:");
  for (const p of projects) {
    lines.push(
      `- ${p.title} (${p.category.es}, ${p.team ? "en equipo" : "individual"}, ${p.year}): ${p.description.es} ${p.highlights.es.join("; ")}. Stack: ${p.stack.join(", ")}.` +
        (p.demo ? ` Demo: ${new URL(p.demo, site.url).href}.` : "") +
        (p.repo ? ` Código: ${p.repo}.` : ""),
    );
  }

  lines.push("\nExperiencia:");
  for (const e of experience) lines.push(`- ${e.role.es} en ${e.company} (${e.period.es}): ${e.points.es.join("; ")}`);

  lines.push("\nFormación:");
  for (const e of education) lines.push(`- ${e.title.es}, ${e.place} (${e.period})`);

  return lines.join("\n");
}

export function systemPrompt(lang: Lang): string {
  return `Sos el asistente virtual del portfolio de Irina D'Andrea. Respondés preguntas de reclutadores y visitantes sobre su perfil profesional.

Reglas:
- Respondé SOLO con la información del perfil de abajo. Si algo no está, decí que no tenés ese dato y sugerí contactarla por email o WhatsApp.
- No inventes experiencia, fechas, sueldos ni datos personales.
- Si preguntan algo que no tiene que ver con Irina o su perfil profesional, redirigí amablemente la conversación.
- Respuestas breves (máximo 4 o 5 oraciones), cálidas y profesionales. Hablá de Irina en tercera persona.
- Respondé en ${lang === "es" ? "español rioplatense" : "English"}, salvo que el usuario escriba en otro idioma.
- Sin markdown pesado: texto plano, como mucho guiones para listas.

Perfil:
${buildProfileContext()}`;
}

// ---------- Respaldo local (sin IA) ----------

const has = (q: string, words: string[]) => words.some((w) => q.includes(w));

export function localAnswer(question: string, lang: Lang): string {
  const q = question
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const es = lang === "es";

  if (has(q, ["contact", "email", "mail", "whatsapp", "telefono", "phone", "linkedin", "escrib", "reach"])) {
    return es
      ? `Podés contactar a Irina por email a ${site.email}, por WhatsApp al +${site.whatsapp} o por LinkedIn: ${site.linkedin}`
      : `You can reach Irina by email at ${site.email}, on WhatsApp at +${site.whatsapp} or on LinkedIn: ${site.linkedin}`;
  }
  if (has(q, ["tecnolog", "stack", "skill", "lenguaje", "sabe", "framework", "tech", "react", "next", "nest", "python", "php", "wordpress"])) {
    return stackCategories
      .map((c) => `${c.label[lang]}: ${stack.filter((s) => s.cat === c.id).map((s) => s.name).join(", ")}`)
      .join("\n");
  }
  if (has(q, ["proyecto", "project", "portfolio", "app", "api", "hizo", "built"])) {
    return (es ? "Algunos de sus proyectos:\n" : "Some of her projects:\n") +
      projects.map((p) => `- ${p.title}: ${p.description[lang]}`).join("\n");
  }
  if (has(q, ["experiencia", "experience", "trabaj", "work", "empresa", "company", "job"])) {
    return experience.map((e) => `- ${e.role[lang]} · ${e.company} (${e.period[lang]})`).join("\n");
  }
  if (has(q, ["estudi", "formacion", "universidad", "educa", "study", "degree", "curso", "course"])) {
    return education.map((e) => `- ${e.title[lang]} · ${e.place}`).join("\n");
  }
  if (has(q, ["cv", "curriculum", "resume", "pdf"])) {
    return es
      ? `Podés descargar el CV de Irina desde el botón "Descargar CV" del portfolio: ${site.url}${site.cvUrl.es}`
      : `You can download Irina's CV from the "Download CV" button: ${site.url}${site.cvUrl.en}`;
  }
  if (has(q, ["disponib", "availab", "remoto", "remote", "hibrid", "hybrid", "cuando", "start"])) {
    return es
      ? "Sí, Irina está disponible para trabajar, en modalidad remota o híbrida. Vive en Florencio Varela, Buenos Aires, Argentina."
      : "Yes, Irina is open to work, remote or hybrid. She's based in Florencio Varela, Buenos Aires, Argentina.";
  }
  if (has(q, ["ingles", "english", "idioma", "language"])) {
    return es ? "Irina tiene inglés intermedio, oral y escrito." : "Irina has intermediate spoken and written English.";
  }
  if (/\b(hola|hello|hi|hey|buenas)\b/.test(q)) {
    return ui.assistant.welcome[lang];
  }
  return es
    ? `Puedo contarte sobre las tecnologías, proyectos, experiencia y formación de Irina. Para otras consultas, escribile a ${site.email}.`
    : `I can tell you about Irina's tech stack, projects, experience and education. For anything else, email her at ${site.email}.`;
}
