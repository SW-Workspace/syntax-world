import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import SubPage, { GitLog, Hero } from "@/components/SubPage";
import { Ld, ORG_REF, personId } from "@/components/JsonLd";
import { PROJECTS, SITE_URL, TEAM, href, type Lang, type Project } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { POSTS } from "@/content/blog";
import { SERVICES } from "@/content/services";

const other = (lang: Lang): Lang => (lang === "es" ? "en" : "es");
const fmtDate = (lang: Lang, d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString(lang === "es" ? "es-ES" : "en-US", { day: "numeric", month: "long", year: "numeric" });
const findPost = (lang: Lang, slug: string) => POSTS[lang].find(p => p.slug === slug) ?? notFound();
const findProject = (slug: string) => PROJECTS.find(p => p.slug === slug) ?? notFound();
const findMember = (slug: string) => TEAM.find(p => p.slug === slug) ?? notFound();
const findService = (lang: Lang, slug: string) => SERVICES.find(s => s[lang].slug === slug) ?? notFound();
const postAlt = (lang: Lang, slug: string) => { const a = findPost(lang, slug).alt; return a ? href(other(lang), "blog", a) : undefined; };

// Meta descriptions: whole sentences that fit in what Google shows (~160 characters).
function clip(text: string, max = 160) {
  let out = "";
  for (const s of text.split(/(?<=\.)\s+/)) { if ((out + " " + s).trim().length > max) break; out = (out + " " + s).trim(); }
  return out || text.slice(0, max);
}

const H2 = ({ id, children }: { id?: string; children: React.ReactNode }) => <h2 id={id} className="sp-h2" data-rise="1">{children}</h2>;
const Tick = () => <svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="7" stroke="#22e0e0" strokeWidth="1.3" /><path d="M5 8.2l2 2 4-4.2" stroke="#22e0e0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;

function ProjectCards({ lang, list }: { lang: Lang; list: Project[] }) {
  return (
    <ul className="sp-grid sp-grid-2" data-stagger="1">
      {list.map(p => (
        <li key={p.slug}>
          <Link href={href(lang, "project", p.slug)} className="sp-card sp-card-media">
            <Image src={p.image} width={1200} height={750} alt={lang === "es" ? `Captura del sitio de ${p.name}` : `Screenshot of the ${p.name} site`} sizes="(max-width: 700px) 100vw, 540px" />
            <span className="sp-card-body"><small>{p.kind[lang]}</small><strong>{p.name}</strong><span>{p.summary[lang]}</span></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ---------- blog index ---------- */
const BLOG = {
  es: { title: "Blog: desarrollo web, apps, bots y automatización", description: "Guías claras sobre páginas web, apps, bots de WhatsApp, automatización e inteligencia artificial para negocios, escritas por el equipo de Syntax World.",
    h1: "Aprende a vender más con tu web, tus apps y tus bots.", lead: "Guías claras y sin tecnicismos, escritas por el equipo que construye todo esto cada día. Para que decidas mejor, gastes menos y no te vendan humo.", read: "Leer guía →" },
  en: { title: "Blog: web development, apps, bots & automation", description: "Clear guides on websites, apps, WhatsApp bots, automation and AI for businesses, written by the Syntax World team.",
    h1: "Sell more with your website, apps and bots.", lead: "Clear, jargon-free guides written by the team that builds this every day. So you decide better, spend less and never get sold smoke.", read: "Read guide →" },
};
export const blogMeta = (lang: Lang) => pageMeta(lang, { title: BLOG[lang].title, description: BLOG[lang].description, path: href(lang, "blog"), alt: href(other(lang), "blog") });

export function BlogIndex({ lang }: { lang: Lang }) {
  const t = BLOG[lang];
  return (
    <SubPage lang={lang} wide crumbs={[["Blog", href(lang, "blog")]]} alt={href(other(lang), "blog")}>
      <Hero lang={lang} kicker="Blog" title={t.h1} lead={t.lead} side={<GitLog lang={lang} cmd="git log --oneline blog/" items={POSTS[lang].slice(0, 4).map(p => p.title)} />} />
      <ul className="sp-grid sp-grid-2" data-stagger="1">
        {POSTS[lang].map(p => (
          <li key={p.slug}>
            <Link href={href(lang, "blog", p.slug)} className="sp-card">
              <small><time dateTime={p.date}>{fmtDate(lang, p.date)}</time></small>
              <strong>{p.title}</strong>
              <span>{p.description}</span>
              <em>{t.read}</em>
            </Link>
          </li>
        ))}
      </ul>
    </SubPage>
  );
}

/* ---------- blog post ---------- */
const POST = { es: { kicker: "Guía", tldr: "En resumen", cta: "¿Prefieres que lo hagamos nosotros?" }, en: { kicker: "Guide", tldr: "In short", cta: "Rather have us build it?" } };
export const postParams = (lang: Lang) => POSTS[lang].map(p => ({ slug: p.slug }));
export function postMeta(lang: Lang, slug: string) {
  const p = findPost(lang, slug);
  return pageMeta(lang, { title: p.title, description: p.description, path: href(lang, "blog", slug), alt: postAlt(lang, slug), published: p.date, modified: p.updated });
}

export function PostPage({ lang, slug }: { lang: Lang; slug: string }) {
  const p = findPost(lang, slug), a = findMember(p.author), t = POST[lang];
  const url = SITE_URL + href(lang, "blog", slug);
  return (
    <SubPage lang={lang} ctaTitle={t.cta} crumbs={[["Blog", href(lang, "blog")], [p.title, href(lang, "blog", slug)]]} alt={postAlt(lang, slug) ?? href(other(lang), "blog")}>
      <Ld data={{
        "@type": "BlogPosting", "@id": `${url}#article`, mainEntityOfPage: url, headline: p.title, description: p.description, abstract: p.summary.join(" "),
        datePublished: p.date, dateModified: p.updated ?? p.date, inLanguage: lang, image: `${SITE_URL}/brand/og-image.png`,
        author: { "@type": "Person", "@id": personId(a.slug), name: a.name, url: SITE_URL + href(lang, "team", a.slug) },
        publisher: ORG_REF,
      }} />
      <article>
        <Hero lang={lang} kicker={t.kicker} title={p.title} lead={p.description}>
          <div className="sp-meta" data-hero="1">
            <Image src={a.image} width={40} height={40} alt="" />
            <span><Link href={href(lang, "team", a.slug)}>{a.name}</Link> · <time dateTime={p.date}>{fmtDate(lang, p.date)}</time></span>
          </div>
        </Hero>
        <aside className="sp-tldr" data-rise="1">
          <h2>{t.tldr}</h2>
          <ul>{p.summary.map(x => <li key={x}>{x}</li>)}</ul>
        </aside>
        <div className="prose" data-stagger="1">{p.body}</div>
      </article>
    </SubPage>
  );
}

/* ---------- project (case study) ---------- */
const PJ = {
  es: { label: "Caso de estudio", story: "El proyecto", built: "Qué construimos", stack: "Tecnologías", more: "Más proyectos", cta: (n: string) => `¿Quieres un proyecto como ${n}?` },
  en: { label: "Case study", story: "The project", built: "What we built", stack: "Tech stack", more: "More projects", cta: (n: string) => `Want a project like ${n}?` },
};
export const projectParams = () => PROJECTS.map(p => ({ slug: p.slug }));
export function projectMeta(lang: Lang, slug: string) {
  const p = findProject(slug);
  return pageMeta(lang, { title: `${p.name}: ${p.kind[lang].toLowerCase()}`, description: p.summary[lang], path: href(lang, "project", slug), alt: href(other(lang), "project", slug) });
}

export function ProjectPage({ lang, slug }: { lang: Lang; slug: string }) {
  const p = findProject(slug), t = PJ[lang];
  const url = SITE_URL + href(lang, "project", slug);
  const shot = <Image src={p.image} width={1200} height={750} alt={lang === "es" ? `Captura del sitio de ${p.name}` : `Screenshot of the ${p.name} site`} className="sp-shot" priority sizes="(max-width: 900px) 100vw, 560px" />;
  return (
    <SubPage lang={lang} wide action="bookWeb" ctaTitle={t.cta(p.name)} crumbs={[[lang === "es" ? "Proyectos" : "Work", `${href(lang)}#proyectos`], [p.name, href(lang, "project", slug)]]} alt={href(other(lang), "project", slug)}>
      <Ld data={{ "@type": "CreativeWork", "@id": `${url}#work`, url, name: p.name, description: p.summary[lang], image: SITE_URL + p.image, inLanguage: lang, creator: ORG_REF, keywords: p.stack.join(", ") || undefined }} />
      <Hero lang={lang} kicker={`${t.label} · ${p.kind[lang]}`} title={p.name} lead={p.summary[lang]} action="bookWeb" side={shot} />
      <section className="sp-narrow">
        <H2>{t.story}</H2>
        <div className="prose" data-stagger="1">{p.body[lang].map(x => <p key={x}>{x}</p>)}</div>
        {p.features && <><H2>{t.built}</H2><ul className="sp-grid sp-ticks" data-stagger="1">{p.features[lang].map(f => <li key={f}><Tick />{f}</li>)}</ul></>}
        {p.stack.length > 0 && <><H2>{t.stack}</H2><ul className="sp-tags" data-stagger="1">{p.stack.map(s => <li key={s}>{s}</li>)}</ul></>}
      </section>
      <H2>{t.more}</H2>
      <ProjectCards lang={lang} list={PROJECTS.filter(x => x.slug !== slug)} />
    </SubPage>
  );
}

/* ---------- team member ---------- */
const TM = { es: { articles: "Artículos", cta: (n: string) => `Trabaja con ${n} y el resto del equipo.` }, en: { articles: "Articles", cta: (n: string) => `Work with ${n} and the rest of the team.` } };
export const memberParams = () => TEAM.map(p => ({ slug: p.slug }));
export function memberMeta(lang: Lang, slug: string) {
  const m = findMember(slug);
  return pageMeta(lang, { title: `${m.name} (@${m.alias}), ${m.role[lang]}`, description: clip(m.bio[lang]), path: href(lang, "team", slug), alt: href(other(lang), "team", slug) });
}

export function MemberPage({ lang, slug }: { lang: Lang; slug: string }) {
  const m = findMember(slug), posts = POSTS[lang].filter(p => p.author === slug), t = TM[lang];
  const url = SITE_URL + href(lang, "team", slug);
  const photo = <Image src={m.image} width={800} height={800} alt={m.name} className="sp-portrait" priority sizes="(max-width: 900px) 100vw, 420px" />;
  return (
    <SubPage lang={lang} wide ctaTitle={t.cta(m.name.split(" ")[0])} crumbs={[[lang === "es" ? "Equipo" : "Team", `${href(lang)}#equipo`], [m.name, href(lang, "team", slug)]]} alt={href(other(lang), "team", slug)}>
      <Ld data={{
        "@type": "ProfilePage", "@id": `${url}#page`, url, inLanguage: lang,
        mainEntity: { "@type": "Person", "@id": personId(m.slug), name: m.name, alternateName: m.alias, jobTitle: m.role[lang], description: m.bio[lang], image: SITE_URL + m.image, url, sameAs: m.sameAs, worksFor: ORG_REF },
      }} />
      <Hero lang={lang} kicker={<><span className="sp-alias">@{m.alias}</span> · {m.role[lang]}</>} title={m.name} lead={m.bio[lang]} action="openBooking" side={photo}>
        <div className="sp-links" data-hero="1">{m.sameAs.map(u => <a key={u} href={u} target="_blank" rel="noopener me" className="sp-pill">{new URL(u).hostname.replace(/^www\./, "")}</a>)}</div>
      </Hero>
      {posts.length > 0 && (
        <>
          <H2>{t.articles}</H2>
          <ul className="sp-grid sp-grid-2" data-stagger="1">{posts.map(p => <li key={p.slug}><Link href={href(lang, "blog", p.slug)} className="sp-card"><strong>{p.title}</strong><span>{p.description}</span></Link></li>)}</ul>
        </>
      )}
    </SubPage>
  );
}

/* ---------- service ---------- */
const SV = {
  es: { services: "Servicios", label: "Servicio", see: "Ver qué incluye ↓", includes: "Qué incluye", forWho: "Es para ti si…", how: "Cómo trabajamos", stack: "Con qué lo construimos",
    work: "Proyectos que ya entregamos", read: "Para leer antes de decidir", faq: "Preguntas frecuentes", more: "También te puede interesar",
    steps: [["Hablamos", "30 minutos, gratis. Nos cuentas qué necesitas y te decimos con honestidad cómo lo haríamos."],
      ["Propuesta cerrada", "Alcance, plazo y precio por escrito. Si algo cambia, lo hablamos antes de tocarlo."],
      ["Avances cada semana", "Algo que puedes abrir y revisar, sin esperar meses para ver resultados."],
      ["Entrega", "Te lo entregamos todo funcionando. Y respondemos el mismo día, siempre."]] },
  en: { services: "Services", label: "Service", see: "See what's included ↓", includes: "What's included", forWho: "It's for you if…", how: "How we work", stack: "What we build it with",
    work: "Projects we've shipped", read: "Worth reading before you decide", faq: "FAQ", more: "You might also need",
    steps: [["We talk", "30 minutes, free. You tell us what you need and we tell you honestly how we'd do it."],
      ["Fixed proposal", "Scope, timeline and price in writing. If anything changes, we talk before touching it."],
      ["Weekly progress", "Something you can open and review, no waiting months for results."],
      ["Delivery", "We hand everything over working. And we reply the same day, always."]] },
};
export const serviceParams = (lang: Lang) => SERVICES.map(s => ({ slug: s[lang].slug }));
export function serviceMeta(lang: Lang, slug: string) {
  const s = findService(lang, slug);
  return pageMeta(lang, { title: s[lang].title, description: s[lang].description, path: href(lang, "service", slug), alt: href(other(lang), "service", s[other(lang)].slug) });
}

export function ServicePage({ lang, slug }: { lang: Lang; slug: string }) {
  const s = findService(lang, slug), c = s[lang], t = SV[lang];
  const url = SITE_URL + href(lang, "service", slug);
  const projects = PROJECTS.filter(p => s.projects.includes(p.slug));
  const posts = POSTS[lang].filter(p => s.posts.includes(p.slug));
  return (
    <SubPage lang={lang} wide action={s.action} crumbs={[[t.services, `${href(lang)}#servicios`], [c.name, href(lang, "service", slug)]]} alt={href(other(lang), "service", s[other(lang)].slug)}>
      <Ld data={{ "@graph": [
        { "@type": "Service", "@id": `${url}#service`, url, name: c.name, serviceType: c.name, description: c.description, inLanguage: lang, provider: ORG_REF, areaServed: ["Latinoamérica", "España", "Worldwide"] },
        { "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: lang, mainEntity: c.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
      ] }} />
      <Hero lang={lang} kicker={t.label} title={c.title} lead={c.lead} action={s.action} secondary={<a href="#incluye" className="sp-ghost">{t.see}</a>} side={<GitLog lang={lang} items={c.includes.slice(0, 4)} />} />

      <H2 id="incluye">{t.includes}</H2>
      <ul className="sp-grid sp-ticks" data-stagger="1">{c.includes.map(x => <li key={x}><Tick />{x}</li>)}</ul>

      <H2>{t.forWho}</H2>
      <ul className="sp-grid sp-grid-3" data-stagger="1">{c.forWho.map((x, i) => <li key={x} className="sp-tile"><span className="sp-num">0{i + 1}</span>{x}</li>)}</ul>

      {!s.noProcess && (
        <>
          <H2>{t.how}</H2>
          <ol className="sp-grid sp-steps" data-stagger="1">{t.steps.map(([h, p], i) => <li key={h} className="sp-tile"><span className="sp-num">0{i + 1}</span><strong>{h}</strong>{p}</li>)}</ol>
        </>
      )}

      {s.stack.length > 0 && <><H2>{t.stack}</H2><ul className="sp-tags" data-stagger="1">{s.stack.map(x => <li key={x}>{x}</li>)}</ul></>}
      {projects.length > 0 && <><H2>{t.work}</H2><ProjectCards lang={lang} list={projects} /></>}
      {posts.length > 0 && <><H2>{t.read}</H2><ul className="sp-grid sp-grid-2" data-stagger="1">{posts.map(p => <li key={p.slug}><Link href={href(lang, "blog", p.slug)} className="sp-card"><strong>{p.title}</strong><span>{p.description}</span></Link></li>)}</ul></>}

      <H2>{t.faq}</H2>
      <div className="sp-faq" data-stagger="1">
        {c.faq.map(([q, a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}
      </div>

      <H2>{t.more}</H2>
      <ul className="sp-grid sp-grid-3" data-stagger="1">
        {SERVICES.filter(x => x !== s).map(x => <li key={x.action}><Link href={href(lang, "service", x[lang].slug)} className="sp-card"><strong>{x[lang].name}</strong><span>{x[lang].desc}</span></Link></li>)}
      </ul>
    </SubPage>
  );
}
