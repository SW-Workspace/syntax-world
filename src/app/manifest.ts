import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Syntax World",
    short_name: "Syntax World",
    description: "Webs, apps, bots, automatización, IA, auditorías, diseño y clases.",
    start_url: "/",
    display: "standalone",
    background_color: "#07060C",
    theme_color: "#07060C",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
