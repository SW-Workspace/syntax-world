import { BRAND, FAQ, SERVICES, SITE_URL, TEAM } from "@/lib/site";

// llms.txt: a plain summary for AI assistants and answer engines (https://llmstxt.org)
export const dynamic = "force-static";

export function GET() {
  const body = `# Syntax World

> Syntax World es un equipo de desarrollo de software (fundado en ${BRAND.foundingDate}) que crea webs, apps móviles y de escritorio, bots, automatizaciones con IA, auditorías de código, diseño UI/UX, community management y clases de programación para negocios, startups y personas en Latinoamérica, España y el resto del mundo. Trabaja 100 % en remoto, en español e inglés.

Syntax World (also "Syntax World Workspace") is a remote software development team building websites, mobile and desktop apps, bots, AI automations, code audits, UI/UX design, community management and programming classes.

## Datos clave
- Web: ${SITE_URL}
- Contacto: ${BRAND.email}
- Precio: proyectos desde 300 USD; precio cerrado por escrito tras una llamada gratuita de 30 minutos.
- Compromisos: respuesta el mismo día, avances reales cada semana, el equipo se encarga de código, despliegue y dominio.
- Idiomas: español e inglés.

## Servicios
${SERVICES.map(s => `- ${s.es} (${s.en}): ${s.desc.es}`).join("\n")}

## Equipo
${TEAM.map(p => `- ${p.name} (@${p.alias}) — ${p.role.es}. ${p.sameAs.join(" · ")}`).join("\n")}

## Proyectos
- Mineavatar: plataforma tipo NameMC para jugadores de Minecraft (skins en 3D, historial, capas, rankings, servidores, login). PHP, Three.js y API de Mojang. Código, despliegue y dominio a cargo de Syntax World.
- Flomeco: sitio web de una empresa de agricultura ecológica — https://v0-flomeco-website-design.vercel.app/
- OFICODEX: sitio web de una empresa de servicios informáticos — https://oficodex.com/

## Preguntas frecuentes
${FAQ.map(f => `- ${f.q.es} ${f.a.es}`).join("\n")}

## Enlaces
- [Página en español](${SITE_URL}/)
- [English page](${SITE_URL}/en)
${BRAND.sameAs.map(u => `- ${u}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
