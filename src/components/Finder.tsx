"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Icon } from "./Icon";
import { Range } from "./Range";
import { PriceInput } from "./PriceInput";
import { LaptopArt } from "./LaptopArt";
import { ProductArt } from "./ProductArt";
import { brands, emiMonthly, formatBDT, products, storageLabel, type Product, type Use } from "@/lib/data";
import { useStore } from "@/lib/store";

const uses: [Use, string, string][] = [["student", "Study", "Classes, notes, research"], ["gaming", "Gaming", "Modern games, high refresh"], ["freelancer", "Creative work", "Design, video, code"], ["business", "Office work", "Documents, meetings"], ["ultrabook", "Travel light", "Thin, long battery"]];
const sizes: [string, string, number, number][] = [["any", "Any size", 0, 99], ["compact", "13″ – 14.5″", 0, 14.5], ["standard", "15″ – 16.5″", 15, 16.5]];
const weights: [string, string, number][] = [["any", "Doesn't matter", 99], ["light", "Light · under 1.8 kg", 1.8], ["ultra", "Ultra-light · under 1.4 kg", 1.4]];
type Feat = { k: string; l: string; test: (p: Product) => boolean };
const feats: Feat[] = [
  { k: "gpu", l: "Dedicated graphics", test: (p) => /RTX|GTX|RX |Radeon RX/.test(p.gpu) },
  { k: "hz", l: "120Hz+ screen", test: (p) => p.refresh >= 120 },
  { k: "oled", l: "OLED / Mini-LED display", test: (p) => p.panel === "OLED" || p.panel === "Mini-LED" },
  { k: "touch", l: "Touchscreen", test: (p) => /touch/i.test(p.display) },
  { k: "ram", l: "16 GB RAM or more", test: (p) => p.ram >= 16 },
  { k: "ssd", l: "1 TB storage or more", test: (p) => p.storage >= 1024 },
  { k: "bat", l: "Big battery (60Wh+)", test: (p) => parseInt(p.battery) >= 60 },
  { k: "mac", l: "macOS", test: (p) => /mac/i.test(p.os) },
];
const presets: [string, number, number][] = [["Under ৳60k", 40000, 60000], ["৳60k – 100k", 60000, 100000], ["৳100k – 150k", 100000, 150000], ["৳150k +", 150000, 350000]];
const screenIn = (p: Product) => parseFloat(p.display);
const MIN = 40000, MAX = 350000;

function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="bg-white border border-line p-5">
      <div className="font-display text-lg font-bold mb-3"><span className="font-mono text-sm text-signal mr-2">{n}</span>{title}</div>
      {children}
    </section>
  );
}
const chip = (on: boolean) => `px-3 h-10 border-[1.5px] text-sm font-semibold text-left ${on ? "bg-brand text-white border-brand" : "bg-white border-line hover:border-ink"}`;

