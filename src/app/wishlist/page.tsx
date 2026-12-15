"use client";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { byId, type Product } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function Page() {
  const { wishlist } = useStore();
  const items = wishlist.map(byId).filter(Boolean) as Product[];
  return (
    <div className="wrap py-8">
      <h1 className="font-display text-4xl md:text-6xl font-bold leading-none pb-5 border-b-[1.5px] border-ink">Wishlist</h1>
      {items.length === 0 ? (
        <div className="py-20 text-center"><p className="text-mute">Tap the heart on any laptop to save it here.</p><Link href="/laptops" className="btn mt-5">Browse laptops</Link></div>
      ) : (<div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">{items.map((p) => (<ProductCard key={p.id} p={p} />))}</div>)}
    </div>
  );
}
