import { llmsTxt, txt } from "@/lib/llms";
export const dynamic = "force-static";
export function GET() { return txt(llmsTxt(false)); }
