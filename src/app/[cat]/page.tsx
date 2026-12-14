import { notFound } from "next/navigation";
import { Catalog } from "@/components/Catalog";
import { categories } from "@/lib/data";

const intros: Record<string, string> = {
  "gaming-laptops": "Dedicated RTX graphics and 144Hz-plus panels. We list the real GPU wattage-class and display refresh, not just the name.",
  "student-laptops": "Light, affordable and good for four years of classes. 16 GB models are marked so you can see which ones will last.",
  "freelancer-laptops": "More memory, better screens and fast storage for design, editing and development work.",
  "business-laptops": "Pro operating systems, fingerprint readers and build quality for the office.",
  ultrabooks: "Thin, light and premium. Under 1.4 kg and made to be carried everywhere.",
};
export function generateStaticParams() { return categories.filter((c) => c.slug !== "all-laptops").map((c) => ({ cat: c.slug })); }
export default async function Page({ params }: { params: Promise<{ cat: string }> }) {
  const { cat } = await params;
  const c = categories.find((x) => x.slug === cat && x.slug !== "all-laptops");
  if (!c) notFound();
  return <Catalog title={c.title} use={c.filter.uses} intro={intros[c.slug]} />;
}
