import faq from "@/content/faq.json";

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")).replace(/\/$/, "");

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
  { name: "Said Ruiz", alias: "JunLovin", role: { es: "Fundador · Ingeniero de software", en: "Founder · Software engineer" }, image: "/img/said.jpg",
    sameAs: ["https://saidr.dev", "https://github.com/JunLovin", "https://linkedin.com/in/saidre20"] },
  { name: "Santiago Parra", alias: "Lobosanplay", role: { es: "IA y análisis de datos", en: "AI & data analysis" }, image: "/img/santiago.jpg",
    sameAs: ["https://santiago-parra-dev.vercel.app", "https://github.com/Lobosanplay", "https://www.linkedin.com/in/santiago-miguel-parra/"] },
  { name: "Aram Musset", alias: "RamCode", role: { es: "Desarrollador de software", en: "Software developer" }, image: "/img/aram.jpg",
    sameAs: ["https://aram-musset.vercel.app/", "https://github.com/RamCodeZ3", "https://www.linkedin.com/in/aram-musset-z3/"] },
];

export const SERVICES: { es: string; en: string; desc: { es: string; en: string } }[] = [
  { es: "Desarrollo web y de apps a medida", en: "Custom web & app development",
    desc: { es: "Webs, apps móviles y apps de escritorio (Swift, Electron), del boceto al lanzamiento.", en: "Websites, mobile apps and desktop apps (Swift, Electron), from sketch to launch." } },
  { es: "Automatización, bots e inteligencia artificial", en: "Automation, bots & AI",
    desc: { es: "Bots para WhatsApp, Discord o Telegram, integraciones y flujos con IA.", en: "Bots for WhatsApp, Discord or Telegram, integrations and AI-powered workflows." } },
  { es: "Análisis de datos", en: "Data analysis",
    desc: { es: "Datos que te ayudan a decidir mejor.", en: "Data that helps you make better decisions." } },
  { es: "Auditorías de código, rendimiento y seguridad", en: "Code, performance & security audits",
    desc: { es: "Qué arreglar, por qué importa y en qué orden.", en: "What to fix, why it matters and in what order." } },
  { es: "Clases y asesorías de programación", en: "Programming classes & consulting",
    desc: { es: "Clases 1 a 1 sobre tu propio proyecto y asesoría a equipos.", en: "1-on-1 classes on your own project and team consulting." } },
  { es: "Diseño UI/UX", en: "UI/UX design",
    desc: { es: "Interfaces claras que convierten.", en: "Clear interfaces that convert." } },
  { es: "Community management", en: "Community management",
    desc: { es: "Gestión de redes sociales.", en: "Social media management." } },
];

export const COPY = {
  es: {
    title: "Syntax World — Desarrollo web, apps, bots y automatización a medida",
    short: "Syntax World",
    description: "Equipo de desarrolladores que crea webs, apps móviles y de escritorio, bots, automatizaciones con IA, auditorías, diseño UI/UX y clases de programación. Precio cerrado por escrito, respuesta el mismo día y proyectos desde 300 USD.",
    keywords: ["desarrollo web", "desarrollo de software a medida", "agencia de desarrollo web", "desarrollo de apps", "apps móviles", "apps de escritorio Swift", "Electron", "bots de WhatsApp", "bots de Discord", "automatización con IA", "chatbots", "auditoría de código", "clases de programación", "diseño UI/UX", "community management", "Next.js", "React", "Syntax World"],
    ogTitle: "Syntax World · Software que vende",
    ogDesc: "Webs, apps, bots, automatización, IA, auditorías, diseño y clases. Llamada de 30 min gratis.",
    locale: "es_ES",
  },
  en: {
    title: "Syntax World — Custom websites, apps, bots & automation",
    short: "Syntax World",
    description: "A developer team building websites, mobile and desktop apps, bots, AI automations, audits, UI/UX design and programming classes. Fixed written price, same-day replies and projects from 300 USD.",
    keywords: ["web development", "custom software development", "web development agency", "app development", "mobile apps", "Swift desktop apps", "Electron", "WhatsApp bots", "Discord bots", "AI automation", "chatbots", "code audit", "programming classes", "UI/UX design", "community management", "Next.js", "React", "Syntax World"],
    ogTitle: "Syntax World · Software that sells",
    ogDesc: "Websites, apps, bots, automation, AI, audits, design and classes. Free 30-min call.",
    locale: "en_US",
  },
};

export const FAQ = faq as { q: Record<Lang, string>; a: Record<Lang, string> }[];

export const TESTIMONIAL = {
  es: "Syntax World son desarrolladores muy apasionados que, si les gusta lo que desarrollan, pueden hacer maravillas de corazón. También entienden a las personas y, a pesar de las adversidades, logran dejar satisfechas a sus clientas. Estoy muy feliz por los servicios que estos desarrolladores me han brindado.",
  author: "Clienta de Mineavatar",
};
