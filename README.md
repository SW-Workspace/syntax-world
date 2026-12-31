# Syntax World

Sitio web de [Syntax World](https://github.com/JunLovin): auditorías de seguridad para webs y apps hechas con IA, y también webs, apps, bots, automatización, diseño y clases.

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
| `src/lib/site.ts` | Datos de marca, equipo, proyectos, servicios y textos SEO |
| `src/content/blog.tsx` | Artículos del blog (`/blog`, `/en/blog`) |
| `src/content/services.ts` | Páginas de servicio (`/servicios/…`, `/en/services/…`) |
| `src/components/pages.tsx` | Páginas de blog, proyecto (`/proyectos/…`, `/en/projects/…`) y equipo (`/equipo/…`, `/en/team/…`) |
| `src/components/JsonLd.tsx` | Datos estructurados (Organization, Person, FAQPage, servicios) |
| `src/app/sitemap.ts`, `robots.ts`, `manifest.ts`, `llms.txt` | SEO y visibilidad en buscadores con IA |

## La oferta

La web gira en torno a una oferta, y sus condiciones son compromisos públicos:

- **Revisión básica de seguridad** (entrada): la llamada gratis de 30 min, en vivo con pantalla compartida. Máximo 5 por semana. En 48 h llega el resumen y el precio cerrado.
- **Auditoría de Lanzamiento Seguro** (de pago): desde 300 USD, en 7 días, con arreglos incluidos.
- **Triple garantía**: sin hallazgos no pagas, re-revisión gratis de cada arreglo y 30 días de cobertura tras el lanzamiento.

Si cambia un precio, un plazo, los cupos o una garantía, hay que cambiarlo en cuatro sitios: `src/content/services.ts` (el primer servicio), `src/content/markup.json` (portada), `src/content/faq.json` y `src/lib/chat-strings.js`. `src/lib/llms.ts` y `src/lib/site.ts` también los mencionan.

## SEO

- Metadatos completos por idioma, canonical y `hreflang` (es / en / x-default).
- Open Graph y Twitter Card con imagen de marca.
- JSON-LD: `Organization` + `ProfessionalService`, cada miembro como `Person`, catálogo de servicios, `FAQPage` y reseña.
- `robots.txt` abierto a Google, Bing y a los rastreadores de asistentes de IA (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…).
- `/llms.txt` con un resumen de la marca para asistentes de IA.
- Fuentes autoalojadas y página estática (buenos Core Web Vitals).

### Imágenes para redes (Open Graph)

Cada página tiene su propia imagen 1200×630 generada en el build (`src/lib/og.tsx` + un `opengraph-image.tsx` junto a cada página), con la tipografía de marca (`src/fonts/og-*.ttf`).

### Visibilidad en asistentes de IA

- `/llms.txt` (índice con enlaces) y `/llms-full.txt` (todo el contenido de servicios, proyectos, equipo, resúmenes del blog y FAQ), generados desde los mismos datos que la web (`src/lib/llms.ts`).
- Cada artículo empieza con un bloque «En resumen»: respuestas directas que los buscadores con IA citan.
- **IndexNow**: después de cada deploy, `npm run indexnow` avisa a Bing (fuente de ChatGPT Search y Copilot) y Yandex de todas las URLs del sitemap. La clave vive en `public/c7369ac3f3b5f764f8a6bef67ff36d34.txt`.

### Pruebas

Con Playwright CLI (la primera vez: `npx playwright-cli install-browser chromium`):

```bash
npm run build && PORT=3123 npm start   # en otra terminal
npm run audit
```

Recorre todas las URLs del sitemap en móvil, tablet y escritorio y lista cualquier problema (desbordes, SEO, Open Graph, JSON-LD, errores de consola, imágenes o enlaces rotos, animaciones que no terminan).

### Publicar un artículo

Añade un objeto al principio de `POSTS.es` (o `POSTS.en`) en `src/content/blog.tsx`: `slug`, `title`, `description` (≈150 caracteres, sale en Google), `summary` (3-4 frases con la respuesta directa), `date`, `author` (slug del equipo) y `body` en JSX. Si existe la traducción, pon su slug en `alt` en ambos. Sitemap, `llms.txt`, hreflang y datos estructurados se generan solos.

### Dominio

`NEXT_PUBLIC_SITE_URL` — solo para cambiar el dominio. Por defecto es `https://www.syntaxworld.site` (Vercel redirige `syntaxworld.site` a `www`; si algún día inviertes esa redirección, cambia también este valor).

## Analíticas

Vercel Web Analytics y Speed Insights ya están integrados. Actívalos en el proyecto de Vercel (pestaña *Analytics*).
Eventos de conversión: `Abrir chat`, `Abrir agenda`, `Servicio elegido`, `Llamada agendada`, `Cambiar idioma`.
