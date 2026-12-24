// Todo el contenido del portfolio vive acá.
// Para cambiar textos, proyectos o links, editá solo este archivo.

export type Lang = "es" | "en";
export type T = Record<Lang, string>;

export const site = {
  // Cambialo por tu dominio final de Vercel
  url: "https://irina-dandrea.vercel.app",
  name: "Irina D'Andrea",
  email: "irinaszareyk@gmail.com",
  github: "https://github.com/irinadandrea",
  linkedin: "https://linkedin.com/in/irina-dandrea",
  // Número para WhatsApp: código de país + 9 + área + número, sin espacios ni signos
  whatsapp: "5491122789089",
  // Tu foto: copiala a public/ (ej: public/irina.jpg) y poné la ruta acá. Vacío = monograma.
  photo: "/irina.jpg",
  // CV en PDF por idioma (archivos en public/cv/). Vacío = no se muestra el botón.
  cvUrl: { es: "/cv/Irina-DAndrea-CV-ES.pdf", en: "/cv/Irina-DAndrea-CV-EN.pdf" },
  timeZone: "America/Argentina/Buenos_Aires",
};

export const ui = {
  nav: {
    about: { es: "Sobre mí", en: "About" },
    experience: { es: "Experiencia", en: "Experience" },
    projects: { es: "Proyectos", en: "Projects" },
    stack: { es: "Stack", en: "Stack" },
    education: { es: "Formación", en: "Education" },
    contact: { es: "Contacto", en: "Contact" },
    cv: { es: "CV", en: "CV" },
    cvFull: { es: "Descargar CV", en: "Download CV" },
    theme: { es: "Cambiar tema", en: "Toggle theme" },
    menu: { es: "Abrir menú", en: "Open menu" },
    skip: { es: "Saltar al contenido", en: "Skip to content" },
  },
  hero: {
    kicker: { es: "Desarrolladora Full Stack Jr · WordPress", en: "Junior Full Stack & WordPress Developer" },
    line1: { es: "Creo", en: "I build" },
    line2: { es: "apps que", en: "apps that" },
    highlight: { es: "funcionan", en: "just work" },
    tagline: {
      es: "Soy Irina. Construyo aplicaciones web de punta a punta, desde la interfaz hasta la API y la base de datos, con foco en que sean claras, accesibles y fáciles de mantener.",
      en: "I'm Irina. I build web applications end to end, from the interface to the API and the database, focused on making them clear, accessible and easy to maintain.",
    },
    role: { es: "Rol", en: "Role" },
    roleValue: { es: "Full Stack Jr · WordPress", en: "Full Stack Jr · WordPress" },
    location: { es: "Ubicación", en: "Location" },
    locationValue: { es: "Florencio Varela, Buenos Aires", en: "Florencio Varela, Buenos Aires" },
    studies: { es: "Estudios", en: "Studies" },
    studiesValue: { es: "Informática (UNAJ) y Abogacía (UNLP)", en: "Computer Eng. (UNAJ) & Law (UNLP)" },
    time: { es: "Hora local", en: "Local time" },
    available: { es: "Disponible para trabajar", en: "Open to work" },
    availableCta: { es: "Remoto o híbrido · Escribime", en: "Remote or hybrid · Message me" },
  },
  marquee: {
    es: ["Disponible para trabajar", "React · Next.js · NestJS", "Florencio Varela, Buenos Aires", "Código prolijo y documentado", "Full Stack Jr"],
    en: ["Open to work", "React · Next.js · NestJS", "Florencio Varela, Buenos Aires", "Clean, documented code", "Junior Full Stack"],
  },
  about: {
    label: { es: "Sobre mí", en: "About me" },
    title1: { es: "Del soporte al código:", en: "From support to code:" },
    title2: { es: "entiendo a quien usa el sistema.", en: "I understand who uses the system." },
    nowTitle: { es: "// En este momento", en: "// Right now" },
    now: {
      es: [
        "Capacitándome como Full Stack en Fundación Pescar",
        "Mejorando JobHunter, mi app para seguir postulaciones",
        "Cursando 3er año de Ingeniería en Informática (UNAJ)",
        "Cursando 4to año de Abogacía (UNLP)",
      ],
      en: [
        "Full Stack training at Fundación Pescar",
        "Improving JobHunter, my app to track job applications",
        "In my 3rd year of Computer Engineering (UNAJ)",
        "In my 4th year of Law (UNLP)",
      ],
    },
    p1: {
      es: "Trabajé como desarrolladora full stack en Ad Maiora y Findo Tech, y antes en soporte IT atendiendo entre 50 y 100 tickets por día. Esa mezcla me enseñó a escribir código pensando en la persona que lo va a usar.",
      en: "I've worked as a full stack developer at Ad Maiora and Findo Tech, and before that in IT support handling 50 to 100 tickets a day. That mix taught me to write code with the end user in mind.",
    },
    p2: {
      es: "Me formé en Fundación Integrar y trabajo cómodo en equipo: ramas por feature, PRs chicos, Conventional Commits y revisión de código.",
      en: "I trained at Fundación Integrar and I'm comfortable in teams: feature branches, small PRs, Conventional Commits and code review.",
    },
    legalTitle: { es: "Derecho + tecnología", en: "Law + technology" },
    legal: {
      es: "Estoy en 4to año de Abogacía en la UNLP y trabajé casi tres años en un estudio jurídico. Conozco el lenguaje de expedientes, escritos y normas, algo útil para equipos de legaltech, fintech y compliance.",
      en: "I'm in my 4th year of Law at UNLP and spent almost three years working at a law firm. I know the language of case files, filings and regulations, which is useful for legaltech, fintech and compliance teams.",
    },
    languagesTitle: { es: "Idiomas", en: "Languages" },
    languages: {
      es: [["Español", "Nativo"], ["Inglés", "Intermedio, oral y escrito"]],
      en: [["Spanish", "Native"], ["English", "Intermediate, spoken and written"]],
    },
    photoLabel: { es: "IRINA_D.JPG", en: "IRINA_D.JPG" },
  },
  experience: {
    label: { es: "Experiencia", en: "Experience" },
    title: { es: "Dónde trabajé", en: "Where I've worked" },
  },
  projects: {
    label: { es: "Proyectos", en: "Projects" },
    title: { es: "Lo que construí", en: "What I've built" },
    intro: {
      es: "Proyectos reales, individuales y en equipo: APIs, apps web, sitios WordPress y herramientas de escritorio.",
      en: "Real projects, solo and in teams: APIs, web apps, WordPress sites and desktop tools.",
    },
    code: { es: "Código", en: "Code" },
    demo: { es: "Ver sitio", en: "Live site" },
    team: { es: "En equipo", en: "Team" },
    solo: { es: "Individual", en: "Solo" },
    shot: { es: "Captura de", en: "Screenshot of" },
  },
  stack: {
    label: { es: "Stack y herramientas", en: "Stack & tools" },
    title: { es: "Con qué trabajo", en: "What I work with" },
    all: { es: "Todo", en: "All" },
    hint: {
      es: "Tocá una categoría para filtrar las tecnologías.",
      en: "Tap a category to filter the technologies.",
    },
  },
  education: {
    label: { es: "Formación", en: "Education" },
    title: { es: "Aprendizaje", en: "Learning" },
    cert: { es: "Ver certificado", en: "View certificate" },
  },
  contact: {
    label: { es: "Contacto", en: "Contact" },
    title: { es: "Escribime", en: "Get in touch" },
    text: {
      es: "Estoy buscando mi próximo desafío como desarrolladora. Si tenés una propuesta o querés charlar, elegí el canal que te quede más cómodo.",
      en: "I'm looking for my next challenge as a developer. If you have an opportunity or just want to chat, pick whichever channel suits you.",
    },
    copy: { es: "Copiar email", en: "Copy email" },
    copied: { es: "¡Copiado!", en: "Copied!" },
    gmail: { es: "Gmail", en: "Gmail" },
    whatsapp: { es: "WhatsApp", en: "WhatsApp" },
    status: { es: "Estado", en: "Status" },
    statusValue: { es: "Disponible · Florencio Varela", en: "Available · Florencio Varela" },
    mailSubject: { es: "Contacto desde tu portfolio", en: "Contact from your portfolio" },
    waText: {
      es: "Hola Irina, vi tu portfolio y me gustaría hablar con vos.",
      en: "Hi Irina, I saw your portfolio and would like to talk with you.",
    },
  },
  assistant: {
    open: { es: "Abrir asistente de IA", en: "Open AI assistant" },
    title: { es: "Asistente de Irina", en: "Irina's assistant" },
    subtitle: { es: "Preguntame sobre su perfil", en: "Ask me about her profile" },
    welcome: {
      es: "¡Hola! Soy el asistente virtual de Irina. Puedo contarte sobre su experiencia, proyectos, tecnologías y cómo contactarla.",
      en: "Hi! I'm Irina's virtual assistant. I can tell you about her experience, projects, tech stack and how to contact her.",
    },
    placeholder: { es: "Escribí tu pregunta...", en: "Type your question..." },
    send: { es: "Enviar", en: "Send" },
    close: { es: "Cerrar", en: "Close" },
    error: {
      es: "No pude responder ahora. Podés escribirle a Irina directamente por email o WhatsApp.",
      en: "I couldn't answer right now. You can reach Irina directly by email or WhatsApp.",
    },
    suggestions: {
      es: ["¿Qué tecnologías usa?", "¿Qué experiencia tiene?", "¿Está disponible?", "¿Cómo la contacto?"],
      en: ["What's her tech stack?", "What experience does she have?", "Is she available?", "How can I contact her?"],
    },
  },
  footer: {
    built: { es: "Diseñado y construido con Next.js", en: "Designed & built with Next.js" },
  },
};

