"use client";
import Link from "next/link";
import { X } from "lucide-react";
import { Icon } from "@/components/Icon";
import { ProductArt } from "@/components/ProductArt";
import { byId, formatBDT, storageLabel, type Product } from "@/lib/data";
import { useStore } from "@/lib/store";
import { useEffect, useState } from "react";
import { Printer } from "lucide-react";

const rows: [string, (p: Product) => string | number, "low" | "high" | null][] = [
  ["Price", (p) => p.price, "low"],
  ["Processor", (p) => p.cpu, null],
  ["Graphics", (p) => p.gpu, null],
  ["Memory", (p) => p.ram, "high"],
  ["Storage", (p) => p.storage, "high"],
  ["Display", (p) => p.display, null],
  ["Refresh rate", (p) => p.refresh, "high"],
  ["Panel", (p) => p.panel, null],
  ["Battery", (p) => parseFloat(p.battery), "high"],
  ["Weight", (p) => p.weight, "low"],
  ["Operating system", (p) => p.os, null],
  ["Warranty", (p) => p.warranty, null],
  ["Rating", (p) => p.rating, "high"],
];
const show = (label: string, p: Product) => {
  const v = rows.find((r) => r[0] === label)![1](p);
  if (label === "Price") return formatBDT(p.price);
  if (label === "Memory") return `${p.ram} GB`;
  if (label === "Storage") return storageLabel(p.storage);
  if (label === "Refresh rate") return `${p.refresh} Hz`;
  if (label === "Battery") return p.battery;
  if (label === "Weight") return `${p.weight} kg`;
  if (label === "Rating") return `${p.rating.toFixed(1)} (${p.reviews})`;
  return String(v);
};

export default function Page() {
  const { compare, toggleCompare, clearCompare, addToCart, setCartOpen } = useStore();
  const [diff, setDiff] = useState(false);
  const [shared, setShared] = useState<string[] | null>(null);
  useEffect(() => {
    const ids = new URLSearchParams(window.location.search).get("ids");
    if (ids) setShared(ids.split(",").filter((i) => byId(i)).slice(0, 4));
  }, []);
  const list = shared ?? compare;
  const items = list.map(byId).filter(Boolean) as Product[];
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = `${window.location.origin}/compare?ids=${items.map((p) => p.id).join(",")}`;
    try {
      if (navigator.share) { await navigator.share({ title: "Laptop comparison, Northern IT", url }); return; }
      await navigator.clipboard.writeText(url);
      setCopied(true); setTimeout(() => setCopied(false), 1800);
    } catch { /* cancelled */ }
  };

  if (items.length === 0)
    return (
      <div className="wrap py-24 text-center">
        <Icon name="compare" className="!w-12 !h-12 opacity-25" />
        <h1 className="font-display text-4xl font-bold mt-4">Nothing to compare yet</h1>
        <p className="text-mute mt-2">Tap the compare icon on up to four laptops to see them side by side.</p>
        <Link href="/laptops" className="btn mt-6">Browse laptops</Link>
      </div>
    );

  const best = (label: string, fn: (p: Product) => string | number, dir: "low" | "high" | null) => {
    if (!dir || items.length < 2) return null;
    const vals = items.map((p) => Number(fn(p)));
    return dir === "low" ? Math.min(...vals) : Math.max(...vals);
  };

  return (
    <div className="wrap py-8">
      <div className="flex items-end justify-between flex-wrap gap-3 pb-5 border-b-[1.5px] border-ink">
        <h1 className="font-display text-4xl md:text-6xl font-bold leading-none">Compare</h1>
        <div className="flex gap-4 items-center text-sm flex-wrap no-print">
          <button onClick={share} className="btn btn-sm btn-line"><Icon name="share" /> {copied ? "Link copied" : "Share"}</button>
          <button onClick={() => window.print()} className="btn btn-sm btn-line"><Printer size={16} /> Print</button>
          <label className="flex items-center gap-2"><input type="checkbox" checked={diff} onChange={(e) => setDiff(e.target.checked)} className="accent-[#ef4a23] h-4 w-4" /> Highlight differences only</label>
          {shared ? <Link href="/compare" onClick={() => setShared(null)} className="underline text-mute hover:text-ink">Back to my list</Link> : <button onClick={clearCompare} className="underline text-mute hover:text-ink">Clear all</button>}
        </div>
      </div>
      <div className="overflow-x-auto no-scrollbar">
        <table className="w-full min-w-[720px] border-collapse mt-2">
          <thead>
            <tr>
              <th className="w-[150px]" />
              {items.map((p) => (
                <th key={p.id} className="align-top p-3 text-left font-normal w-[25%]">
                  <div className="relative bg-white border border-line p-4">
                    <button onClick={() => toggleCompare(p.id)} aria-label="Remove" className="no-print absolute right-2 top-2 text-mute hover:text-ink"><X size={16} /></button>
                    <ProductArt p={p} className="w-full h-auto" />
                    <Link href={`/product/${p.slug}`} className="block font-display font-bold leading-snug hover:text-signal mt-2">{p.name}</Link>
                    <button className="no-print btn btn-sm w-full mt-3" onClick={() => { addToCart({ id: p.id, unit: p.price, ram: p.ram, storage: p.storage }); setCartOpen(true); }}><Icon name="cart" /> Add to cart</button>
                  </div>
                </th>
              ))}
              {items.length < 4 && <th className="p-3 align-middle"><Link href="/laptops" className="no-print grid place-items-center h-[220px] border-[1.5px] border-dashed border-line text-sm text-mute hover:border-ink hover:text-ink">+ Add another</Link></th>}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, fn, dir]) => {
              const vals = items.map((p) => String(fn(p)));
              const same = new Set(vals).size === 1;
              if (diff && same) return null;
              const b = best(label, fn, dir);
              return (
                <tr key={label} className="border-t border-line">
                  <th className="text-left p-3 font-mono text-[12px] uppercase tracking-wider text-mute font-normal align-top">{label}</th>
                  {items.map((p) => {
                    const win = b !== null && Number(fn(p)) === b && !same;
                    return (<td key={p.id} className={`p-3 text-[14.5px] align-top ${win ? "font-bold" : ""}`}>{show(label, p)}{win && <span className="ml-2 text-[11.5px] bg-pine text-white px-1.5 py-0.5 font-mono align-middle">BEST</span>}</td>);
                  })}
                  {items.length < 4 && <td />}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
