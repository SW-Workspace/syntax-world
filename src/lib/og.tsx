import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { PROJECTS, TEAM, type Lang } from "@/lib/site";
import { POSTS } from "@/content/blog";
import { SERVICES } from "@/content/services";

// Social preview images (Open Graph / X / WhatsApp / LinkedIn), one per page, rendered at build time.
const file = (p: string) => readFile(join(process.cwd(), p));
const dataUri = async (p: string, type: string) => `data:${type};base64,${(await file(p)).toString("base64")}`;

const TAG = {
  es: { blog: "Blog", post: "Guía", project: "Caso de estudio", team: "Equipo", service: "Servicio", line: "Precio cerrado por escrito · Respuesta el mismo día",
    blogTitle: "Aprende a vender más con tu web, tus apps y tus bots" },
  en: { blog: "Blog", post: "Guide", project: "Case study", team: "Team", service: "Service", line: "Fixed written price · Same-day replies",
    blogTitle: "Sell more with your website, apps and bots" },
};

type Kind = "blog" | "post" | "project" | "team" | "service";

export async function ogFor(lang: Lang, kind: Kind, slug = "") {
  const t = TAG[lang];
  let title = t.blogTitle, image: string | undefined, round = false;
  if (kind === "post") title = POSTS[lang].find(p => p.slug === slug)!.title;
  if (kind === "service") title = SERVICES.find(s => s[lang].slug === slug)![lang].title;
  if (kind === "project") { const p = PROJECTS.find(p => p.slug === slug)!; title = `${p.name}: ${p.kind[lang]}`; image = p.image; }
  if (kind === "team") { const m = TEAM.find(m => m.slug === slug)!; title = `${m.name}, ${m.role[lang]}`; image = m.image; round = true; }

  const [display, body, mono, logo, photo] = await Promise.all([
    file("src/fonts/og-bricolage-700.ttf"), file("src/fonts/og-dm-sans-500.ttf"), file("src/fonts/og-jetbrains-mono-500.ttf"),
    dataUri("public/brand/logo-mark.svg", "image/svg+xml"), image ? dataUri(`public${image}`, "image/jpeg") : undefined,
  ]);
  const size = title.length > 70 ? 58 : title.length > 44 ? 66 : 78;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#07060c", color: "#fff", fontFamily: "DM Sans" }}>
        <div style={{ position: "absolute", left: -160, top: -220, width: 760, height: 760, borderRadius: 760, background: "radial-gradient(circle, rgba(255,61,138,.34) 0%, rgba(255,61,138,0) 70%)" }} />
        <div style={{ position: "absolute", right: -200, top: -120, width: 760, height: 760, borderRadius: 760, background: "radial-gradient(circle, rgba(124,77,255,.32) 0%, rgba(124,77,255,0) 70%)" }} />
        <div style={{ position: "absolute", left: 380, bottom: -380, width: 760, height: 760, borderRadius: 760, background: "radial-gradient(circle, rgba(34,224,224,.18) 0%, rgba(34,224,224,0) 70%)" }} />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "60px 72px 64px", width: photo ? 760 : "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} width={48} height={48} alt="" />
            <span style={{ fontFamily: "Bricolage", fontSize: 32, letterSpacing: -0.5 }}>Syntax World</span>
            <span style={{ marginLeft: 12, padding: "8px 18px", borderRadius: 999, background: "#ff3d8a", color: "#07060c", fontFamily: "JetBrains Mono", fontSize: 20, textTransform: "uppercase", letterSpacing: 1 }}>{t[kind]}</span>
          </div>
          <div style={{ display: "flex", fontFamily: "Bricolage", fontSize: size, lineHeight: 1.04, letterSpacing: -2.5 }}>{title}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <span style={{ fontSize: photo ? 22 : 26, color: "#c7c4d2" }}>{t.line}</span>
            <span style={{ fontFamily: "JetBrains Mono", fontSize: 22, color: "#22e0e0" }}>syntaxworld.site</span>
          </div>
        </div>

        {photo && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1, paddingRight: 64 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo} alt="" width={round ? 340 : 400} height={round ? 340 : 250}
              style={{ objectFit: "cover", borderRadius: round ? 340 : 20, border: "2px solid rgba(255,255,255,.18)", ...(round ? {} : { transform: "rotate(3deg)" }) }} />
          </div>
        )}
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 10, background: "linear-gradient(90deg, #ff3d8a, #7c4dff, #22e0e0)" }} />
      </div>
    ),
    {
      width: 1200, height: 630,
      fonts: [
        { name: "Bricolage", data: display, weight: 700 },
        { name: "DM Sans", data: body, weight: 500 },
        { name: "JetBrains Mono", data: mono, weight: 500 },
      ],
    },
  );
}
