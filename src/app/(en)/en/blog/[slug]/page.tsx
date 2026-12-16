import { PostPage, postMeta, postParams } from "@/components/pages";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return postParams("en"); }
export async function generateMetadata({ params }: P) { return postMeta("en", (await params).slug); }
export default async function Page({ params }: P) { return <PostPage lang="en" slug={(await params).slug} />; }
