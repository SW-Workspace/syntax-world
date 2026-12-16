import { MemberPage, memberMeta, memberParams } from "@/components/pages";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return memberParams(); }
export async function generateMetadata({ params }: P) { return memberMeta("es", (await params).slug); }
export default async function Page({ params }: P) { return <MemberPage lang="es" slug={(await params).slug} />; }
