import { ProjectPage, projectMeta, projectParams } from "@/components/pages";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return projectParams(); }
export async function generateMetadata({ params }: P) { return projectMeta("en", (await params).slug); }
export default async function Page({ params }: P) { return <ProjectPage lang="en" slug={(await params).slug} />; }