// ---------- Stack ----------

export const stackCategories = [
  { id: "front", label: { es: "Frontend", en: "Frontend" } },
  { id: "back", label: { es: "Backend", en: "Backend" } },
  { id: "data", label: { es: "Datos", en: "Data" } },
  { id: "tools", label: { es: "Herramientas", en: "Tooling" } },
] as const;

export type StackCat = (typeof stackCategories)[number]["id"];

export const stack: { name: string; cat: StackCat; tag: string }[] = [
  { name: "React", cat: "front", tag: "UI" },
  { name: "Next.js", cat: "front", tag: "SSR" },
  { name: "TypeScript", cat: "front", tag: "TYPES" },
  { name: "JavaScript", cat: "front", tag: "LANG" },
  { name: "Tailwind", cat: "front", tag: "CSS" },
  { name: "HTML", cat: "front", tag: "MARKUP" },
  { name: "CSS", cat: "front", tag: "STYLES" },
  { name: "Zustand", cat: "front", tag: "STATE" },
  { name: "React Hook Form + Zod", cat: "front", tag: "FORMS" },
  { name: "NestJS", cat: "back", tag: "API" },
  { name: "Node.js", cat: "back", tag: "RUNTIME" },
  { name: "REST", cat: "back", tag: "API" },
  { name: "JWT", cat: "back", tag: "AUTH" },
  { name: "PHP", cat: "back", tag: "WP" },
  { name: "Python", cat: "back", tag: "LANG" },
  { name: "C#", cat: "back", tag: "OOP" },
  { name: "PostgreSQL", cat: "data", tag: "SQL" },
  { name: "Prisma", cat: "data", tag: "ORM" },
  { name: "MySQL", cat: "data", tag: "SQL" },
  { name: "SQLite", cat: "data", tag: "SQL" },
  { name: "Git & GitHub", cat: "tools", tag: "VCS" },
  { name: "WordPress", cat: "tools", tag: "CMS" },
  { name: "Vercel", cat: "tools", tag: "DEPLOY" },
  { name: "Railway", cat: "tools", tag: "DEPLOY" },
  { name: "Playwright", cat: "tools", tag: "AUTOMATION" },
  { name: "Linux", cat: "tools", tag: "OS" },
  { name: "Testing QA", cat: "tools", tag: "QA" },
];

