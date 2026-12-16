import { ogFor } from "@/lib/og";
import { projectParams } from "@/components/pages";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Syntax World";
export const dynamicParams = false;
export function generateStaticParams() { return projectParams(); }
export default async function Image({ params }: { params: Promise<{ slug: string }> }) { return ogFor("en", "project", (await params).slug); }