export function Finder() {
  const sp = useSearchParams();
  const [use, setUse] = useState<Use>((sp.get("use") as Use) || "student");
  const [min, setMin] = useState(MIN);
  const [max, setMax] = useState(Number(sp.get("budget")) || 120000);
  const [size, setSize] = useState("any");
  const [weight, setWeight] = useState("any");
  const [on, setOn] = useState<string[]>([]);
  const [brandSel, setBrandSel] = useState<string[]>([]);
  const { addToCart, setCartOpen } = useStore();
  const toggle = (arr: string[], set: (v: string[]) => void, k: string) => set(arr.includes(k) ? arr.filter((x) => x !== k) : [...arr, k]);

  const res = useMemo(() => {
    const [, , smin, smax] = sizes.find((x) => x[0] === size)!;
    const wmax = weights.find((x) => x[0] === weight)![2];
    const need = feats.filter((f) => on.includes(f.k));
    return products
      .filter((p) => p.price >= min && p.price <= max && p.uses.includes(use) && screenIn(p) >= smin && screenIn(p) <= smax && p.weight < wmax && need.every((f) => f.test(p)) && (brandSel.length === 0 || brandSel.includes(p.brand)))
      .map((p) => {
        const why: string[] = [`Built for ${use === "ultrabook" ? "travel" : use}`];
        if (size !== "any") why.push(`${screenIn(p)}″ screen`);
        if (weight !== "any") why.push(`${p.weight} kg`);
        need.forEach((f) => why.push(f.l));
        const s = p.rating * 10 + 25 * (p.price / max) + (p.ram >= 16 ? 4 : 0);
        return { p, why: why.slice(0, 4), s };
      })
      .sort((a, b) => b.s - a.s);
  }, [use, min, max, size, weight, on, brandSel]);

  const reset = () => { setUse("student"); setMin(MIN); setMax(350000); setSize("any"); setWeight("any"); setOn([]); setBrandSel([]); };

  return (
    <div className="wrap py-8">
      <div className="pb-6 border-b-[1.5px] border-ink"><div className="eyebrow">Laptop Finder</div><h1 className="font-display text-4xl md:text-5xl font-bold leading-none mt-2">Tell us what you need. We&apos;ll narrow it down.</h1></div>
      <div className="grid lg:grid-cols-[400px_1fr] gap-8 mt-8">
        <div className="space-y-4 self-start lg:sticky lg:top-[150px]">
          <Step n="01" title="Your budget">
            <div className="font-display text-2xl font-bold"><PriceInput value={min} min={MIN} max={max-5000} onCommit={setMin} label="Minimum budget amount" /> <span className="text-mute font-normal">to</span> <PriceInput value={max} min={min+5000} max={MAX} onCommit={setMax} label="Maximum budget amount" /></div>
            <div className="mt-1 space-y-0.5">
              <Range min={MIN} max={MAX} step={5000} value={min} onChange={(v) => setMin(Math.min(v, max - 5000))} label="Minimum budget" />
              <Range min={MIN} max={MAX} step={5000} value={max} onChange={(v) => setMax(Math.max(v, min + 5000))} label="Maximum budget" />
            </div>
            <div className="flex flex-wrap gap-2 mt-3">{presets.map(([l, a, b]) => (<button key={l} onClick={() => { setMin(a); setMax(b); }} className={`px-2.5 h-8 text-xs font-semibold border ${min === a && max === b ? "bg-brand text-white border-brand" : "bg-white border-line hover:border-ink"}`}>{l}</button>))}</div>
          </Step>
          <Step n="02" title="Main purpose">
            <div className="grid grid-cols-2 gap-2">{uses.map(([k, l, d]) => (<button key={k} onClick={() => setUse(k)} className={`${chip(use === k)} !h-auto py-2`}><b className="block">{l}</b><span className={`text-[12.5px] font-normal ${use === k ? "text-white/75" : "text-mute"}`}>{d}</span></button>))}</div>
          </Step>
          <Step n="03" title="Screen size">
            <div className="grid grid-cols-3 gap-2">{sizes.map(([k, l]) => (<button key={k} onClick={() => setSize(k)} className={`${chip(size === k)} !px-1 text-center`}>{l}</button>))}</div>
          </Step>
          <Step n="04" title="Portability">
            <div className="space-y-2">{weights.map(([k, l]) => (<button key={k} onClick={() => setWeight(k)} className={`${chip(weight === k)} w-full`}>{l}</button>))}</div>
          </Step>
          <Step n="05" title="What other features do you need?">
            <div className="grid grid-cols-2 gap-2">{feats.map((f) => (<button key={f.k} onClick={() => toggle(on, setOn, f.k)} className={`${chip(on.includes(f.k))} !h-auto py-2 text-[13px] flex items-center gap-2`}><span className={`w-4 h-4 shrink-0 border flex items-center justify-center text-[11.5px] ${on.includes(f.k) ? "bg-white text-brand border-white" : "border-line"}`}>{on.includes(f.k) ? "✓" : ""}</span>{f.l}</button>))}</div>
            <div className="text-xs font-mono text-mute mt-4 mb-2">PREFERRED BRAND (OPTIONAL)</div>
            <div className="flex flex-wrap gap-2">{brands.map((b) => (<button key={b} onClick={() => toggle(brandSel, setBrandSel, b)} className={`px-2.5 h-8 text-xs font-semibold border ${brandSel.includes(b) ? "bg-brand text-white border-brand" : "bg-white border-line hover:border-ink"}`}>{b}</button>))}</div>
          </Step>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4"><div className="font-display text-xl font-bold">{res.length} laptop{res.length === 1 ? "" : "s"} match</div><button onClick={reset} className="text-sm font-semibold text-brand hover:underline">Reset all</button></div>
          {res.length === 0 ? (
            <div className="border border-dashed border-line p-12 text-center"><div className="font-display text-2xl font-bold">Nothing fits all of that.</div><p className="text-mute mt-2">Try a wider budget, a different screen size, or switch off a feature or two.</p><button onClick={reset} className="btn btn-sm mt-4">Start over</button></div>
          ) : res.map(({ p, why }, i) => (
            <article key={p.id} className="grid sm:grid-cols-[240px_1fr] bg-white border border-line hover:border-ink transition-colors mb-4 rise" style={{ animationDelay: `${i * 70}ms` }}>
              <Link href={`/product/${p.slug}`} aria-label={p.name} className="bg-white p-5 relative flex items-center"><span className="absolute left-0 top-0 bg-ink text-white font-mono text-xs px-2.5 py-1.5">{i === 0 ? "TOP PICK" : `#${i + 1}`}</span><ProductArt p={p} className="w-full h-auto" /></Link>
              <div className="p-5 flex flex-col">
                <div className="eyebrow">{p.brand} · {p.series}</div>
                <Link href={`/product/${p.slug}`} className="font-display text-2xl font-bold leading-tight hover:text-signal">{p.name}</Link>
                <p className="text-sm text-mute mt-1">{p.cpu} · {p.gpu} · {p.ram} GB · {storageLabel(p.storage)}</p>
                <ul className="mt-3 text-sm space-y-1">{why.map((w) => (<li key={w} className="flex gap-2"><span className="text-pine font-bold">+</span>{w}</li>))}</ul>
                <div className="mt-auto pt-4 flex items-end justify-between gap-3 flex-wrap">
                  <div><div className="font-display text-2xl font-bold leading-none">{formatBDT(p.price)}</div><div className="text-xs text-mute mt-1">or {formatBDT(emiMonthly(p.price, 12))}/mo</div></div>
                  <div className="flex gap-2"><Link href={`/product/${p.slug}`} className="btn btn-line btn-sm">Details</Link><button className="btn btn-sm" onClick={() => { addToCart({ id: p.id, unit: p.price, ram: p.ram, storage: p.storage }); setCartOpen(true); }}><Icon name="cart" /> Add</button></div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
