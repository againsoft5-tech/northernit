import Link from "next/link";
import { notFound } from "next/navigation";
import { accessories, products } from "@/lib/data";
import { accessoryProduct } from "@/lib/accessory";
import { ProductView } from "@/components/ProductView";
import { AccessoryCard } from "@/components/AccessoryCard";
import { ProductCard } from "@/components/ProductCard";

export function generateStaticParams() { return accessories.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = accessories.find((x) => x.slug === slug);
  return { title: a ? `${a.name} price in Bangladesh` : "Not found" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = accessories.find((x) => x.slug === slug);
  if (!a) notFound();
  const same = accessories.filter((x) => x.id !== a.id && x.type === a.type);
  const more = accessories.filter((x) => x.id !== a.id && x.type !== a.type).sort((x, y) => Math.abs(x.price - a.price) - Math.abs(y.price - a.price));
  const related = [...same, ...more].slice(0, 4);
  const laptops = products.filter((p) => p.stock > 0).sort((x, y) => y.rating - x.rating).slice(0, 4);
  return (
    <>
      <nav aria-label="Breadcrumb" className="wrap pt-5 text-[13.5px] text-mute font-mono flex items-center gap-2 min-w-0">
        <Link href="/" className="hover:text-ink shrink-0">Home</Link><span aria-hidden className="shrink-0">/</span>
        <Link href="/accessories" className="hover:text-ink shrink-0">Accessories</Link><span aria-hidden className="shrink-0">/</span>
        <span aria-current="page" title={a.name} className="text-ink min-w-0 truncate">{a.name}</span>
      </nav>
      <ProductView p={accessoryProduct(a)} />
      <section className="wrap mt-20">
        <h2 className="font-display text-3xl font-bold mb-6">More accessories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">{related.map((r) => <AccessoryCard key={r.id} a={r} />)}</div>
      </section>
      <section className="wrap mt-16">
        <h2 className="font-display text-3xl font-bold mb-6">Pair it with a laptop</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">{laptops.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>
    </>
  );
}
