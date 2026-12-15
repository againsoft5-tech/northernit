"use client";
import Link from "next/link";
import { Icon } from "./Icon";
import { LaptopArt } from "./LaptopArt";
import { ProductArt } from "./ProductArt";
import { ShortSpecs } from "./ShortSpecs";
import { emiMonthly, formatBDT, storageLabel, type Product } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Star } from "lucide-react";

export function Stars({ value, size = 13 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-[2px] text-gold" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} strokeWidth={1.5} fill={value >= i - 0.25 ? "currentColor" : "none"} />
      ))}
    </span>
  );
}

export function ProductCard({ p }: { p: Product }) {
  const { wishlist, compare, toggleWish, toggleCompare, addToCart, say, setCartOpen } = useStore();
  const wished = wishlist.includes(p.id);
  const cmp = compare.includes(p.id);
  const off = p.oldPrice ? p.oldPrice - p.price : 0;

  const share = async () => {
    const url = `${location.origin}/product/${p.slug}`;
    try {
      if (navigator.share) await navigator.share({ title: p.name, url });
      else { await navigator.clipboard.writeText(url); say("Link copied"); }
    } catch {}
  };

  return (
    <article className="group relative flex flex-col bg-card border border-line hover:border-ink transition-colors">
      <div className="relative">
        <Link href={`/product/${p.slug}`} className="block bg-white px-6 pt-8 pb-4" aria-label={p.name}>
          <ProductArt p={p} className="w-full h-auto transition-transform duration-300 group-hover:scale-[1.03]" />
        </Link>
        <div className="absolute left-0 top-3 flex flex-col gap-1">
          {off > 0 && <span className="bg-signal text-white text-[13.5px] font-bold px-2 py-[3px] font-mono">Save {formatBDT(off)}</span>}
          {p.badge && <span className="bg-ink text-white text-[13.5px] font-semibold px-2 py-[3px] tracking-wide">{p.badge}</span>}
        </div>
        <div className="sm:absolute sm:right-2 sm:top-2 flex sm:flex-col gap-1 max-sm:justify-center max-sm:gap-2 max-sm:px-3 max-sm:pb-3 max-sm:pt-1 sm:opacity-0 sm:translate-x-1 sm:group-hover:opacity-100 sm:group-hover:translate-x-0 transition">
          <button onClick={() => toggleWish(p.id)} aria-label="Wishlist" aria-pressed={wished} className={`h-9 w-9 grid place-items-center bg-white border border-line hover:border-ink ${wished ? "text-signal" : "text-ink"}`}>
            <Icon name={wished ? "heart-fill" : "heart"} />
          </button>
          <button onClick={() => toggleCompare(p.id)} aria-label="Compare" aria-pressed={cmp} className={`h-9 w-9 grid place-items-center border hover:border-ink ${cmp ? "bg-ink text-white border-ink" : "bg-white border-line"}`}>
            <Icon name="compare" />
          </button>
          <button onClick={share} aria-label="Share" className="h-9 w-9 grid place-items-center bg-white border border-line hover:border-ink">
            <Icon name="share" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="eyebrow">{p.brand} · {p.series}</div>
        <h3 className="mt-1 font-display text-[17px] leading-snug font-semibold">
          <Link href={`/product/${p.slug}`} className="hover:text-signal">{p.name}</Link>
        </h3>
        <div className="mt-3 border-t border-line-2 pt-3"><ShortSpecs p={p} plain className="text-[13.5px] space-y-1.5" /></div>
        <div className="mt-3 flex items-center gap-2 text-xs text-mute">
          <Stars value={p.rating} /> <span>{p.rating.toFixed(1)}</span><span>({p.reviews})</span>
        </div>
        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0">
            <span className="font-display text-[clamp(1.2188rem,_1.1576rem_+_0.272vw,_1.375rem)] font-bold whitespace-nowrap">{formatBDT(p.price)}</span>
            {p.oldPrice && <span className="text-sm text-mute line-through whitespace-nowrap">{formatBDT(p.oldPrice)}</span>}
          </div>
          <div className="text-xs text-mute mt-0.5">EMI from <b className="text-ink-2">{formatBDT(emiMonthly(p.price, 12))}</b>/mo</div>
          <button
            className="btn btn-sm mt-3 w-full"
            disabled={p.stock === 0}
            onClick={() => { addToCart({ id: p.id, unit: p.price, ram: p.ram, storage: p.storage }); setCartOpen(true); }}
          >
            <Icon name="cart" /> Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
