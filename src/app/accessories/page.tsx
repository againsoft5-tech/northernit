"use client";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { AccessoryArt } from "@/components/Bundle";
import { accessories, formatBDT } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function Page() {
  const [t, setT] = useState("All");
  const { addToCart, setCartOpen } = useStore();
  const types = ["All", ...Array.from(new Set(accessories.map((a) => a.type)))];
  const list = accessories.filter((a) => t === "All" || a.type === t);
  return (
    <div className="wrap py-8">
      <div className="pb-6 border-b-[1.5px] border-ink"><div className="eyebrow">Shop</div><h1 className="font-display text-4xl md:text-6xl font-bold leading-none mt-2">Accessories</h1></div>
      <div className="flex gap-2 mt-6 flex-wrap">{types.map((x) => (<button key={x} onClick={() => setT(x)} className={`px-4 h-10 border-[1.5px] text-sm font-semibold rounded-[4px] ${t === x ? "bg-brand text-white border-brand" : "border-line bg-white hover:border-brand"}`}>{x}</button>))}</div>
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
        {list.map((a) => (
          <article key={a.id} className="bg-white border border-line hover:border-ink transition-colors flex flex-col">
            <div className="bg-white border-b border-line-2 p-6"><AccessoryArt a={a} className="w-full h-auto aspect-[400/280]" /></div>
            <div className="p-4 flex flex-col flex-1">
              <div className="eyebrow">{a.brand} · {a.type}</div>
              <h3 className="font-display text-[17px] font-semibold leading-snug mt-1">{a.name}</h3>
              <p className="text-[13px] text-mute mt-1">{a.blurb}</p>
              <div className="mt-auto pt-4">
                <div className="flex items-baseline gap-2"><span className="font-display text-xl font-bold">{formatBDT(a.price)}</span>{a.oldPrice && <span className="text-sm text-mute line-through">{formatBDT(a.oldPrice)}</span>}</div>
                <button className="btn btn-sm w-full mt-3" onClick={() => { addToCart({ id: a.id, unit: a.price }); setCartOpen(true); }}><Icon name="cart" /> Add to cart</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
