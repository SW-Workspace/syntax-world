import markup from "@/content/markup.json";
import SiteClient from "@/components/SiteClient";
import JsonLd from "@/components/JsonLd";
import type { Lang } from "@/lib/site";

// The markup holds both languages; serve only one per URL so / and /en are distinct, single-language pages for search engines.
function onlyLang(html: string, lang: Lang) {
  const other = lang === "es" ? "en" : "es";
  const open = new RegExp(`<(\\w+)[^>]*\\sdata-tb?="${other}"[^>]*>`, "g");
  let out = "", last = 0, m;
  while ((m = open.exec(html))) {
    const close = new RegExp(`<${m[1]}[\\s>]|</${m[1]}>`, "g");
    close.lastIndex = open.lastIndex;
    let depth = 1, t;
    while (depth && (t = close.exec(html))) depth += t[0][1] === "/" ? -1 : 1;
    if (depth) throw new Error(`markup.json: unclosed <${m[1]}> at ${m.index}`);
    out += html.slice(last, m.index);
    last = open.lastIndex = close.lastIndex;
  }
  out += html.slice(last);
  if (out.includes(`data-t="${other}"`)) throw new Error(`markup.json: "${other}" text left in the ${lang} page`);
  return out;
}

const PAGES = {
  es: onlyLang((markup as { html: string }).html.replace("__LANG__", "es"), "es"),
  en: onlyLang((markup as { html: string }).html.replace("__LANG__", "en"), "en"),
};

// The page itself is server-rendered HTML (fully indexable); SiteClient adds the chat, language switch and motion.
export default function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <JsonLd lang={lang} />
      <div dangerouslySetInnerHTML={{ __html: PAGES[lang] }} />
      <SiteClient initialLang={lang} />
    </>
  );
}
