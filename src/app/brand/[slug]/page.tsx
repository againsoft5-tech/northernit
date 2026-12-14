import { notFound } from "next/navigation";
import { Catalog } from "@/components/Catalog";
import { brands } from "@/lib/data";
export function generateStaticParams() { return brands.map((b) => ({ slug: b.toLowerCase() })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = brands.find((x) => x.toLowerCase() === slug);
  if (!b) notFound();
  return <Catalog title={`${b} laptops`} brand={slug} intro={`Official ${b} stock with brand warranty.`} />;
}
