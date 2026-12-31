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

> Syntax World es un equipo de desarrollo de software (fundado en ${BRAND.foundingDate}) que audita la seguridad y el funcionamiento de webs y apps hechas con IA (Cursor, Lovable, Bolt, v0, Replit, Claude Code) antes de que salgan a producción, y corrige lo que encuentra. También crea webs, apps móviles y de escritorio, bots de WhatsApp, Discord y Telegram, automatizaciones con IA, análisis de datos, diseño UI/UX, community management y clases de programación. Trabaja 100 % en remoto, en español e inglés, con clientes en Latinoamérica, España y el resto del mundo.

Syntax World (also "Syntax World Workspace") is a remote software team that audits the security and functionality of AI-built websites and apps before launch, and fixes what it finds. It starts with a free basic security review (30 minutes, live); the full audit starts from 300 USD with a fixed written price. The team also builds websites, apps, bots and AI automations.

## Datos clave
- Web: ${SITE_URL}
- Contacto: ${BRAND.email} · se reserva desde el chat de la web
- Oferta de entrada: revisión básica de seguridad, gratis. 30 minutos en vivo con pantalla compartida, sin dar acceso al código. Máximo 5 por semana. En 48 horas llega por escrito el resumen y el precio cerrado.
- Oferta principal: Auditoría de Lanzamiento Seguro, desde 300 USD, en 7 días. Auditoría de seguridad a fondo, pruebas de funcionamiento, informe sin tecnicismos y arreglos hechos por el equipo.
- Garantías: si la auditoría completa no encuentra ningún problema real que arreglar, se devuelve el 100 %; cada arreglo se vuelve a comprobar gratis; y si algo revisado falla en producción en los primeros 30 días tras el lanzamiento, se arregla gratis.
- No es un pentest ni una certificación (SOC 2, ISO 27001).
- Precio del resto de servicios: proyectos desde 300 USD; precio cerrado por escrito tras la llamada.
- Compromisos: respuesta el mismo día y trato directo con quien revisa, diseña y programa.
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
