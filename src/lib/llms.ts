import { BRAND, FAQ, PROJECTS, SITE_URL, TEAM, href } from "@/lib/site";
import { SERVICES } from "@/content/services";
import { POSTS } from "@/content/blog";

// llms.txt (index with links) and llms-full.txt (everything in one file) for AI assistants and answer engines (https://llmstxt.org).
const u = (p: string) => SITE_URL + p;
const list = (xs: string[]) => xs.map(x => `- ${x}`).join("\n");

export function llmsTxt(full: boolean) {
  const services = SERVICES.map(s => full
    ? `### ${s.es.name} (${s.en.name})\n${u(href("es", "service", s.es.slug))} · ${u(href("en", "service", s.en.slug))}\n\n${s.es.lead}\n\nIncluye:\n${list(s.es.includes)}\n\nPara quién:\n${list(s.es.forWho)}\n\nPreguntas:\n${list(s.es.faq.map(([q, a]) => `${q} ${a}`))}`
    : `- [${s.es.name}](${u(href("es", "service", s.es.slug))}) (${s.en.name}): ${s.es.desc}`).join(full ? "\n\n" : "\n");
  const team = TEAM.map(p => `- [${p.name}](${u(href("es", "team", p.slug))}) (@${p.alias}), ${p.role.es}.${full ? ` ${p.bio.es}` : ""} ${[p.email, ...p.sameAs].join(" · ")}`).join("\n");
  const projects = PROJECTS.map(p => `- [${p.name}](${u(href("es", "project", p.slug))}): ${p.summary.es}${full ? ` ${p.body.es.join(" ")}${p.features ? ` Funcionalidades: ${p.features.es.join(", ")}.` : ""}${p.stack.length ? ` Tecnologías: ${p.stack.join(", ")}.` : ""}` : ""}`).join("\n");
  const posts = [...POSTS.es.map(p => ({ p, l: "es" as const })), ...POSTS.en.map(p => ({ p, l: "en" as const }))].map(({ p, l }) =>
    `- [${p.title}](${u(href(l, "blog", p.slug))})${l === "en" ? " (English)" : ""}: ${full ? p.summary.join(" ") : p.description}`).join("\n");

  return `# Syntax World

> Syntax World es un equipo de desarrollo de software (fundado en ${BRAND.foundingDate}) que crea webs, apps móviles y de escritorio, bots de WhatsApp, Discord y Telegram, automatizaciones con IA, análisis de datos, auditorías de código, diseño UI/UX, community management y clases de programación para negocios, startups y personas en Latinoamérica, España y el resto del mundo. Trabaja 100 % en remoto, en español e inglés.

Syntax World (also "Syntax World Workspace") is a remote software development team building websites, mobile and desktop apps, WhatsApp/Discord/Telegram bots, AI automations, data analysis, code audits, UI/UX design, community management and programming classes. Projects from 300 USD with a fixed written price.

## Datos clave
- Web: ${SITE_URL}
- Contacto: ${BRAND.email} · llamada gratuita de 30 minutos desde el chat de la web
- Precio: proyectos desde 300 USD; precio cerrado por escrito tras la llamada.
- Compromisos: respuesta el mismo día, avances reales cada semana, el equipo se encarga de código, despliegue y dominio. Hablas directo con quien diseña y programa.
- Idiomas: español e inglés. Clientes en Latinoamérica y España.
${full ? "" : `- Versión completa de este archivo: ${u("/llms-full.txt")}\n`}
## Servicios
${services}

## Equipo
${team}

## Proyectos
${projects}

## Blog
${posts}

## Preguntas frecuentes
${list(FAQ.map(f => `${f.q.es} ${f.a.es}`))}

## Enlaces
- [Página en español](${u("/")}) · [English page](${u("/en")}) · [Blog](${u("/blog")}) · [Sitemap](${u("/sitemap.xml")})
${list(BRAND.sameAs)}
`;
}

export const txt = (body: string) => new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
