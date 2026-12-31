import faq from "@/content/faq.json";

// Canonical domain: Vercel redirects syntaxworld.site to www, so every URL we publish uses www.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.syntaxworld.site").replace(/\/$/, "");

export type Lang = "es" | "en";

export const BRAND = {
  name: "Syntax World",
  legalName: "Syntax World",
  email: "syntaxworld36@gmail.com",
  foundingDate: "2024",
  logo: "/brand/logo-mark-1024.png",
  sameAs: [
    "https://www.youtube.com/@SyntaxWorldWorkspace",
    "https://www.linkedin.com/company/107760671/",
    "https://tiktok.com/@syntax_world_workspace",
    "https://www.facebook.com/profile.php?id=61578688295395",
    "https://discord.gg/9HYGt3WKVM",
    "https://github.com/Anti-VibeCoders",
  ],
};

export const TEAM = [
  { slug: "said-ruiz", email: "mathiassaid7@gmail.com", name: "Said Ruiz", alias: "JunLovin", role: { es: "Fundador · Ingeniero de software", en: "Founder · Software engineer" }, image: "/img/said.jpg",
    bio: { es: "Ingeniero de software autodidacta. Lleva más de año y medio trabajando para empresas internacionales y más de 7 clientes ya confiaron en él. Es quien habla contigo desde el primer día.",
      en: "Self-taught software engineer. Over a year and a half working for international companies, and more than 7 clients have trusted him. He's the one you talk to from day one." },
    sameAs: ["https://saidr.dev", "https://github.com/JunLovin", "https://linkedin.com/in/saidre20"] },
  { slug: "santiago-parra", email: "parra.santiago2008@gmail.com", name: "Santiago Parra", alias: "Lobosanplay", role: { es: "IA y análisis de datos", en: "AI & data analysis" }, image: "/img/santiago.jpg",
    bio: { es: "Se encarga de todo lo que lleva inteligencia artificial: chatbots, automatizaciones inteligentes y análisis de datos que te ayudan a decidir mejor. También desarrolla para la web.",
      en: "Owns everything AI: chatbots, smart automations and data analysis that helps you make better decisions. He also builds for the web." },
    sameAs: ["https://santiago-parra-dev.vercel.app", "https://github.com/Lobosanplay", "https://www.linkedin.com/in/santiago-miguel-parra/"] },
  { slug: "aram-musset", email: "arammusset7@gmail.com", name: "Aram Musset", alias: "RamCode", role: { es: "Desarrollador de software", en: "Software developer" }, image: "/img/aram.jpg",
    bio: { es: "Estudia Desarrollo de Software en el ITLA y ya ha entregado proyectos a varios clientes en España. Se asegura de que lo que construimos sea sólido por dentro.",
      en: "Studies Software Development at ITLA and has already delivered projects for several clients in Spain. He makes sure what we build is solid under the hood." },
    sameAs: ["https://aram-musset.vercel.app/", "https://github.com/RamCodeZ3", "https://www.linkedin.com/in/aram-musset-z3/"] },
];

type L10n = Record<Lang, string>;
export type Project = { slug: string; name: string; image: string; kind: L10n; summary: L10n; stack: string[]; body: Record<Lang, string[]>; features?: Record<Lang, string[]> };

export const PROJECTS: Project[] = [
  { slug: "mineavatar", name: "Mineavatar", image: "/img/mineavatar.jpg", stack: ["PHP", "Three.js", "Mojang API"],
    kind: { es: "Plataforma web", en: "Web platform" },
    summary: { es: "Plataforma tipo NameMC para jugadores de Minecraft: skins en 3D, historial, capas, rankings, servidores y login. Código, despliegue y dominio a cargo de Syntax World.",
      en: "A NameMC-style platform for Minecraft players: 3D skins, history, capes, rankings, servers and login. Code, deployment and domain handled by Syntax World." },
    body: {
      es: ["Mineavatar es una plataforma para la comunidad de Minecraft, al estilo de NameMC: reúne en un solo sitio lo que un jugador quiere ver de un perfil, empezando por su skin renderizada en 3D.",
        "Lo hicimos todo: el diseño, el código, el despliegue y el dominio. Es nuestro proyecto más completo hasta ahora.",
        "En el servidor usamos PHP; en el navegador, Three.js para mostrar las skins en 3D; y la API de Mojang para obtener los datos de cada jugador."],
      en: ["Mineavatar is a platform for the Minecraft community, in the style of NameMC: it brings together everything a player wants to see on a profile, starting with their skin rendered in 3D.",
        "We did it all: design, code, deployment and domain. It's our most complete build so far.",
        "PHP runs the server; Three.js renders the skins in 3D in the browser; and the Mojang API provides each player's data."] },
    features: {
      es: ["Visor de skins en 3D", "Historial y descarga de skins", "Capas", "Ranking de la skin del día", "Servidores más jugados", "Likes y favoritos", "Registro e inicio de sesión"],
      en: ["3D skin viewer", "Skin history and downloads", "Capes", "Skin-of-the-day ranking", "Most-played servers", "Likes and favourites", "Sign-up and login"] } },
  { slug: "flomeco", name: "Flomeco", image: "/img/flomeco.jpg", stack: [],
    kind: { es: "Sitio web", en: "Website" },
    summary: { es: "Sitio web de Flomeco, empresa de agricultura ecológica, diseñado y desarrollado por Syntax World de la primera idea al lanzamiento.",
      en: "Website for Flomeco, an organic farming company, designed and built by Syntax World from first idea to launch." },
    body: {
      es: ["Flomeco es una empresa de agricultura ecológica. Diseñamos y desarrollamos su presencia en internet de la primera idea al lanzamiento."],
      en: ["Flomeco is an organic farming company. We designed and built their home on the web from first idea to launch."] } },
  { slug: "oficodex", name: "OFICODEX", image: "/img/oficodex.jpg", stack: [],
    kind: { es: "Sitio web", en: "Website" },
    summary: { es: "Sitio web de OFICODEX, empresa de servicios informáticos, diseñado y desarrollado por Syntax World de principio a fin.",
      en: "Website for OFICODEX, an IT services company, designed and built by Syntax World end to end." },
    body: {
      es: ["OFICODEX es una empresa de servicios informáticos. Diseñamos y desarrollamos el sitio web de la marca de principio a fin."],
      en: ["OFICODEX is an IT services company. We designed and built the brand's website end to end."] } },
];

