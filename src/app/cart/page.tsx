"use client";
import Link from "next/link";
import { useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { ProductArt } from "@/components/ProductArt";
import { AccessoryArt } from "@/components/Bundle";
import { accessories, byId, COUPONS, formatBDT, storageLabel } from "@/lib/data";
import { useStore } from "@/lib/store";
import { bundleOfLine } from "@/lib/bundles";
import { ItemArt } from "@/components/bundles/Parts";

export default function Page() {
  const { cart, setQty, removeLine, ready } = useStore();
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState<string | null>(null);
  const [err, setErr] = useState("");
  const sub = cart.reduce((s, l) => s + l.unit * l.qty, 0);
  const disc = applied ? Math.round(sub * COUPONS[applied]) : 0;
  const apply = () => {
    const c = code.trim().toUpperCase();
    if (COUPONS[c]) { setApplied(c); setErr(""); sessionStorage.setItem("nit.coupon", c); }
    else setErr("That code isn't valid.");
  };

  if (ready && cart.length === 0)
    return (<div className="wrap py-24 text-center"><h1 className="font-display text-4xl font-bold">Your cart is empty</h1><p className="text-mute mt-2">Add a laptop to get started.</p><Link href="/laptops" className="btn mt-6">Browse laptops</Link></div>);

  return (
    <div className="wrap py-8">
      <h1 className="font-display text-4xl md:text-6xl font-bold leading-none pb-5 border-b-[1.5px] border-ink">Cart</h1>
      <div className="grid lg:grid-cols-[1fr_380px] gap-10 mt-6">
        <div>
          {cart.map((l) => {
            const p = byId(l.id); const a = accessories.find((x) => x.id === l.id); const bd = bundleOfLine(l.id);
            return (
              <div key={`${l.id}${l.ram}${l.storage}`} className="grid grid-cols-[96px_1fr] sm:grid-cols-[130px_1fr_auto] gap-4 py-5 border-b border-line">
                <div className="bg-white border border-line-2 p-2 self-start">{bd ? <div className="grid grid-cols-2 gap-1">{bd.items.slice(0, 4).map((i) => <span key={i.id} className="aspect-square grid place-items-center overflow-hidden"><ItemArt i={i} /></span>)}</div> : p ? <ProductArt p={p} className="w-full h-auto" /> : <AccessoryArt a={a ?? { name: "Item", hue: 0 }} className="w-full h-auto aspect-square" />}</div>
                <div>
                  <Link href={bd ? (bd.custom ? "/bundles/create" : `/bundles/${bd.slug}`) : p ? `/product/${p.slug}` : a ? `/accessories/${a.slug}` : "/accessories"} className="font-display text-lg font-bold hover:text-signal leading-snug">{bd?.name ?? p?.name ?? a?.name}</Link>
                  {bd && <div className="text-sm text-mute mt-1">{bd.items.map((i) => i.name).join(" + ")}{bd.gifts?.length ? <span className="text-pine"> + free {bd.gifts.map((g) => g.name).join(", ")}</span> : null}<div className="text-pine mt-0.5">You save {formatBDT(bd.save * l.qty)} with this bundle</div></div>}
                  {p && <div className="text-sm text-mute mt-1">{l.ram} GB RAM · {storageLabel(l.storage ?? p.storage)} SSD · {p.warranty}</div>}
                  <div className="mt-3 flex items-center gap-4">
                    <div className="flex items-center border border-line bg-white">
                      <button className="h-9 w-9 grid place-items-center" onClick={() => setQty(l.id, l.qty - 1, l.ram, l.storage)} aria-label="Less"><Minus size={14} /></button>
                      <span className="w-8 text-center font-mono">{l.qty}</span>
                      <button className="h-9 w-9 grid place-items-center" onClick={() => setQty(l.id, l.qty + 1, l.ram, l.storage)} aria-label="More"><Plus size={14} /></button>
                    </div>
                    <button onClick={() => removeLine(l.id, l.ram, l.storage)} className="text-sm text-mute hover:text-signal flex items-center gap-1"><Trash2 size={14} /> Remove</button>
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1 text-right font-display text-xl font-bold">{formatBDT(l.unit * l.qty)}</div>
              </div>
            );
          })}
        </div>
        <aside className="self-start bg-white border-[1.5px] border-ink p-6 lg:sticky lg:top-[150px]">
          <div className="font-display text-2xl font-bold">Order summary</div>
          <div className="mt-4 flex gap-2"><input className="field" placeholder="Coupon code" value={code} onChange={(e) => setCode(e.target.value)} /><button onClick={apply} className="btn btn-line">Apply</button></div>
          {err && <div className="text-xs text-signal mt-1.5">{err}</div>}
          {applied && <div className="text-xs text-pine mt-1.5">Code {applied} applied.</div>}
          <div className="text-xs text-mute mt-1">Try NORTH10</div>
          <dl className="mt-5 space-y-2 text-[14.5px] border-t border-line pt-4">
            <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-mono">{formatBDT(sub)}</dd></div>
            {disc > 0 && <div className="flex justify-between text-pine"><dt>Coupon</dt><dd className="font-mono">−{formatBDT(disc)}</dd></div>}
            <div className="flex justify-between text-mute"><dt>Delivery</dt><dd>Calculated at checkout</dd></div>
          </dl>
          <div className="flex justify-between font-display text-2xl font-bold mt-4 pt-4 border-t-[1.5px] border-ink"><span>Total</span><span>{formatBDT(sub - disc)}</span></div>
          <Link href="/checkout" className="btn btn-signal w-full mt-5 !h-12">Proceed to checkout</Link>
          <Link href="/laptops" className="block text-center text-sm mt-3 underline">Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
}
