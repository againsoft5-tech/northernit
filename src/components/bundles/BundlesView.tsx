"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Plus as PlusI } from "lucide-react";
import { formatBDT } from "@/lib/data";
import { BUNDLE_TYPES, PLANS, bundles } from "@/lib/bundles";
import { BundleCard } from "./BundleCard";

const SORTS = [["save", "Biggest saving"], ["pct", "Highest % off"], ["price-asc", "Price: low to high"], ["price-desc", "Price: high to low"]] as const;
type Sort = (typeof SORTS)[number][0];

export function BundlesView() {
  const types = BUNDLE_TYPES.filter((t) => bundles.some((b) => b.type === t));
  const [type, setType] = useState("All");
  const [sort, setSort] = useState<Sort>("save");
  const shown = useMemo(() => {
    const r = bundles.filter((b) => type === "All" || b.type === type);
    const by: Record<Sort, (a: (typeof r)[0], b: (typeof r)[0]) => number> = { save: (a, b) => b.save - a.save, pct: (a, b) => b.pct - a.pct, "price-asc": (a, b) => a.price - b.price, "price-desc": (a, b) => b.price - a.price };
    return [...r].sort(by[sort]);
  }, [type, sort]);
  const top = PLANS[PLANS.length - 1];

  return (
    <div className="wrap py-8">
      <nav className="text-sm text-mute mb-4"><Link href="/" className="hover:text-ink">Home</Link> / <b className="text-ink">Bundles</b></nav>
      <div className="flex items-end justify-between gap-4 flex-wrap pb-5 border-b-[1.5px] border-ink">
        <div><div className="eyebrow">Bundle &amp; save</div><h1 className="font-display text-4xl md:text-5xl font-bold leading-none mt-2">Combo deals &amp; bundles</h1></div>
        <Link href="/bundles/create" className="btn btn-signal"><PlusI size={16} /> Create your own</Link>
      </div>

      <div className="mt-6 grid md:grid-cols-[1fr_auto] gap-6 items-center bg-brand-dk text-white rounded-[6px] p-6 md:p-8">
        <div>
          <div className="eyebrow !text-gold">Buy together, save more</div>
          <h2 className="font-display text-2xl md:text-3xl font-bold mt-2 leading-tight">Parts picked to work together, for less.</h2>
          <p className="text-white/75 mt-2 max-w-xl">Our team checks every pairing. Across all bundles you can save up to <b className="text-white">{formatBDT(bundles.reduce((s, b) => s + b.save, 0))}</b>.</p>
        </div>
        <ul className="grid grid-cols-3 gap-4 text-sm">
          {[["Compatible", "Checked by us"], ["Free setup", "Windows + drivers"], ["0% EMI", "Selected banks"]].map(([a, b]) => (<li key={a} className="border-l border-white/25 pl-3"><b className="block">{a}</b><span className="text-white/60 text-xs">{b}</span></li>))}
        </ul>
      </div>

      <Link href="/bundles/create" className="mt-4 flex items-center gap-4 flex-wrap bg-white border border-dashed border-signal rounded-[6px] p-5 hover:bg-[#fff8f5] transition-colors">
        <span aria-hidden className="flex items-center gap-1.5">{[0, 1, 2].map((i) => <span key={i} className={`w-9 h-9 rounded-[4px] border-[1.5px] border-signal grid place-items-center text-signal font-bold ${i === 2 ? "bg-signal text-white" : "bg-white"}`}>{i === 2 ? "?" : "+"}</span>)}</span>
        <span className="flex-1 min-w-[220px]">
          <span className="eyebrow !text-signal">New · Build your own</span>
          <strong className="block font-display text-lg mt-0.5">Don&apos;t see the combo you want? Make your own.</strong>
          <small className="text-mute">Pick any 2–4 products, save up to {top.pct}% and choose free gifts.</small>
        </span>
        <span className="btn btn-signal">Start building <ArrowRight size={16} /></span>
      </Link>

      <div className="mt-7 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Bundle type">
          {["All", ...types].map((t) => (
            <button key={t} role="tab" aria-selected={type === t} onClick={() => setType(t)} className={`px-4 h-10 border-[1.5px] text-sm font-semibold ${type === t ? "bg-brand text-white border-brand" : "bg-white border-line hover:border-ink"}`}>
              {t} <span className="font-mono text-xs opacity-70 ml-1">{t === "All" ? bundles.length : bundles.filter((b) => b.type === t).length}</span>
            </button>
          ))}
        </div>
        <label className="text-sm text-mute flex items-center gap-2">Sort
          <select className="field !h-10 !w-auto" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>{SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        </label>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 mt-5">{shown.map((b) => <BundleCard key={b.slug} b={b} />)}</div>
    </div>
  );
}
