"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { Icon } from "../Icon";
import { bundleLineId, type Bundle } from "@/lib/bundles";
import { useStore } from "@/lib/store";

export function useAddBundle(b: Bundle) {
  const { addToCart, setCartOpen, say } = useStore();
  return (qty = 1, open = true) => {
    addToCart({ id: bundleLineId(b), unit: b.price, qty });
    say("Bundle added to cart");
    if (open) setCartOpen(true);
  };
}

/** compact cart-icon button for cards */
export function AddIcon({ b }: { b: Bundle }) {
  const add = useAddBundle(b);
  const [done, setDone] = useState(false);
  useEffect(() => { if (!done) return; const t = setTimeout(() => setDone(false), 1400); return () => clearTimeout(t); }, [done]);
  return (
    <button disabled={!b.inStock} onClick={() => { add(1, false); setDone(true); }} aria-label="Add bundle to cart" title="Add bundle to cart"
      className={`h-10 w-10 grid place-items-center border-[1.5px] rounded-[4px] transition-colors ${done ? "bg-pine text-white border-pine" : "border-line bg-white text-ink hover:border-brand hover:text-brand"} disabled:opacity-40`}>
      {done ? <Check size={18} /> : <Icon name="cart" className="!w-[18px] !h-[18px]" />}
    </button>
  );
}

/** quantity + add + buy now (detail page) */
export function AddBundle({ b }: { b: Bundle }) {
  const add = useAddBundle(b);
  const router = useRouter();
  const [qty, setQty] = useState(1);
  return (
    <div className="space-y-2.5">
      <div className="flex gap-2.5">
        <div className="flex items-center border border-line bg-white h-12 shrink-0">
          <button className="h-12 w-10 grid place-items-center" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Less"><Minus size={14} /></button>
          <span className="w-8 text-center font-mono">{qty}</span>
          <button className="h-12 w-10 grid place-items-center" onClick={() => setQty((q) => Math.min(9, q + 1))} aria-label="More"><Plus size={14} /></button>
        </div>
        <button disabled={!b.inStock} onClick={() => add(qty)} className="btn !h-12 flex-1"><Icon name="cart" /> Add bundle to cart</button>
      </div>
      <button disabled={!b.inStock} onClick={() => { add(qty, false); router.push("/checkout"); }} className="btn btn-line !h-12 w-full">Buy now</button>
    </div>
  );
}
