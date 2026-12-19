"""Genera el CV de Irina D'Andrea (Full Stack + WordPress) en español e inglés, formato Harvard / ATS."""
import html
import sys
from playwright.sync_api import sync_playwright

OUT = sys.argv[1] if len(sys.argv) > 1 else "."

CONTACT = {
    "phone": "(+54) 11 2278-9089",
    "email": "irinaszareyk@gmail.com",
    "linkedin": "https://linkedin.com/in/irina-dandrea",
    "github": "https://github.com/irinadandrea",
    "portfolio": "https://irina-dandrea.vercel.app",
}

DATA = {
    "es": {
        "file": "Irina-DAndrea-CV-ES.pdf",
        "title": "Desarrolladora Full Stack Jr | WordPress",
        "location": "Buenos Aires, Argentina",
        "h": {
            "profile": "Perfil profesional",
            "exp": "Experiencia laboral",
            "projects": "Proyectos destacados",
            "edu": "Formación académica",
            "courses": "Cursos y capacitaciones",
            "skills": "Habilidades técnicas",
            "soft": "Habilidades blandas",
            "lang": "Idiomas",
            "other": "Otra experiencia",
        },
        "profile": (
            "Desarrolladora Full Stack Jr y WordPress, estudiante de 3er año de Ingeniería en Informática (UNAJ). "
            "Experiencia remota en desarrollo de software full stack con React, Next.js, TypeScript, Node.js y NestJS, "
            "y en desarrollo de sitios WordPress, incluida una red Multisite con personalización en PHP. "
            "Paso previo por soporte IT, lo que me da foco en la experiencia del usuario y en resolver problemas. "
            "Acostumbrada a trabajar en equipo con Git, pull requests y Conventional Commits. Disponibilidad inmediata, remoto o híbrido."
        ),
        "exp": [
            {
                "role": "Desarrolladora de Software Full Stack",
                "org": "Asociación Ad Maiora",
                "place": "Remoto · Part time",
                "date": "Jul 2026 – Nov 2026",
                "bullets": [
                    "Desarrollo y mantenimiento de funcionalidades front-end y back-end en un equipo remoto.",
                    "Corrección de errores y creación de componentes reutilizables (en total, más de 15 bugs corregidos y 20 componentes entre Ad Maiora y Findo Tech).",
                    "Flujo de trabajo con Git y GitHub: ramas por funcionalidad, pull requests y revisión de código.",
                ],
            },
            {
                "role": "Desarrolladora de Software Full Stack",
                "org": "Findo Tech (fintech, Córdoba)",
                "place": "Remoto",
                "date": "Dic 2025 – Mar 2026",
                "bullets": [
                    "Desarrollo de funcionalidades para una plataforma fintech, en front-end y back-end.",
                    "Diagnóstico y corrección de bugs, y desarrollo de componentes de interfaz.",
                    "Trabajo coordinado con el equipo mediante control de versiones y tareas asignadas.",
                ],
            },
            {
                "role": "Soporte IT",
                "org": "DRCOM – cliente TPTN (Santiago de Chile)",
                "place": "Remoto",
                "date": "Jul 2025 – Ago 2025",
                "bullets": [
                    "Atención de 50 a más de 100 tickets diarios de soporte técnico.",
                    "Resolución de incidencias, atención al cliente y tareas puntuales de desarrollo.",
                ],
            },
        ],
        "projects": [
            ("Warranty API", "NestJS, TypeScript, Prisma, PostgreSQL",
             "API REST individual para gestionar garantías: autenticación JWT con access y refresh token, contraseñas con bcrypt, CRUD protegido, Helmet, CORS, rate limiting y validación global. Deploy en Railway."),
            ("NorthPeak Digital", "WordPress Multisite, PHP, MySQL",
             "Red WordPress Multisite por subdirectorios (sitio de agencia + subsitio de tecnología) con personalización en PHP, configuración de Apache/.htaccess y diseño responsive, llevada de local a hosting en vivo."),
            ("Programadores Argentina", "Next.js 16, React, TypeScript, Tailwind, Zustand, Zod",
             "Plataforma comunitaria desarrollada en equipo con arquitectura feature-first, formularios con React Hook Form + Zod y estado persistente."),
            ("SmartFlash", "Next.js, TypeScript, Vercel",
             "Migración en equipo de una app React + Vite a Next.js App Router, con SEO (metadatos, Open Graph, sitemap) y optimización de imágenes y fuentes."),
            ("JobHunter AI", "Python, Playwright, SQLite, CustomTkinter",
             "Aplicación de escritorio en desarrollo para gestionar búsquedas laborales IT: ofertas, empresas, reclutadores y estadísticas."),
        ],
        "edu": [
            ("Ingeniería en Informática (3er año, en curso)", "Universidad Nacional Arturo Jauretche (UNAJ)", "2023 – Actualidad"),
            ("Abogacía (4º año, en curso)", "Universidad Nacional de La Plata (UNLP)", "2018 – Actualidad"),
        ],
        "courses": [
            ("Capacitación Full Stack", "Fundación Pescar", "Nov 2026 – En curso"),
            ("Beca Desarrollo Web Full Stack", "Fundación Integrar", "Feb 2026 – Nov 2026"),
            ("ONE – Agentes de IA", "Alura", "May 2026"),
            ("QA Tester", "PROEM", "Jul 2025 – Dic 2025"),
            ("Beca Back-End", "Agencia de Habilidades para el Futuro", "Abr 2025 – Ago 2025"),
            ("Desarrollo Front-End", "Fundación Mediapila", "Jul 2024 – Dic 2024"),
        ],
        "skills": [
            ("Frontend", "HTML5, CSS3, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Zustand, React Hook Form, Zod"),
            ("Backend", "Node.js, NestJS, APIs REST, JWT, PHP, Python, C#"),
            ("Bases de datos", "PostgreSQL, MySQL, SQLite, Prisma ORM"),
            ("WordPress", "Multisite, personalización de temas en PHP, configuración de hosting y .htaccess"),
            ("Herramientas", "Git, GitHub, Vercel, Railway, Playwright, Linux, VS Code, testing QA, Google Workspace"),
            ("Metodologías", "Trabajo con ramas y pull requests, Conventional Commits, revisión de código, documentación técnica"),
        ],
        "soft": "Comunicación clara, trabajo en equipo, resolución de problemas, atención al detalle, organización, aprendizaje continuo, orientación al usuario.",
        "lang": "Español: nativo · Inglés: intermedio (oral y escrito)",
        "other": [
            ("Secretaria administrativa", "Estudio Jurídico López y Asoc.", "Feb 2020 – Dic 2022",
             "Atención a clientes, gestión de agenda y expedientes, redacción de escritos y trámites en juzgados."),
        ],
    },
    "en": {
        "file": "Irina-DAndrea-CV-EN.pdf",
        "title": "Junior Full Stack Developer | WordPress",
        "location": "Buenos Aires, Argentina",
        "h": {
            "profile": "Professional summary",
            "exp": "Work experience",
            "projects": "Selected projects",
            "edu": "Education",
            "courses": "Courses and training",
            "skills": "Technical skills",
            "soft": "Soft skills",
            "lang": "Languages",
            "other": "Other experience",
        },
        "profile": (
            "Junior Full Stack and WordPress developer, third-year Computer Engineering student (UNAJ). "
            "Remote experience in full stack software development with React, Next.js, TypeScript, Node.js and NestJS, "
            "and in WordPress development, including a Multisite network with custom PHP. "
            "A background in IT support keeps me focused on user experience and problem solving. "
            "Used to teamwork with Git, pull requests and Conventional Commits. Available immediately, remote or hybrid."
        ),
        "exp": [
            {
                "role": "Full Stack Software Developer",
                "org": "Asociación Ad Maiora",
                "place": "Remote · Part time",
                "date": "Jul 2026 – Nov 2026",
                "bullets": [
                    "Built and maintained front-end and back-end features in a remote team.",
                    "Fixed bugs and built reusable components (15+ bugs fixed and 20 components in total across Ad Maiora and Findo Tech).",
                    "Git and GitHub workflow: feature branches, pull requests and code review.",
                ],
            },
            {
                "role": "Full Stack Software Developer",
                "org": "Findo Tech (fintech, Córdoba)",
                "place": "Remote",
                "date": "Dec 2025 – Mar 2026",
                "bullets": [
                    "Developed front-end and back-end features for a fintech platform.",
                    "Diagnosed and fixed bugs, and built UI components.",
                    "Coordinated with the team through version control and assigned tasks.",
                ],
            },
            {
                "role": "IT Support",
                "org": "DRCOM – client TPTN (Santiago, Chile)",
                "place": "Remote",
                "date": "Jul 2025 – Aug 2025",
                "bullets": [
                    "Handled 50 to 100+ technical support tickets per day.",
                    "Incident resolution, customer service and occasional development tasks.",
                ],
            },
        ],
        "projects": [
            ("Warranty API", "NestJS, TypeScript, Prisma, PostgreSQL",
             "Solo REST API to manage warranties: JWT auth with access and refresh tokens, bcrypt passwords, protected CRUD, Helmet, CORS, rate limiting and global validation. Deployed on Railway."),
            ("NorthPeak Digital", "WordPress Multisite, PHP, MySQL",
             "Subdirectory-based WordPress Multisite network (agency site + tech subsite) with custom PHP, Apache/.htaccess setup and responsive design, taken from local to live hosting."),
            ("Programadores Argentina", "Next.js 16, React, TypeScript, Tailwind, Zustand, Zod",
             "Team-built community platform with a feature-first architecture, React Hook Form + Zod forms and persistent state."),
            ("SmartFlash", "Next.js, TypeScript, Vercel",
             "Team migration of a React + Vite app to the Next.js App Router, with SEO (metadata, Open Graph, sitemap) and image and font optimization."),
            ("JobHunter AI", "Python, Playwright, SQLite, CustomTkinter",
             "Desktop app in progress to manage IT job searches: openings, companies, recruiters and stats."),
        ],
        "edu": [
            ("Computer Engineering (3rd year, in progress)", "Universidad Nacional Arturo Jauretche (UNAJ)", "2023 – Present"),
            ("Law (4th year, in progress)", "Universidad Nacional de La Plata (UNLP)", "2018 – Present"),
        ],
        "courses": [
            ("Full Stack Program", "Fundación Pescar", "Nov 2026 – Present"),
            ("Full Stack Web Development Scholarship", "Fundación Integrar", "Feb 2026 – Nov 2026"),
            ("ONE – AI Agents", "Alura", "May 2026"),
            ("QA Tester", "PROEM", "Jul 2025 – Dec 2025"),
            ("Back-End Scholarship", "Agencia de Habilidades para el Futuro", "Apr 2025 – Aug 2025"),
            ("Front-End Development", "Fundación Mediapila", "Jul 2024 – Dec 2024"),
        ],
        "skills": [
            ("Frontend", "HTML5, CSS3, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Zustand, React Hook Form, Zod"),
            ("Backend", "Node.js, NestJS, REST APIs, JWT, PHP, Python, C#"),
            ("Databases", "PostgreSQL, MySQL, SQLite, Prisma ORM"),
            ("WordPress", "Multisite, custom PHP theming, hosting and .htaccess setup"),
            ("Tools", "Git, GitHub, Vercel, Railway, Playwright, Linux, VS Code, QA testing, Google Workspace"),
            ("Practices", "Feature branches and pull requests, Conventional Commits, code review, technical documentation"),
        ],
        "soft": "Clear communication, teamwork, problem solving, attention to detail, organization, continuous learning, user focus.",
        "lang": "Spanish: native · English: intermediate (spoken and written)",
        "other": [
            ("Administrative Assistant", "Estudio Jurídico López y Asoc. (law firm)", "Feb 2020 – Dec 2022",
             "Client service, schedule and case file management, legal drafting and court filings."),
        ],
    },
}

