import RootShell from "@/components/RootShell";
import { buildMetadata } from "@/lib/meta";
export { viewport } from "@/lib/meta";
export const metadata = buildMetadata("es");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="es">{children}</RootShell>;
}
