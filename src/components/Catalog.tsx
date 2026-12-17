"use client";
import Link from "next/link";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { Range } from "./Range";
import { PriceInput } from "./PriceInput";
import { brands, formatBDT, products, type Use } from "@/lib/data";

type F = { brands: string[]; maxPrice: number; ram: number[]; storage: number[]; gpu: "any" | "dedicated" | "integrated"; panel: string[]; refresh: number; uses: Use[] };

function Group({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <fieldset className="py-5 border-b border-line">
      <legend className="eyebrow !text-ink mb-3 float-left w-full">{title}</legend>
      <div className="clear-both pt-1">{children}</div>
    </fieldset>
  );
}
const Check = ({ on, label, count, set }: { on: boolean; label: string; count?: number; set: () => void }) => (
  <label className="flex items-center gap-2.5 py-1 text-sm cursor-pointer select-none">
    <input type="checkbox" checked={on} onChange={set} className="h-4 w-4 accent-[#ef4a23]" />
    <span className="flex-1">{label}</span>
    {count !== undefined && <span className="text-xs text-mute font-mono">{count}</span>}
  </label>
);
const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

function Inner({ title, intro, use, brand }: { title: string; intro?: string; use?: Use; brand?: string }) {
  const sp = useSearchParams();
  const urlQ = sp.get("q") ?? "";
  const [query, setQuery] = useState(urlQ);
  const q = query.trim().toLowerCase();
  const base = useMemo(() => products.filter((p) => (!use || p.uses.includes(use)) && (!brand || p.brand.toLowerCase() === brand)), [use, brand]);
  const [f, setF] = useState<F>({ brands: [], maxPrice: 350000, ram: [], storage: [], gpu: "any", panel: [], refresh: 0, uses: [] });
  const [sort, setSort] = useState("featured");
  const [open, setOpen] = useState(false);

  const list = useMemo(() => {
    let r = base.filter((p) => {
      if (q && !`${p.name} ${p.brand} ${p.cpu} ${p.gpu} ${p.series} ${p.display}`.toLowerCase().includes(q)) return false;
      if (f.brands.length && !f.brands.includes(p.brand)) return false;
      if (p.price > f.maxPrice) return false;
      if (f.ram.length && !f.ram.includes(p.ram)) return false;
      if (f.storage.length && !f.storage.includes(p.storage)) return false;
      const ded = /RTX|GTX|Radeon RX/.test(p.gpu);
      if (f.gpu === "dedicated" && !ded) return false;
      if (f.gpu === "integrated" && ded) return false;
      if (f.panel.length && !f.panel.includes(p.panel)) return false;
      if (f.refresh && p.refresh < f.refresh) return false;
      if (f.uses.length && !f.uses.some((u) => p.uses.includes(u))) return false;
      return true;
    });
    if (sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    if (sort === "rating") r = [...r].sort((a, b) => b.rating - a.rating);
    if (sort === "new") r = [...r].sort((a, b) => b.id.localeCompare(a.id));
    return r;
  }, [base, f, q, sort]);

  const cnt = (fn: (p: (typeof products)[number]) => boolean) => base.filter(fn).length;
  const chips: [string, () => void][] = [
    ...f.brands.map((b) => [b, () => setF({ ...f, brands: toggle(f.brands, b) })] as [string, () => void]),
    ...f.ram.map((r) => [`${r} GB RAM`, () => setF({ ...f, ram: toggle(f.ram, r) })] as [string, () => void]),
    ...f.storage.map((r) => [r >= 1024 ? "1 TB SSD" : `${r} GB SSD`, () => setF({ ...f, storage: toggle(f.storage, r) })] as [string, () => void]),
    ...f.panel.map((r) => [r, () => setF({ ...f, panel: toggle(f.panel, r) })] as [string, () => void]),
    ...(f.gpu !== "any" ? [[`${f.gpu} GPU`, () => setF({ ...f, gpu: "any" })] as [string, () => void]] : []),
    ...(f.refresh ? [[`${f.refresh}Hz+`, () => setF({ ...f, refresh: 0 })] as [string, () => void]] : []),
    ...(f.maxPrice < 350000 ? [[`≤ ${formatBDT(f.maxPrice)}`, () => setF({ ...f, maxPrice: 350000 })] as [string, () => void]] : []),
  ];

  const panel = (
    <div>
      <Group title="Brand">
        {brands.map((b) => (<Check key={b} on={f.brands.includes(b)} label={b} count={cnt((p) => p.brand === b)} set={() => setF({ ...f, brands: toggle(f.brands, b) })} />))}
      </Group>
      <Group title={<>Price up to <PriceInput value={f.maxPrice} min={40000} max={350000} onCommit={(v) => setF({ ...f, maxPrice: v })} label="Max price amount" className="font-sans font-bold text-sm" /></>}>
        <Range min={40000} max={350000} step={5000} value={f.maxPrice} onChange={(v) => setF({ ...f, maxPrice: v })} label="Max price" />
        <div className="flex justify-between text-xs text-mute font-mono"><span>৳40k</span><span>৳350k</span></div>
      </Group>
      <Group title="Memory">
        {[8, 16, 24, 32].map((r) => (<Check key={r} on={f.ram.includes(r)} label={`${r} GB`} count={cnt((p) => p.ram === r)} set={() => setF({ ...f, ram: toggle(f.ram, r) })} />))}
      </Group>
      <Group title="Storage">
        {[256, 512, 1024].map((r) => (<Check key={r} on={f.storage.includes(r)} label={r >= 1024 ? "1 TB" : `${r} GB`} count={cnt((p) => p.storage === r)} set={() => setF({ ...f, storage: toggle(f.storage, r) })} />))}
      </Group>
      <Group title="Graphics">
        {(["any", "dedicated", "integrated"] as const).map((g) => (
          <label key={g} className="flex items-center gap-2.5 py-1 text-sm cursor-pointer capitalize"><input type="radio" name="gpu" checked={f.gpu === g} onChange={() => setF({ ...f, gpu: g })} className="accent-[#ef4a23]" /> {g === "any" ? "Any" : g}</label>
        ))}
      </Group>
      <Group title="Display">
        {["IPS", "OLED", "Mini-LED"].map((x) => (<Check key={x} on={f.panel.includes(x)} label={x} count={cnt((p) => p.panel === x)} set={() => setF({ ...f, panel: toggle(f.panel, x) })} />))}
        <div className="flex gap-1.5 mt-3 flex-wrap">
          {[0, 120, 144, 165, 240].map((r) => (<button key={r} onClick={() => setF({ ...f, refresh: r })} className={`px-2.5 h-8 text-xs border-[1.5px] font-mono ${f.refresh === r ? "bg-ink text-white border-ink" : "border-line hover:border-ink"}`}>{r ? `${r}Hz+` : "Any Hz"}</button>))}
        </div>
      </Group>
    </div>
  );

  // a brand or category with nothing in stock yet (products are uploaded in the admin)
  if (base.length === 0 && !urlQ) {
    return (
      <div className="wrap pb-4">
        <div className="pt-8 pb-6 border-b-[1.5px] border-ink">
          <div className="eyebrow">{brand ? "Brand" : "Laptops"}</div>
          <h1 className="mt-2 font-display text-4xl md:text-6xl font-bold leading-none">{title}</h1>
        </div>
        <div className="mt-10 border border-dashed border-line bg-white px-6 py-16 text-center">
          <div className="font-display text-2xl font-bold">There are no products in this {brand ? "brand" : "category"} yet.</div>
          <p className="text-mute mt-2 max-w-[48ch] mx-auto">We add new stock often. Call us and we can tell you if it is coming, or see what we have right now.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3"><Link href="/laptops" className="btn">Browse all laptops</Link><Link href="/contact" className="btn btn-line">Ask us</Link></div>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap pb-4">
      <div className="pt-8 pb-6 border-b-[1.5px] border-ink">
        <div className="eyebrow">{urlQ ? "Search results" : "Laptops"}</div>
        <h1 className="mt-2 font-display text-4xl md:text-6xl font-bold leading-none">{urlQ ? <>“{urlQ}”</> : title}</h1>
        {intro && !urlQ && <p className="mt-3 text-ink-2 max-w-[62ch]">{intro}</p>}
      </div>

      <div className="grid lg:grid-cols-[250px_1fr] gap-10 mt-6">
        <aside className="hidden lg:block">{panel}</aside>
        <section>
          <div className="max-sm:grid max-sm:grid-cols-[auto_1fr] max-sm:gap-3 sm:flex items-center justify-between gap-3 flex-wrap">
            <div className="max-sm:contents flex items-center gap-3 flex-1 min-w-0">
              <button onClick={() => setOpen(true)} className="lg:hidden btn btn-line btn-sm shrink-0"><SlidersHorizontal size={15} /> Filters</button>
              <div className="relative flex-1 max-w-[420px] max-sm:order-3 max-sm:col-span-2 max-sm:max-w-none">
                <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mute pointer-events-none" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Search in ${title.toLowerCase()}…`}
                  aria-label="Search laptops"
                  className="field !h-10 !pl-10 !pr-9"
                />
                {query && <button onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-2.5 top-1/2 -translate-y-1/2 text-mute hover:text-ink"><X size={16} /></button>}
              </div>
              <span className="text-sm text-ink-2 whitespace-nowrap hidden sm:block"><b>{list.length}</b> {list.length === 1 ? "laptop" : "laptops"}</span>
            </div>
            <label className="flex items-center gap-2 text-sm shrink-0 max-sm:order-2">
              <span className="text-mute hidden sm:inline">Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="field !h-10 !w-auto max-sm:!w-full pr-8">
                <option value="featured">Featured</option><option value="new">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option>
              </select>
            </label>
          </div>
          {chips.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {chips.map(([l, rm]) => (<button key={l} onClick={rm} className="inline-flex items-center gap-1.5 h-8 pl-3 pr-2 bg-ink text-white text-xs">{l}<X size={13} /></button>))}
              <button onClick={() => setF({ brands: [], maxPrice: 350000, ram: [], storage: [], gpu: "any", panel: [], refresh: 0, uses: [] })} className="text-xs underline ml-1">Clear all</button>
            </div>
          )}
          {list.length === 0 ? (
            <div className="mt-10 border border-dashed border-line p-12 text-center">
              <div className="font-display text-2xl font-bold">Nothing matches those filters.</div>
              <p className="text-mute mt-2">Loosen the price or clear a spec filter.</p>
            </div>
          ) : (
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">{list.map((p) => (<ProductCard key={p.id} p={p} />))}</div>
          )}
        </section>
      </div>

      {open && (
        <div className="fixed inset-0 z-[55] lg:hidden">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-[88%] max-w-[360px] bg-paper overflow-y-auto p-5 rise">
            <div className="flex items-center justify-between"><div className="font-display text-xl font-bold">Filters</div><button onClick={() => setOpen(false)} aria-label="Close"><X /></button></div>
            {panel}
            <button onClick={() => setOpen(false)} className="btn w-full mt-4">Show {list.length} laptops</button>
          </div>
        </div>
      )}
    </div>
  );
}

export function Catalog(props: { title: string; intro?: string; use?: Use; brand?: string }) {
  return (<Suspense fallback={<div className="wrap py-20">Loading…</div>}><Inner {...props} /></Suspense>);
}
