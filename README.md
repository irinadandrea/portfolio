# Portfolio – Irina D'Andrea

**Sitio:** https://irina-dandrea.vercel.app

[![Vista previa del portfolio](app/opengraph-image.jpg)](https://irina-dandrea.vercel.app)

Portfolio personal hecho con **Next.js 16 (App Router) + TypeScript + Tailwind CSS 4**.
Está en español e inglés, tiene tema oscuro y claro, asistente de IA y botones de contacto.

## Demos

| Bella Piel: reserva de turnos | Warranty API: en vivo | Programadores Argentina: en vivo |
|---|---|---|
| [![Demo de turnos](public/projects/bella-piel.jpg)](https://irina-dandrea.vercel.app/demos/bella-piel) | [![Documentación de la API](public/projects/warranty-api.jpg)](https://warranty-api-delta.vercel.app/docs) | [![Programadores Argentina](public/projects/programadores-argentina.jpg)](https://integral-full-tec-eosin.vercel.app) |

Los últimos cambios están en el [historial](CHANGELOG.md).

## Correrlo en local

```bash
npm install
npm run dev
```

Abrí http://localhost:3000

## Editar el contenido

Todo el contenido está en **`lib/content.ts`**: textos, proyectos, experiencia, formación y links.
No hace falta tocar los componentes para cambiar información.

- **Foto:** copiá tu foto a `public/` (por ejemplo `public/irina.jpg`) y poné `photo: "/irina.jpg"` en `site`. Sin foto se muestra un monograma.
- **CV descargable:** los PDF están en `public/cv/`, uno por idioma, y se configuran en `site.cvUrl`.
- **Proyectos:** se agregan o sacan en el array `projects`. El número se calcula solo. La captura va en `public/projects/` (1280x800) y se indica en `image`.
- **Certificados:** agregá `cert: "https://..."` a un ítem de `education` y aparece "Ver certificado".
- **Dominio:** cuando tengas la URL final de Vercel, cambiala en `site.url` (se usa para SEO y el sitemap).

## Asistente de IA

El chat flotante responde preguntas sobre tu perfil usando la información de `lib/content.ts`.

- **Sin configurar nada:** responde con respuestas automáticas básicas (tecnologías, proyectos, experiencia, contacto).
- **Con IA (gratis):** sacá una API key en https://aistudio.google.com/apikey y agregala en Vercel →
  **Settings → Environment Variables** como `GEMINI_API_KEY`. Después hacé **Redeploy**.
- Para probarlo en local, copiá `.env.example` a `.env.local` y pegá la clave ahí.
- Opcional: `GEMINI_MODEL` para cambiar el modelo (por defecto `gemini-flash-lite-latest`).

La clave queda del lado del servidor (`app/api/chat/route.ts`), nunca se expone en el navegador. Además tiene límite de mensajes por minuto, así nadie te gasta la cuota.

## Subirlo a Vercel

1. Creá un repo nuevo en GitHub (por ejemplo `portfolio`) y subí el proyecto:
   ```bash
   git init
   git add .
   git commit -m "feat: portfolio inicial"
   git branch -M main
   git remote add origin https://github.com/irinadandrea/portfolio.git
   git push -u origin main
   ```
2. Entrá a https://vercel.com → **Add New → Project** → importá el repo.
3. Vercel detecta Next.js solo. Tocá **Deploy**.
4. Opcional: en **Settings → Domains** podés cambiar el subdominio (ej: `irina-dandrea.vercel.app`).

Cada `git push` a `main` vuelve a deployar automáticamente.

## Estructura

```
app/          layout (SEO, fuentes y tema), página, sitemap, robots, ícono
components/   una sección por archivo + idioma, tema, reloj y animaciones
app/api/chat  endpoint del asistente de IA (Gemini + respaldo local)
app/demos     demo de turnos de Bella Piel
lib/          content.ts → todo el contenido · assistant.ts → lógica del asistente · turnos.ts → motor de turnos
```
