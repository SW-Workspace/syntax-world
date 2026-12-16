import { PostPage, postMeta, postParams } from "@/components/pages";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return postParams("es"); }
export async function generateMetadata({ params }: P) { return postMeta("es", (await params).slug); }
export default async function Page({ params }: P) { return <PostPage lang="es" slug={(await params).slug} />; }
