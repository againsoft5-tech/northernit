"use client";
import Link from "next/link";
import { Icon } from "./Icon";
import { AccessoryArt } from "./Bundle";
import { formatBDT, type Accessory } from "@/lib/data";
import { useStore } from "@/lib/store";

export function AccessoryCard({ a }: { a: Accessory }) {
  const { addToCart, setCartOpen } = useStore();
  const href = `/accessories/${a.slug}`;
  return (
    <article className="bg-white border border-line hover:border-ink transition-colors flex flex-col">
      <Link href={href} aria-label={a.name} className="block bg-white border-b border-line-2 p-6"><AccessoryArt a={a} className="w-full h-auto aspect-[400/280]" /></Link>
      <div className="p-4 flex flex-col flex-1">
        <div className="eyebrow">{a.brand} · {a.type}</div>
        <h3 className="font-display text-[17px] font-semibold leading-snug mt-1"><Link href={href} className="hover:text-signal">{a.name}</Link></h3>
        <p className="text-[13px] text-mute mt-1">{a.blurb}</p>
        <div className="mt-auto pt-4">
          <div className="flex items-baseline gap-2 flex-wrap"><span className="font-display text-xl font-bold">{formatBDT(a.price)}</span>{a.oldPrice && <span className="text-sm text-mute line-through">{formatBDT(a.oldPrice)}</span>}</div>
          <button className="btn btn-sm w-full mt-3" onClick={() => { addToCart({ id: a.id, unit: a.price }); setCartOpen(true); }}><Icon name="cart" /> Add to cart</button>
        </div>
      </div>
    </article>
  );
}
