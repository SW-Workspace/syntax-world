import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { fontVars } from "@/components/fonts";
import "@/content/page.css";
import "@/content/chat.css";

export default function RootShell({ lang, children }: { lang: "es" | "en"; children: React.ReactNode }) {
  return (
    <html lang={lang} className={fontVars}>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
