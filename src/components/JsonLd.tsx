import { BRAND, FAQ, SITE_URL, TEAM, COPY, TESTIMONIAL, href, type Lang } from "@/lib/site";
import { SERVICES } from "@/content/services";

export const ORG_ID = `${SITE_URL}/#organization`;
export const ORG_REF = { "@type": "Organization", "@id": ORG_ID, name: BRAND.name, url: SITE_URL, logo: `${SITE_URL}${BRAND.logo}` };
export const personId = (slug: string) => `${SITE_URL}/#${slug}`;

export function Ld({ data }: { data: object }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

// Structured data so search engines and AI assistants understand who Syntax World is, what it offers and who is on the team.
export default function JsonLd({ lang }: { lang: Lang }) {
  const url = lang === "en" ? `${SITE_URL}/en` : SITE_URL;
  const orgId = ORG_ID;
  const graph = [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": orgId,
      name: BRAND.name,
      alternateName: ["Syntax World Workspace", "SyntaxWorld"],
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}${BRAND.logo}`, width: 1024, height: 1024 },
      image: `${SITE_URL}/brand/og-image.png`,
      description: COPY[lang].description,
      email: BRAND.email,
      foundingDate: BRAND.foundingDate,
      priceRange: "Desde 300 USD",
      currenciesAccepted: "USD",
      areaServed: [{ "@type": "Place", name: "Latinoamérica" }, { "@type": "Country", name: "España" }, { "@type": "Place", name: "Worldwide" }],
      knowsLanguage: ["es", "en"],
      knowsAbout: ["Auditoría de seguridad", "Seguridad de aplicaciones web", "Seguridad en productos hechos con IA", "Vibe coding", "Desarrollo web", "Next.js", "React", "Node.js", "Python", "PHP", "Swift", "Electron", "Three.js", "Bots de WhatsApp", "Bots de Discord", "Automatización", "Inteligencia artificial", "Análisis de datos", "Diseño UI/UX", "Auditoría de código", "Community management"],
      sameAs: BRAND.sameAs,
      founder: { "@id": personId("said-ruiz") },
      employee: TEAM.map(p => ({ "@id": personId(p.slug) })),
      contactPoint: { "@type": "ContactPoint", contactType: "sales", email: BRAND.email, availableLanguage: ["Spanish", "English"] },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: lang === "es" ? "Servicios de Syntax World" : "Syntax World services",
        itemListElement: SERVICES.map(s => ({
          "@type": "Offer",
          priceSpecification: { "@type": "PriceSpecification", minPrice: 300, priceCurrency: "USD" },
          itemOffered: { "@type": "Service", name: s[lang].name, description: s[lang].desc, url: SITE_URL + href(lang, "service", s[lang].slug), provider: { "@id": orgId } },
        })),
      },
      review: {
        "@type": "Review",
        reviewBody: TESTIMONIAL.es,
        author: { "@type": "Person", name: TESTIMONIAL.author },
        itemReviewed: { "@id": orgId },
      },
    },
    ...TEAM.map(p => ({
      "@type": "Person",
      "@id": personId(p.slug),
      name: p.name,
      url: `${SITE_URL}${href(lang, "team", p.slug)}`,
      alternateName: p.alias,
      jobTitle: p.role[lang],
      email: p.email,
      image: `${SITE_URL}${p.image}`,
      worksFor: { "@id": orgId },
      sameAs: p.sameAs,
    })),
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: BRAND.name,
      inLanguage: ["es", "en"],
      publisher: { "@id": orgId },
    },
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: COPY[lang].title,
      description: COPY[lang].description,
      inLanguage: lang,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": orgId },
      primaryImageOfPage: `${SITE_URL}/brand/og-image.png`,
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: lang,
      mainEntity: FAQ.map(f => ({ "@type": "Question", name: f.q[lang], acceptedAnswer: { "@type": "Answer", text: f.a[lang] } })),
    },
  ];
  return <Ld data={{ "@graph": graph }} />;
}