// Spanish lives at the root, English under /en, with localized section names.
const SECTION = { service: { es: "/servicios", en: "/en/services" }, blog: { es: "/blog", en: "/en/blog" }, project: { es: "/proyectos", en: "/en/projects" }, team: { es: "/equipo", en: "/en/team" } };
export const href = (lang: Lang, section?: keyof typeof SECTION, slug?: string) =>
  !section ? (lang === "en" ? "/en" : "/") : SECTION[section][lang] + (slug ? `/${slug}` : "");

export const COPY = {
  es: {
    title: "Syntax World — Auditoría de seguridad para webs y apps hechas con IA",
    short: "Syntax World",
    description: "Auditamos la seguridad y el funcionamiento de webs y apps hechas con IA antes de lanzarlas. Revisión básica gratis de 30 min. Sin hallazgos, no pagas.",
    keywords: ["auditoría de seguridad", "auditoría de seguridad web", "seguridad en apps hechas con IA", "revisión de seguridad gratis", "auditoría antes de lanzar a producción", "vibe coding", "Cursor", "Lovable", "Bolt", "Claude Code", "Supabase", "desarrollo web", "desarrollo de software a medida", "agencia de desarrollo web", "desarrollo de apps", "apps móviles", "apps de escritorio Swift", "Electron", "bots de WhatsApp", "bots de Discord", "automatización con IA", "chatbots", "auditoría de código", "clases de programación", "diseño UI/UX", "community management", "Next.js", "React", "Syntax World"],
    ogTitle: "Syntax World · Hecho con IA, auditado",
    ogDesc: "Revisión básica de seguridad gratis: 30 min en vivo. Auditoría completa desde 300 USD. Sin hallazgos, no pagas.",
    locale: "es_ES",
  },
  en: {
    title: "Syntax World — Security audits for AI-built websites & apps",
    short: "Syntax World",
    description: "We audit the security and functionality of AI-built websites and apps before launch. Free 30-min basic security review. No findings, no fee.",
    keywords: ["security audit", "web security audit", "AI-built app security", "free security review", "pre-launch audit", "vibe coding", "Cursor", "Lovable", "Bolt", "Claude Code", "Supabase", "web development", "custom software development", "web development agency", "app development", "mobile apps", "Swift desktop apps", "Electron", "WhatsApp bots", "Discord bots", "AI automation", "chatbots", "code audit", "programming classes", "UI/UX design", "community management", "Next.js", "React", "Syntax World"],
    ogTitle: "Syntax World · Built with AI, audited",
    ogDesc: "Free basic security review: 30 min, live. Full audit from 300 USD. No findings, no fee.",
    locale: "en_US",
  },
};

export const FAQ = faq as { q: Record<Lang, string>; a: Record<Lang, string> }[];

export const TESTIMONIAL = {
  es: "Syntax World son desarrolladores muy apasionados que, si les gusta lo que desarrollan, pueden hacer maravillas de corazón. También entienden a las personas y, a pesar de las adversidades, logran dejar satisfechas a sus clientas. Estoy muy feliz por los servicios que estos desarrolladores me han brindado.",
  en: "Syntax World are truly passionate developers who, when they love what they build, can work wonders from the heart. They also understand people and, despite the setbacks, manage to leave their clients happy. I'm very glad about the services these developers gave me.",
  author: "Clienta de Mineavatar",
  project: "mineavatar",
};
