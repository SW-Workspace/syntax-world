import { ServicePage, serviceMeta, serviceParams } from "@/components/pages";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return serviceParams("es"); }
export async function generateMetadata({ params }: P) { return serviceMeta("es", (await params).slug); }
export default async function Page({ params }: P) { return <ServicePage lang="es" slug={(await params).slug} />; }
