import { MemberPage, memberMeta, memberParams } from "@/components/pages";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return memberParams(); }
export async function generateMetadata({ params }: P) { return memberMeta("en", (await params).slug); }
export default async function Page({ params }: P) { return <MemberPage lang="en" slug={(await params).slug} />; }
