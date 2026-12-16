import { ogFor } from "@/lib/og";
import { serviceParams } from "@/components/pages";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Syntax World";
export const dynamicParams = false;
export function generateStaticParams() { return serviceParams("en"); }
export default async function Image({ params }: { params: Promise<{ slug: string }> }) { return ogFor("en", "service", (await params).slug); }
