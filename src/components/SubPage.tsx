import Link from "next/link";
import Image from "next/image";
import SiteClient from "@/components/SiteClient";
import { Ld } from "@/components/JsonLd";
import { BRAND, SITE_URL, TESTIMONIAL, href, type Lang } from "@/lib/site";
import { SERVICES } from "@/content/services";

const UI = {
  es: { home: "Inicio", review: "Revisión gratis", services: "Servicios", work: "Proyectos", team: "Equipo", book: "Agendar llamada", switch: "EN",
    offer: "¿Tu producto está hecho con IA? Revisamos su seguridad en vivo: 30 min, gratis.", offerGo: "Ver la revisión básica →",
    checks: ["Precio cerrado por escrito", "Respuesta el mismo día", "Hablas con quien lo construye"], note: "30 min, gratis y sin compromiso",
    proof: "Lo que dicen nuestros clientes", proofBy: "Clienta de Mineavatar", proofWhat: "Plataforma de skins para Minecraft",
    ctaH: "Cuéntanos tu idea. Te decimos cómo la haríamos, gratis.", ctaP: "En una llamada de 30 minutos te damos un plan honesto. Después recibes alcance, plazo y precio cerrado por escrito.",
    cta: "Agenda tu llamada gratis", ctaNote: "te leemos hoy mismo, prometido" },
  en: { home: "Home", review: "Free review", services: "Services", work: "Work", team: "Team", book: "Book a call", switch: "ES",
    offer: "Built your product with AI? We review its security live: 30 min, free.", offerGo: "See the basic review →",
    checks: ["Fixed price, in writing", "Same-day replies", "Talk to whoever builds it"], note: "30 min, free, no strings attached",
    proof: "What our clients say", proofBy: "Mineavatar client", proofWhat: "Minecraft skin platform",
    ctaH: "Tell us your idea. We'll tell you how we'd build it, free.", ctaP: "On a 30-minute call we give you an honest plan. Then you get scope, timeline and a fixed price in writing.",
    cta: "Book your free call", ctaNote: "we'll read it today, promise" },
};

const Check = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="7" stroke="#22e0e0" strokeWidth="1.4" /><path d="M5 8.2l2 2 4-4.2" stroke="#22e0e0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

// Handwritten note with a hand-drawn arrow, drawn in by motion.js like on the landing.
export function HandNote({ children, up }: { children: React.ReactNode; up?: boolean }) {
  return (
    <div className={up ? "sp-note sp-note-up" : "sp-note"}>
      {up
        ? <svg data-draw="1" width="46" height="40" viewBox="0 0 46 40" fill="none" aria-hidden="true"><path d="M40 36 C 30 30, 14 26, 8 8" stroke="#ff8fbf" strokeWidth="2" strokeLinecap="round" /><path d="M2 14 L8 6 L15 12" stroke="#ff8fbf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        : <svg data-draw="1" width="54" height="34" viewBox="0 0 54 34" fill="none" aria-hidden="true"><path d="M2 8 C 18 2, 38 6, 48 26" stroke="#ff8fbf" strokeWidth="2" strokeLinecap="round" /><path d="M40 22 L48 28 L52 18" stroke="#ff8fbf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
      <span data-hand="1">{children}</span>
    </div>
  );
}

// The landing's `git log` terminal (played by motion.js): types the command, then each commit lands in order.
const GIT_COLORS = ["#22e0e0", "#8fd0ff", "#a98bff", "#d96bd8", "#ff3d8a"];
const shortHash = (s: string) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7); };
export function GitLog({ lang, items, cmd = "git log --oneline" }: { lang: Lang; items: string[]; cmd?: string }) {
  return (
    <div data-gitlog="1" className="sp-git">
      <div className="sp-git-top">
        <span><span className="sp-pink">$</span> <span data-cmd="1">{cmd}</span><span data-caret="1" aria-hidden="true" className="sp-caret" /></span>
        <span data-headbadge="1" className="sp-git-badge">HEAD → {lang === "es" ? "tu-proyecto" : "your-project"}</span>
      </div>
      <div className="sp-git-body">
        <div className="sp-git-rail" />
        <div data-gitline="1" className="sp-git-rail sp-git-line" />
        {items.map((m, i) => (
          <div key={m} data-commit="1" className="sp-git-commit">
            <span data-dot="1" className="sp-git-dot" style={{ borderColor: GIT_COLORS[i % 5], background: i === items.length - 1 ? GIT_COLORS[i % 5] : undefined }} />
            <div className="sp-git-hash" style={{ color: GIT_COLORS[i % 5] }}><span data-hash="1">{shortHash(m)}</span> <span>feat</span></div>
            <div data-msg="1" className="sp-git-msg">{m}</div>
          </div>
        ))}
      </div>
      <div data-prompt="1" className="sp-git-prompt"><span className="sp-cyan">➜</span><span>syntax-world</span><span className="sp-violet">git:(<span className="sp-pink">main</span>)</span><span aria-hidden="true" className="sp-caret sp-caret-on" /></div>
    </div>
  );
}