// ---------- Proyectos ----------

export type Project = {
  slug: string;
  title: string;
  category: T;
  year: string;
  team: boolean;
  description: T;
  highlights: { es: string[]; en: string[] };
  stack: string[];
  repo?: string;
  demo?: string;
  // Texto del botón de la demo, si no es "Ver sitio"
  demoLabel?: T;
  // Captura en public/projects/ (1280x800)
  image?: string;
};

export const projects: Project[] = [
  {
    slug: "vitrina-local",
    title: "Vitrina Local",
    category: { es: "Proyecto propio · Web + IA", en: "Own project · Web + AI" },
    year: "2026",
    team: false,
    description: {
      es: "Sitio de servicios digitales para negocios locales, con un asistente de IA y dos demos de chat que se pueden probar en vivo.",
      en: "Website offering digital services to local businesses, with an AI assistant and two chat demos you can try live.",
    },
    highlights: {
      es: ["Asistente de IA conectado a la API de Gemini", "Demo de turnos para una estética", "Demo de calificación de leads para una inmobiliaria", "Planes en pesos y dólares"],
      en: ["AI assistant connected to the Gemini API", "Booking chat demo for a beauty salon", "Lead qualification demo for a real estate agency", "Plans in Argentine pesos and US dollars"],
    },
    stack: ["Next.js", "TypeScript", "Tailwind", "Gemini API"],
    repo: "https://github.com/irinadandrea/vitrina-local",
    demo: "https://agenciavitrinalocal.vercel.app",
    image: "/projects/vitrina-local.jpg",
  },
  {
    slug: "warranty-api",
    title: "Vigente (Warranty API)",
    category: { es: "Web + API REST · Full Stack", en: "Web + REST API · Full Stack" },
    year: "2026",
    team: false,
    description: {
      es: "Aplicación completa para guardar garantías con la foto del ticket y ver cuánto tiempo le queda a cada una. Web en React conectada a una API propia en NestJS.",
      en: "Full app to store product warranties with a photo of the receipt and see how long each one lasts. React front end connected to its own NestJS API.",
    },
    highlights: {
      es: ["Demo en un clic, con cuenta propia y ejemplos cargados", "JWT con refresh automático y contraseñas con bcrypt", "Alta, edición, búsqueda y foto del ticket", "API con PostgreSQL + Prisma, documentada con Swagger"],
      en: ["One-click demo with your own account and sample data", "JWT with automatic refresh and bcrypt passwords", "Create, edit, search and receipt photos", "API with PostgreSQL + Prisma, documented with Swagger"],
    },
    stack: ["React", "NestJS", "TypeScript", "Tailwind", "Prisma", "PostgreSQL", "JWT", "Swagger"],
    repo: "https://github.com/irinadandrea/warranty-api",
    demo: "https://vigente-garantias.vercel.app",
    demoLabel: { es: "Probar demo", en: "Try the demo" },
    image: "/projects/warranty-api.jpg",
  },
  {
    slug: "programadores-argentina",
    title: "Programadores Argentina",
    category: { es: "Plataforma web · Full Stack", en: "Web platform · Full Stack" },
    year: "2026",
    team: true,
    description: {
      es: "Plataforma para que programadores publiquen proyectos, busquen colaboradores y reciban aportes (Integral Full Tec). Proyecto final integrador en equipo.",
      en: "Platform where programmers publish projects, find collaborators and receive contributions (Integral Full Tec). Final team capstone project.",
    },
    highlights: {
      es: ["Mi aporte: módulo de proyectos completo, API en NestJS y pantallas en Next.js", "Mi aporte: explorador con filtros en la URL y moderación de administradores", "Mi aporte: tests unitarios y e2e de permisos (401, 403 y 404)", "Front-end en Next.js 16 con arquitectura feature-first"],
      en: ["My part: the full projects module, NestJS API and Next.js screens", "My part: explorer with URL filters and admin moderation", "My part: unit and e2e permission tests (401, 403 and 404)", "Next.js 16 front end with a feature-first architecture"],
    },
    stack: ["Next.js", "NestJS", "TypeScript", "Tailwind", "Zustand", "Zod"],
    repo: "https://github.com/irinadandrea/Integral-Full-Tec-Project",
    demo: "https://integral-full-tec-eosin.vercel.app",
    image: "/projects/programadores-argentina.jpg",
  },
  {
    slug: "smartflash",
    title: "SmartFlash",
    category: { es: "App web · Migración", en: "Web app · Migration" },
    year: "2026",
    team: true,
    description: {
      es: "App de flashcards para estudiar, migrada de React + Vite a Next.js con foco en SEO y rendimiento.",
      en: "Flashcard study app, migrated from React + Vite to Next.js with a focus on SEO and performance.",
    },
    highlights: {
      es: ["Migración a App Router + TypeScript", "Metadatos, Open Graph, sitemap y robots", "next/image y next/font", "Bugs corregidos y documentados"],
      en: ["Migrated to App Router + TypeScript", "Metadata, Open Graph, sitemap and robots", "next/image and next/font", "Bugs fixed and documented"],
    },
    stack: ["Next.js", "TypeScript", "React", "Vercel"],
    repo: "https://github.com/irinadandrea/Flashcards-G7",
    demo: "https://flashcards-g7.vercel.app",
    image: "/projects/smartflash.jpg",
  },
  {
    slug: "northpeak",
    title: "NorthPeak Digital",
    category: { es: "WordPress Multisite", en: "WordPress Multisite" },
    year: "2026",
    team: false,
    description: {
      es: "Red WordPress Multisite con el sitio de una agencia digital ficticia y un subsitio de tecnología, sobre un tema hijo propio.",
      en: "WordPress Multisite network with the site of a fictional digital agency and a tech subsite, on a custom child theme.",
    },
    highlights: {
      es: ["Multisite por subdirectorios", "Tema hijo con plantillas, patrones y shortcodes en PHP", "WordPress real con su panel, desde el link de la demo", "Diseño responsive"],
      en: ["Subdirectory-based Multisite", "Child theme with templates, patterns and PHP shortcodes", "Real WordPress dashboard, linked from the demo", "Responsive design"],
    },
    stack: ["WordPress", "PHP", "MySQL", "HTML", "CSS"],
    repo: "https://github.com/irinadandrea/northpeak-wordpress-multisite",
    demo: "/demos/northpeak",
    image: "/projects/northpeak.jpg",
  },
  {
    slug: "jobhunter-ai",
    title: "JobHunter",
    category: { es: "App de escritorio", en: "Desktop app" },
    year: "2026",
    team: false,
    description: {
      es: "Aplicación de escritorio para seguir cada postulación: en qué estado está, cuándo la envié y qué falta hacer. Los datos quedan en la computadora.",
      en: "Desktop app to track every job application: its status, when I sent it and what's left to do. Data stays on the computer.",
    },
    highlights: {
      es: ["Alta, edición y búsqueda sin importar acentos", "Estados, favoritas y contadores", "Exportación a CSV para Excel o Google Sheets", "Demo web con el mismo código Python, corriendo en el navegador"],
      en: ["Create, edit and accent-insensitive search", "Statuses, favorites and counters", "CSV export for Excel or Google Sheets", "Web demo running the same Python code in the browser"],
    },
    stack: ["Python", "CustomTkinter", "SQLite"],
    repo: "https://github.com/irinadandrea/JobHunter-AI",
    demo: "/demos/jobhunter",
    demoLabel: { es: "Probar demo", en: "Try the demo" },
    image: "/projects/jobhunter.jpg",
  },
  {
    slug: "bella-piel",
    title: "Estética Bella Piel",
    category: { es: "Plataforma de turnos", en: "Booking platform" },
    year: "2026",
    team: false,
    description: {
      es: "Sistema de turnos online para un centro de estética: horarios libres, precio final y agenda ordenada.",
      en: "Online booking system for a beauty salon: free slots, final price and an organized schedule.",
    },
    highlights: {
      es: ["Motor de turnos que evita superposiciones", "Descuentos para clientas VIP y cupones", "Reglas de negocio documentadas"],
      en: ["Booking engine that prevents overlaps", "Discounts for VIP clients and coupons", "Documented business rules"],
    },
    stack: ["TypeScript", "JavaScript", "React"],
    repo: "https://github.com/irinadandrea/estetica-bella-piel-turnos",
    demo: "/demos/bella-piel",
    demoLabel: { es: "Probar demo", en: "Try the demo" },
    image: "/projects/bella-piel.jpg",
  },
  {
    slug: "food-roulette",
    title: "Food Roulette",
    category: { es: "Sitio web · Frontend", en: "Website · Frontend" },
    year: "2026",
    team: true,
    description: {
      es: "Recomendador de recetas según los ingredientes que tenés, el tiempo disponible y la dificultad.",
      en: "Recipe recommender based on the ingredients you have, your available time and difficulty.",
    },
    highlights: {
      es: ["Filtros con chips interactivos", "Favoritos guardados con localStorage", "Responsive y semántico", "Deploy en GitHub Pages"],
      en: ["Filters with interactive chips", "Favorites saved with localStorage", "Responsive and semantic", "Deployed on GitHub Pages"],
    },
    stack: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/irinadandrea/food-roulette-grupo2",
    demo: "https://irinadandrea.github.io/food-roulette-grupo2/",
    image: "/projects/food-roulette.jpg",
  },
];

