import { ProductCard } from "@/components/ProductCard";
import { Icon } from "@/components/Icon";
import { products } from "@/lib/data";
export const metadata = { title: "Offers" };
export default function Page() {
  const deals = products.filter((p) => p.oldPrice);
  return (
    <div className="wrap py-8">
      <div className="pb-6 border-b-[1.5px] border-ink flex items-end justify-between flex-wrap gap-4">
        <div><div className="eyebrow flex items-center gap-2 !text-signal"><Icon name="fire" /> Year-end sale</div><h1 className="font-display text-4xl md:text-6xl font-bold leading-none mt-2">Offers</h1></div>
        <div className="bg-ink text-white px-5 py-3 text-sm">Use code <b className="font-mono text-gold">NORTH10</b> at checkout for 3% off</div>
      </div>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">{deals.map((p) => (<ProductCard key={p.id} p={p} />))}</div>
    </div>
  );
}
