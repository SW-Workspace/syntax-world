import markup from "@/content/markup.json";
import SiteClient from "@/components/SiteClient";
import JsonLd from "@/components/JsonLd";
import type { Lang } from "@/lib/site";

// The page itself is server-rendered HTML (fully indexable); SiteClient adds the chat, language switch and motion.
export default function HomePage({ lang }: { lang: Lang }) {
  const html = (markup as { html: string }).html.replace("__LANG__", lang);
  return (
    <>
      <JsonLd lang={lang} />
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <SiteClient initialLang={lang} />
    </>
  );
}
