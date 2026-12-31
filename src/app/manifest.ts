import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Syntax World",
    short_name: "Syntax World",
    description: "Auditorías de seguridad para webs y apps hechas con IA. También webs, apps, bots y automatización.",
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
