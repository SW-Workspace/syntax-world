import { ogFor } from "@/lib/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Syntax World";
export default function Image() { return ogFor("es", "blog"); }
