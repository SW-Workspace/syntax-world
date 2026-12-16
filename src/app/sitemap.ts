import type { MetadataRoute } from "next";
import { PROJECTS, SITE_URL, TEAM, href, type Lang } from "@/lib/site";
import { POSTS } from "@/content/blog";
import { SERVICES } from "@/content/services";

type Entry = MetadataRoute.Sitemap[number];
const both = (es: string, en: string, o: Partial<Entry> = {}): Entry[] => {
  const languages = { es: SITE_URL + es, en: SITE_URL + en };
  return [{ url: languages.es, alternates: { languages }, ...o }, { url: languages.en, alternates: { languages }, ...o }];
};

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const posts = (["es", "en"] as Lang[]).flatMap(lang => POSTS[lang].map((p): Entry => {
    const alt: Lang = lang === "es" ? "en" : "es";
    return {
      url: SITE_URL + href(lang, "blog", p.slug), lastModified: p.updated ?? p.date, changeFrequency: "monthly", priority: 0.7,
      alternates: p.alt ? { languages: { [lang]: SITE_URL + href(lang, "blog", p.slug), [alt]: SITE_URL + href(alt, "blog", p.alt) } } : undefined,
    };
  }));
  return [
    ...both("/", "/en", { lastModified: now, changeFrequency: "weekly", priority: 1 }),
    ...SERVICES.flatMap(s => both(href("es", "service", s.es.slug), href("en", "service", s.en.slug), { changeFrequency: "monthly", priority: 0.9 })),
    ...both(href("es", "blog"), href("en", "blog"), { lastModified: now, changeFrequency: "weekly", priority: 0.8 }),
    ...posts,
    ...PROJECTS.flatMap(p => both(href("es", "project", p.slug), href("en", "project", p.slug), { changeFrequency: "monthly", priority: 0.6 })),
    ...TEAM.flatMap(p => both(href("es", "team", p.slug), href("en", "team", p.slug), { changeFrequency: "monthly", priority: 0.5 })),
  ];
}
