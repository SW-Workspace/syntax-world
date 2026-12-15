# Syntax World

Sitio web de [Syntax World](https://github.com/JunLovin): webs, apps, bots, automatización, IA, auditorías, diseño y clases.

Hecho con **Next.js 15 (App Router)**, desplegado en **Vercel**.

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de producción
```

## Estructura

| Ruta | Qué es |
| --- | --- |
| `src/app/(es)` | Página en español (`/`) |
| `src/app/(en)/en` | Página en inglés (`/en`) |
| `src/content/markup.json` | HTML de la página (se renderiza en el servidor, 100 % indexable) |
| `src/content/page.css`, `chat.css` | Estilos |
| `src/components/SiteClient.tsx` | Chat de reservas, cambio de idioma y animaciones |
| `src/lib/motion.js` | Animaciones (GSAP): focos del hero, git log, cursor |
| `src/lib/site.ts` | Datos de marca, equipo, servicios y textos SEO |
| `src/components/JsonLd.tsx` | Datos estructurados (Organization, Person, FAQPage, servicios) |
| `src/app/sitemap.ts`, `robots.ts`, `manifest.ts`, `llms.txt` | SEO y visibilidad en buscadores con IA |

## SEO

- Metadatos completos por idioma, canonical y `hreflang` (es / en / x-default).
- Open Graph y Twitter Card con imagen de marca.
- JSON-LD: `Organization` + `ProfessionalService`, cada miembro como `Person`, catálogo de servicios, `FAQPage` y reseña.
- `robots.txt` abierto a Google, Bing y a los rastreadores de asistentes de IA (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…).
- `/llms.txt` con un resumen de la marca para asistentes de IA.
- Fuentes autoalojadas y página estática (buenos Core Web Vitals).

### Variable de entorno opcional

`NEXT_PUBLIC_SITE_URL` — dominio definitivo (p. ej. `https://syntaxworld.dev`). Si no se define, se usa el dominio de producción de Vercel.

## Analíticas

Vercel Web Analytics y Speed Insights ya están integrados. Actívalos en el proyecto de Vercel (pestaña *Analytics*).
Eventos de conversión: `Abrir chat`, `Abrir agenda`, `Servicio elegido`, `Llamada agendada`, `Cambiar idioma`.
