import Link from "next/link";
import { notFound } from "next/navigation";
import { findProduct, products } from "@/lib/data";
import { ProductView } from "@/components/ProductView";
import { ProductCard } from "@/components/ProductCard";

export function generateStaticParams() { return products.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = findProduct(slug);
  return { title: p ? `${p.name} price in Bangladesh` : "Not found" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = findProduct(slug);
  if (!p) notFound();
  const related = products.filter((x) => x.id !== p.id && x.uses.some((u) => p.uses.includes(u))).sort((a, b) => Math.abs(a.price - p.price) - Math.abs(b.price - p.price)).slice(0, 4);
  return (
    <>
      <nav aria-label="Breadcrumb" className="wrap pt-5 text-[13.5px] text-mute font-mono flex items-center gap-2 min-w-0">
        <Link href="/" className="hover:text-ink shrink-0">Home</Link><span aria-hidden className="shrink-0">/</span>
        <Link href="/laptops" className="hover:text-ink shrink-0">Laptops</Link><span aria-hidden className="shrink-0">/</span>
        <Link href={`/brand/${p.brand.toLowerCase()}`} className="hover:text-ink shrink-0">{p.brand}</Link><span aria-hidden className="shrink-0">/</span>
        <span aria-current="page" title={p.name} className="text-ink min-w-0 truncate">{p.name}</span>
      </nav>
      <ProductView p={p} />
      <section className="wrap mt-20">
        <h2 className="font-display text-3xl font-bold mb-6">You might also look at</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">{related.map((r) => (<ProductCard key={r.id} p={r} />))}</div>
      </section>
    </>
  );
}
