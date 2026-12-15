import localFont from "next/font/local";

// Self-hosted fonts (no third-party requests, better Core Web Vitals)
export const display = localFont({ variable: "--f-display", display: "swap", fallback: ["system-ui", "sans-serif"], src: [
  { path: "../fonts/bricolage-grotesque-latin-500-normal.woff2", weight: "500" },
  { path: "../fonts/bricolage-grotesque-latin-600-normal.woff2", weight: "600" },
  { path: "../fonts/bricolage-grotesque-latin-700-normal.woff2", weight: "700" },
  { path: "../fonts/bricolage-grotesque-latin-800-normal.woff2", weight: "800" },
] });
export const body = localFont({ variable: "--f-body", display: "swap", fallback: ["system-ui", "sans-serif"], src: [
  { path: "../fonts/dm-sans-latin-400-normal.woff2", weight: "400" },
  { path: "../fonts/dm-sans-latin-500-normal.woff2", weight: "500" },
  { path: "../fonts/dm-sans-latin-700-normal.woff2", weight: "700" },
] });
export const mono = localFont({ variable: "--f-mono", display: "swap", fallback: ["ui-monospace", "monospace"], src: [
  { path: "../fonts/jetbrains-mono-latin-400-normal.woff2", weight: "400" },
  { path: "../fonts/jetbrains-mono-latin-500-normal.woff2", weight: "500" },
] });
export const hand = localFont({ variable: "--f-hand", display: "swap", fallback: ["cursive"], src: [
  { path: "../fonts/caveat-latin-600-normal.woff2", weight: "600" },
] });
export const fontVars = [display.variable, body.variable, mono.variable, hand.variable].join(" ");