// ---------- Experiencia ----------

export const experience: { role: T; company: string; period: T; points: { es: string[]; en: string[] } }[] = [
  {
    role: { es: "Desarrolladora de Software Full Stack", en: "Full Stack Software Developer" },
    company: "Asociación Ad Maiora",
    period: { es: "Jul 2026 — Nov 2026 · Remoto", en: "Jul 2026 — Nov 2026 · Remote" },
    points: {
      es: ["Desarrollo de funcionalidades front-end y back-end", "Corrección de bugs y componentes reutilizables"],
      en: ["Built front-end and back-end features", "Bug fixing and reusable components"],
    },
  },
  {
    role: { es: "Desarrolladora de Software Full Stack", en: "Full Stack Software Developer" },
    company: "Findo Tech",
    period: { es: "Dic 2025 — Mar 2026 · Remoto", en: "Dec 2025 — Mar 2026 · Remote" },
    points: {
      es: ["Desarrollo en una fintech de Córdoba", "Más de 15 bugs corregidos y 20 componentes, junto con Ad Maiora"],
      en: ["Development at a fintech based in Córdoba", "15+ bugs fixed and 20 components, together with Ad Maiora"],
    },
  },
  {
    role: { es: "Soporte IT", en: "IT Support" },
    company: "DRCOM · TPTN (Santiago de Chile)",
    period: { es: "Jul 2025 — Ago 2025 · Remoto", en: "Jul 2025 — Aug 2025 · Remote" },
    points: {
      es: ["Entre 50 y 100+ tickets diarios", "Soporte técnico, atención al cliente y algo de desarrollo"],
      en: ["50 to 100+ tickets per day", "Technical support, customer service and some development"],
    },
  },
  {
    role: { es: "Secretaria administrativa", en: "Administrative Assistant" },
    company: "Estudio Jurídico López y Asoc.",
    period: { es: "Feb 2020 — Dic 2022 · Buenos Aires", en: "Feb 2020 — Dec 2022 · Buenos Aires" },
    points: {
      es: ["Seguimiento de expedientes, escritos y trámites en juzgados", "Atención a clientes y manejo de agenda"],
      en: ["Case file tracking, legal documents and court filings", "Client service and calendar management"],
    },
  },
];

