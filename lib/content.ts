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
        "Desarrollando JobHunter AI, mi app para organizar búsquedas IT",
        "Cursando 3er año de Ingeniería en Informática (UNAJ)",
        "Cursando 4to año de Abogacía (UNLP)",
      ],
      en: [
        "Full Stack training at Fundación Pescar",
        "Building JobHunter AI, my app to organize IT job searches",
        "In my 3rd year of Computer Engineering (UNAJ)",
        "In my 4th year of Law (UNLP)",
      ],
    },
    p1: {
      es: "Trabajé como desarrolladora full stack en Ad Maiora y Findo Tech, y antes en soporte IT atendiendo entre 50 y 100 tickets por día. Esa mezcla me enseñó a escribir código pensando en la persona que lo va a usar.",
      en: "I've worked as a full stack developer at Ad Maiora and Findo Tech, and before that in IT support handling 50 to 100 tickets a day. That mix taught me to write code with the end user in mind.",
    },
    p2: {
      es: "Me formé en Fundación Integrar y trabajo cómodo en equipo: ramas por feature, PRs chicos, Conventional Commits y revisión de código. También estoy en 4to año de Abogacía en la UNLP, lo que suma redacción y atención al detalle.",
      en: "I trained at Fundación Integrar and I'm comfortable in teams: feature branches, small PRs, Conventional Commits and code review. I'm also in my 4th year of Law at UNLP, which adds strong writing and attention to detail.",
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
};

export const projects: Project[] = [
  {
    slug: "warranty-api",
    title: "Warranty API",
    category: { es: "API REST · Backend", en: "REST API · Backend" },
    year: "2026",
    team: false,
    description: {
      es: "Backend para gestionar garantías de productos, con autenticación y seguridad pensadas para producción.",
      en: "Backend to manage product warranties, with production-minded authentication and security.",
    },
    highlights: {
      es: ["JWT con access + refresh token y bcrypt", "CRUD protegido con validación global", "Helmet, CORS y rate limiting", "PostgreSQL + Prisma, deploy en Railway"],
      en: ["JWT with access + refresh tokens and bcrypt", "Protected CRUD with global validation", "Helmet, CORS and rate limiting", "PostgreSQL + Prisma, deployed on Railway"],
    },
    stack: ["NestJS", "TypeScript", "Prisma", "PostgreSQL", "JWT"],
    repo: "https://github.com/irinadandrea/warranty-api",
  },
  {
    slug: "programadores-argentina",
    title: "Programadores Argentina",
    category: { es: "Plataforma web · Full Stack", en: "Web platform · Full Stack" },
    year: "2026",
    team: true,
    description: {
      es: "Plataforma para la comunidad Programadores Argentina con noticias, ofertas laborales y perfiles. Proyecto final integrador en equipo.",
      en: "Platform for the Programadores Argentina community with news, job posts and profiles. Final team capstone project.",
    },
    highlights: {
      es: ["Arquitectura feature-first en Next.js 16", "Formularios con React Hook Form + Zod", "Estado persistente con Zustand", "Datos detrás de una capa api.ts lista para el backend"],
      en: ["Feature-first architecture on Next.js 16", "Forms with React Hook Form + Zod", "Persistent state with Zustand", "Data behind an api.ts layer, ready for the backend"],
    },
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "Zustand", "Zod"],
    repo: "https://github.com/irinadandrea/Integral-Full-Tec-Project",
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
  },
  {
    slug: "northpeak",
    title: "NorthPeak Digital",
    category: { es: "WordPress Multisite", en: "WordPress Multisite" },
    year: "2026",
    team: false,
    description: {
      es: "Red WordPress Multisite con el sitio de una agencia digital y un subsitio de tecnología, llevada de local a hosting en vivo.",
      en: "WordPress Multisite network with a digital agency site and a tech subsite, taken from local development to live hosting.",
    },
    highlights: {
      es: ["Multisite por subdirectorios", "Personalización en PHP", "Configuración de Apache y .htaccess", "Diseño responsive"],
      en: ["Subdirectory-based Multisite", "Custom PHP development", "Apache and .htaccess setup", "Responsive design"],
    },
    stack: ["WordPress", "PHP", "MySQL", "HTML", "CSS"],
    repo: "https://github.com/irinadandrea/northpeak-wordpress-multisite",
    demo: "http://northpeakdigital.great-site.net/",
  },
  {
    slug: "jobhunter-ai",
    title: "JobHunter AI",
    category: { es: "App de escritorio · En desarrollo", en: "Desktop app · In progress" },
    year: "2026",
    team: false,
    description: {
      es: "Aplicación de escritorio para organizar la búsqueda laboral IT: ofertas, empresas, reclutadores y estadísticas.",
      en: "Desktop app to organize an IT job search: openings, companies, recruiters and stats.",
    },
    highlights: {
      es: ["Sesión persistente de LinkedIn con Playwright", "Base de datos SQLite", "Interfaz con CustomTkinter", "Próximo: adaptación de CV con IA"],
      en: ["Persistent LinkedIn session with Playwright", "SQLite database", "CustomTkinter interface", "Next up: AI-tailored CVs"],
    },
    stack: ["Python", "Playwright", "SQLite", "CustomTkinter"],
    repo: "https://github.com/irinadandrea/JobHunter-AI",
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
    stack: ["JavaScript", "Git"],
    repo: "https://github.com/irinadandrea/estetica-bella-piel-turnos",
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
];

// ---------- Formación ----------

export const education: { title: T; place: string; period: string }[] = [
  { title: { es: "Capacitación Full Stack", en: "Full Stack Program" }, place: "Fundación Pescar", period: "2026 —" },
  { title: { es: "Ingeniería en Informática (3er año)", en: "Computer Engineering (3rd year)" }, place: "Universidad Nacional Arturo Jauretche — UNAJ", period: "2023 —" },
  { title: { es: "Abogacía (4to año)", en: "Law (4th year)" }, place: "Universidad Nacional de La Plata — UNLP", period: "2018 —" },
  { title: { es: "Desarrollo Web Full Stack", en: "Full Stack Web Development" }, place: "Fundación Integrar", period: "2026" },
  { title: { es: "ONE — Agentes de IA", en: "ONE — AI Agents" }, place: "Alura", period: "2026" },
  { title: { es: "QA Tester", en: "QA Tester" }, place: "PROEM", period: "2025" },
  { title: { es: "Beca Back-End", en: "Back-End Scholarship" }, place: "Agencia de Habilidades para el Futuro", period: "2025" },
  { title: { es: "Desarrollo Front-End", en: "Front-End Development" }, place: "Fundación Mediapila", period: "2024" },
];