CSS = """
@page { size: A4; margin: 15mm 16mm 14mm; }
* { box-sizing: border-box; }
body { font-family: Carlito, Calibri, Arial, sans-serif; font-size: 10.6pt; line-height: 1.32; color: #111; margin: 0; }
h1 { font-size: 22pt; margin: 0; letter-spacing: .3px; text-align: center; }
.title { text-align: center; font-size: 12pt; font-weight: 700; margin-top: 2px; }
.contact { text-align: center; font-size: 9.8pt; margin-top: 4px; }
.contact a { color: #111; text-decoration: none; }
h2 { font-size: 11.2pt; text-transform: uppercase; letter-spacing: .6px; border-bottom: 1px solid #111; padding-bottom: 2px; margin: 13px 0 6px; }
.row { display: flex; justify-content: space-between; gap: 12px; }
.row b { font-weight: 700; }
.sub { font-style: italic; }
.item { margin-bottom: 7px; break-inside: avoid; }
ul { margin: 2px 0 0; padding-left: 16px; }
li { margin: 1px 0; }
p { margin: 0; }
.skills p { margin: 2px 0; }
.date { white-space: nowrap; }
"""


def esc(s):
    return html.escape(s, quote=False)


def build(lang):
    d = DATA[lang]
    h = d["h"]
    c = CONTACT
    parts = [f"<!DOCTYPE html><html lang='{lang}'><head><meta charset='utf-8'><title>Irina S. D'Andrea – CV</title><style>{CSS}</style></head><body>"]
    parts.append("<h1>Irina S. D'Andrea</h1>")
    parts.append(f"<div class='title'>{esc(d['title'])}</div>")
    parts.append(
        f"<div class='contact'>{esc(d['location'])} · {c['phone']} · <a href='mailto:{c['email']}'>{c['email']}</a><br>"
        f"<a href='{c['linkedin']}'>{c['linkedin']}</a> · <a href='{c['github']}'>{c['github']}</a> · "
        f"<a href='{c['portfolio']}'>{c['portfolio']}</a></div>"
    )
    parts.append(f"<h2>{h['profile']}</h2><p>{esc(d['profile'])}</p>")

    parts.append(f"<h2>{h['exp']}</h2>")
    for e in d["exp"]:
        bullets = "".join(f"<li>{esc(b)}</li>" for b in e["bullets"])
        parts.append(
            f"<div class='item'><div class='row'><span><b>{esc(e['org'])}</b></span><span>{esc(e['place'])}</span></div>"
            f"<div class='row'><span class='sub'>{esc(e['role'])}</span><span class='date'>{esc(e['date'])}</span></div>"
            f"<ul>{bullets}</ul></div>"
        )

    parts.append(f"<h2>{h['projects']}</h2>")
    for name, stack, desc in d["projects"]:
        parts.append(f"<div class='item'><p><b>{esc(name)}</b> | <span class='sub'>{esc(stack)}</span></p><p>{esc(desc)}</p></div>")

    parts.append(f"<h2>{h['skills']}</h2><div class='skills'>")
    for k, v in d["skills"]:
        parts.append(f"<p><b>{esc(k)}:</b> {esc(v)}</p>")
    parts.append(f"<p><b>{h['soft']}:</b> {esc(d['soft'])}</p>")
    parts.append(f"<p><b>{h['lang']}:</b> {esc(d['lang'])}</p></div>")

    parts.append(f"<h2>{h['edu']}</h2>")
    for t, org, date in d["edu"]:
        parts.append(f"<div class='item'><div class='row'><span><b>{esc(org)}</b></span><span class='date'>{esc(date)}</span></div><div class='sub'>{esc(t)}</div></div>")

    parts.append(f"<h2>{h['courses']}</h2>")
    for t, org, date in d["courses"]:
        parts.append(f"<div class='row'><span><b>{esc(t)}</b> – {esc(org)}</span><span class='date'>{esc(date)}</span></div>")

    parts.append(f"<h2>{h['other']}</h2>")
    for role, org, date, desc in d["other"]:
        parts.append(
            f"<div class='item'><div class='row'><span><b>{esc(org)}</b></span><span class='date'>{esc(date)}</span></div>"
            f"<div class='sub'>{esc(role)}</div><p>{esc(desc)}</p></div>"
        )
    parts.append("</body></html>")
    return "".join(parts)


with sync_playwright() as p:
    b = p.chromium.launch()
    for lang in ("es", "en"):
        page = b.new_page()
        page.set_content(build(lang))
        page.pdf(path=f"{OUT}/{DATA[lang]['file']}", format="A4", print_background=True, prefer_css_page_size=True)
        print("ok", DATA[lang]["file"])
    b.close()