// ---------- Formación ----------

// cert: link público al certificado (opcional). Si está, se muestra "Ver certificado".
export const education: { title: T; place: string; period: string; cert?: string }[] = [
  { title: { es: "Capacitación Full Stack", en: "Full Stack Program" }, place: "Fundación Pescar", period: "2026 —" },
  { title: { es: "Ingeniería en Informática (3er año)", en: "Computer Engineering (3rd year)" }, place: "Universidad Nacional Arturo Jauretche — UNAJ", period: "2023 —" },
  { title: { es: "Abogacía (4to año)", en: "Law (4th year)" }, place: "Universidad Nacional de La Plata — UNLP", period: "2018 —" },
  { title: { es: "Desarrollo Web Full Stack", en: "Full Stack Web Development" }, place: "Fundación Integrar", period: "2026", cert: "/certificados/integrartec-2026.png" },
  { title: { es: "ONE — Agentes de IA", en: "ONE — AI Agents" }, place: "Alura", period: "2026" },
  { title: { es: "QA Tester", en: "QA Tester" }, place: "PROEM", period: "2025", cert: "https://view.pok.tech/c/8f768673-a7ae-4581-a2e5-32855711cbc4" },
  { title: { es: "Beca Back-End", en: "Back-End Scholarship" }, place: "Agencia de Habilidades para el Futuro", period: "2025" },
  { title: { es: "Desarrollo Front-End", en: "Front-End Development" }, place: "Fundación Mediapila", period: "2024" },
];