// Page hero: animated glow, staggered intro, optional call to action with the "30 min" note and trust checks.
export function Hero({ lang, kicker, title, nameFx, lead, action, cta, secondary, side, children }: {
  lang: Lang; kicker?: React.ReactNode; title: string; nameFx?: string; lead?: string; action?: string; cta?: string; secondary?: React.ReactNode; side?: React.ReactNode; children?: React.ReactNode;
}) {
  const t = UI[lang];
  return (
    <section id="top" className={side ? "sp-hero sp-hero-side" : "sp-hero"}>
      <div className="sp-glow" aria-hidden="true" />
      <div>
        {kicker && <p className="sp-kicker" data-hero="1">{kicker}</p>}
        <h1 className="sp-h1" data-hero="1" data-name={nameFx}>{title}</h1>
        {lead && <p className="sp-lead" data-hero="1">{lead}</p>}
        {children}
        {action && (
          <>
            <div className="sp-actions" data-hero="1">
              <button type="button" data-action={action} className="sp-btn">{cta ?? t.cta}</button>
              {secondary}
            </div>
            <HandNote up>{t.note}</HandNote>
            <ul className="sp-checks" data-hero="1">{t.checks.map(c => <li key={c}><Check />{c}</li>)}</ul>
          </>
        )}
      </div>
      {side && <div className="sp-hero-media" data-hero="1">{side}</div>}
    </section>
  );
}

// Shared frame for blog, service, project and team pages: header, breadcrumbs (+ BreadcrumbList), social proof,
// call to action (`action` opens the booking chat with a service already chosen), footer and the booking chat.
// `accent` and `email` personalise team profiles: the member's colour and their own address in the call to action.
// Every page but the audit's own carries a strip pointing to the lead offer (the free basic security review).
export default function SubPage({ lang, crumbs, alt, wide, action = "openBooking", cta, ctaTitle, ctaText, accent, email = BRAND.email, children }: {
  lang: Lang; crumbs: [name: string, path: string][]; alt: string; wide?: boolean; action?: string; cta?: string; ctaTitle?: string; ctaText?: string; accent?: string; email?: string; children: React.ReactNode;
}) {
  const t = UI[lang], home = href(lang);
  const audit = SERVICES.find(s => s.action === "bookAudit")!;
  const trail: [string, string][] = [[t.home, home], ...crumbs];
  return (
    <div data-l={lang} className={accent ? "sp sp-member" : "sp"} style={accent ? ({ "--acc": accent } as React.CSSProperties) : undefined}>
      <div data-scrollbar="1" className="sp-progress" />
      <div data-cur-ring="1" className="sp-cursor" />
      <Ld data={{ "@type": "BreadcrumbList", itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE_URL + path })) }} />

      <header className="sp-head">
        <Link href={home} className="sp-logo">
          <Image src="/brand/logo-mark.svg" width={26} height={26} alt="" />
          <span>{BRAND.name}</span>
        </Link>
        <nav className="sp-nav" aria-label={lang === "es" ? "Principal" : "Main"}>
          <Link href={`${home}#revision`}>{t.review}</Link>
          <Link href={`${home}#servicios`}>{t.services}</Link>
          <Link href={`${home}#proyectos`}>{t.work}</Link>
          <Link href={`${home}#equipo`}>{t.team}</Link>
          <Link href={href(lang, "blog")}>Blog</Link>
        </nav>
        <div className="sp-head-actions">
          <Link href={alt} hrefLang={lang === "es" ? "en" : "es"} className="sp-pill" aria-label={lang === "es" ? "English version" : "Versión en español"}>{t.switch}</Link>
          <button type="button" data-action={action} className="sp-pill sp-pill-light">{t.book}</button>
        </div>
      </header>

      {action !== audit.action && (
        <Link href={href(lang, "service", audit[lang].slug)} className="sp-offer">
          <span>{t.offer}</span> <strong>{t.offerGo}</strong>
        </Link>
      )}

      <main className={wide ? "sp-main sp-wide" : "sp-main"}>
        <nav aria-label="Breadcrumb" className="sp-crumbs">
          {trail.map(([name, path], i) => i < trail.length - 1
            ? <span key={path}><Link href={path}>{name}</Link> /</span>
            : <span key={path} aria-current="page">{name}</span>)}
        </nav>
        {children}

        <section className="sp-proof" aria-label={t.proof}>
          <p className="sp-kicker" data-rise="1">{t.proof}</p>
          <blockquote><span data-fill="1" className="sp-fill">{TESTIMONIAL[lang]}</span></blockquote>
          <div className="sp-proof-by" data-rise="1">
            <span aria-hidden="true">M</span>
            <div><strong>{t.proofBy}</strong><br />{t.proofWhat}</div>
          </div>
        </section>

        <aside className="sp-box" data-rise="1">
          <h2>{ctaTitle ?? t.ctaH}</h2>
          <p>{ctaText ?? t.ctaP}</p>
          <div className="sp-actions">
            <button type="button" data-action={action} className="sp-btn">{cta ?? t.cta}</button>
            <a href={`mailto:${email}`} className="sp-ghost">{email}</a>
          </div>
          <HandNote>{t.ctaNote}</HandNote>
        </aside>
      </main>

      <footer className="sp-foot">
        <nav aria-label={t.services} className="sp-foot-services">
          {SERVICES.map(s => <Link key={s.action} href={href(lang, "service", s[lang].slug)}>{s[lang].name}</Link>)}
        </nav>
        <span>© {new Date().getFullYear()} {BRAND.name}</span>
        <nav aria-label="Footer" className="sp-social">
          <Link href={href(lang, "blog")}>Blog</Link>
          {BRAND.sameAs.map(u => <a key={u} href={u} target="_blank" rel="noopener">{new URL(u).hostname.replace(/^www\.|\.com$|\.gg$/g, "")}</a>)}
          <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
        </nav>
      </footer>
      <SiteClient initialLang={lang} />
    </div>
  );
}
