"use client";
import Link from "next/link";
import { Icon } from "./Icon";
import { AccessoryArt } from "./Bundle";
import { formatBDT, type Accessory } from "@/lib/data";
import { Stars } from "./ProductCard";
import { ACC_GUIDE } from "@/lib/accessory";
import { useStore } from "@/lib/store";

export function AccessoryCard({ a }: { a: Accessory }) {
  const { addToCart, setCartOpen } = useStore();
  const guide = ACC_GUIDE[a.type] ?? [];
  const href = `/accessories/${a.slug}`;
  return (
    <article className="bg-white border border-line hover:border-ink transition-colors flex flex-col">
      <Link href={href} aria-label={a.name} className="block bg-white border-b border-line-2 p-6"><AccessoryArt a={a} className="w-full h-auto aspect-[400/280]" /></Link>
      <div className="p-4 flex flex-col flex-1">
        <div className="eyebrow">{a.brand} · {a.type}</div>
        <h3 className="font-display text-[17px] font-semibold leading-snug mt-1"><Link href={href} className="hover:text-signal">{a.name}</Link></h3>
        {guide.length > 0 && <ul className="mt-3 border-t border-line-2 pt-3 text-[13.5px] space-y-1.5">{guide.map((g) => <li key={g} className="leading-snug text-ink-2">{g}</li>)}</ul>}
        <div className="mt-3 flex items-center gap-2 text-xs text-mute"><Stars value={a.rating} /> <span>{a.rating.toFixed(1)}</span><span>({a.reviews})</span></div>
        <div className="mt-auto pt-4">
          <div className="flex items-baseline gap-2 flex-wrap"><span className="font-display text-xl font-bold">{formatBDT(a.price)}</span>{a.oldPrice && <span className="text-sm text-mute line-through">{formatBDT(a.oldPrice)}</span>}</div>
          <button className="btn btn-sm w-full mt-3" onClick={() => { addToCart({ id: a.id, unit: a.price }); setCartOpen(true); }}><Icon name="cart" /> Add to cart</button>
        </div>
      </div>
    </article>
  );
}
