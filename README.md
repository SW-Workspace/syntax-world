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
| `src/lib/site.ts` | Datos de marca, equipo, proyectos, servicios y textos SEO |
| `src/content/blog.tsx` | Artículos del blog (`/blog`, `/en/blog`) |
| `src/content/services.ts` | Páginas de servicio (`/servicios/…`, `/en/services/…`) |
| `src/components/pages.tsx` | Páginas de blog, proyecto (`/proyectos/…`, `/en/projects/…`) y equipo (`/equipo/…`, `/en/team/…`) |
| `src/components/JsonLd.tsx` | Datos estructurados (Organization, Person, FAQPage, servicios) |
| `src/app/sitemap.ts`, `robots.ts`, `manifest.ts`, `llms.txt` | SEO y visibilidad en buscadores con IA |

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
