"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronRight, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { Icon } from "./Icon";
import { Range } from "./Range";
import { PriceInput } from "./PriceInput";
import { ItemArt } from "./bundles/Parts";
import { bundleLineId, bundleOfLine, bundles, catalogue, itemOf } from "@/lib/bundles";
import { useStore } from "@/lib/store";
import { LaptopArt } from "./LaptopArt";
import { ProductArt } from "./ProductArt";
import { ProductCard } from "./ProductCard";
import { heroSlides } from "@/lib/banners";
import { formatBDT, products, storageLabel, variantsFor, type Product } from "@/lib/data";
import { EMI_KEY, EMI_MIN, activeEmiBanks, emiInstalment, emiTotal, lineKey, type EmiGroup } from "@/lib/emi";

export function HeroSlider() {
  const [i, setI] = useState(0);
  const [pause, setPause] = useState(false);
  const slides = heroSlides;
  useEffect(() => {
    if (pause) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [pause, slides.length]);
  const s = slides[i];
  return (
    <div className="relative overflow-hidden border border-line aspect-[860/416] bg-white" onMouseEnter={() => setPause(true)} onMouseLeave={() => setPause(false)}>
      <Link key={i} href={s.href} className="block h-full w-full rise">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={s.image} alt={s.alt} className="h-full w-full object-cover" />
      </Link>
      <div className="absolute left-4 md:left-6 bottom-3 flex gap-2 z-10">
        {slides.map((_, k) => (
          <button key={k} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} className={`h-[3px] transition-all ${k === i ? "w-10 bg-ink" : "w-5 bg-ink/30"}`} />
        ))}
      </div>
      <div className="absolute right-3 bottom-3 hidden sm:flex z-10">
        <button onClick={() => setI((i + slides.length - 1) % slides.length)} aria-label="Previous" className="h-9 w-9 grid place-items-center bg-white/70 hover:bg-ink hover:text-white border border-ink/20"><Icon name="left-arrow" /></button>
        <button onClick={() => setI((i + 1) % slides.length)} aria-label="Next" className="h-9 w-9 grid place-items-center bg-white/70 hover:bg-ink hover:text-white border border-ink/20 border-l-0"><Icon name="right-arrow" /></button>
      </div>
    </div>
  );
}

export function FinderTeaser() {
  const router = useRouter();
  const [use, setUse] = useState("student");
  const [budget, setBudget] = useState(90000);
  const uses = [["student", "Study"], ["gaming", "Gaming"], ["freelancer", "Creative work"], ["business", "Office"], ["ultrabook", "Travel light"]];
  const match = products.filter((p) => p.uses.includes(use as Product["uses"][number]) && p.price <= budget).length;
  const chips = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(true);
  const check = () => { const e = chips.current; if (e) setMore(e.scrollLeft + e.clientWidth < e.scrollWidth - 4); };
  useEffect(() => { check(); window.addEventListener("resize", check); return () => window.removeEventListener("resize", check); }, []);
  return (
    <div className="bg-ink text-white p-7 md:p-10 grid grid-cols-[minmax(0,1fr)] md:grid-cols-[1fr_1.1fr] gap-10 items-center">
      <div>
        <div className="eyebrow !text-gold">Laptop Finder</div>
        <h2 className="mt-3 font-display text-4xl md:text-[clamp(1.9375rem,_1.6196rem_+_1.413vw,_2.75rem)] font-bold leading-[1.05]">Don’t know what to buy? Answer two questions.</h2>
        <p className="mt-4 text-white/65 max-w-[44ch]">We’ll rank our stock by what matters for your use and show why each laptop made the list.</p>
      </div>
      <div className="bg-white text-ink p-6 min-w-0">
        <div className="eyebrow">1 · What will you mainly do?</div>
        <div className="relative mt-3 max-sm:-mx-6">
          <div ref={chips} onScroll={check} className="flex gap-2 no-scrollbar max-sm:overflow-x-auto max-sm:px-6 sm:flex-wrap">
            {uses.map(([k, l]) => (
              <button key={k} onClick={() => setUse(k)} className={`px-3.5 h-10 shrink-0 whitespace-nowrap border-[1.5px] text-sm font-semibold ${use === k ? "bg-ink text-white border-ink" : "border-line hover:border-ink"}`}>{l}</button>
            ))}
          </div>
          {more && (
            <button
              type="button"
              aria-label="More options"
              onClick={() => chips.current?.scrollBy({ left: 140, behavior: "smooth" })}
              className="sm:hidden absolute right-0 top-0 h-10 w-12 flex items-center justify-end pr-2 bg-gradient-to-l from-white from-45% to-transparent text-signal"
            >
              <ChevronRight size={22} strokeWidth={2.6} />
            </button>
          )}
        </div>
        <div className="eyebrow mt-6">2 · Budget up to <PriceInput value={budget} min={40000} max={350000} onCommit={setBudget} label="Budget amount" className="text-sm font-sans font-bold" /></div>
        <Range min={40000} max={350000} step={5000} value={budget} onChange={setBudget} label="Budget" className="mt-3" />
        <div className="flex justify-between text-xs text-mute font-mono"><span>৳40k</span><span>৳350k</span></div>
        <div className="mt-5 flex items-center justify-between gap-3 max-sm:flex-col max-sm:items-stretch">
          <span className="text-sm text-ink-2 max-sm:text-center"><b>{match}</b> {match === 1 ? "laptop fits" : "laptops fit"}</span>
          <button className="btn btn-signal max-sm:w-full" onClick={() => router.push(`/laptop-finder?use=${use}&budget=${budget}`)}>Show my matches <Icon name="right-arrow" /></button>
        </div>
      </div>
    </div>
  );
}

export function ProductTabs() {
  const [tab, setTab] = useState(0);
  const tabs = [
    { t: "New arrivals", list: products.filter((p) => p.year === 2025).sort((a, b) => b.id.localeCompare(a.id)).slice(0, 8) },
    { t: "Best sellers", list: [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 8) },
    { t: "Deals", list: products.filter((p) => p.oldPrice).slice(0, 8) },
  ];
  return (
    <div>
      <div className="flex items-end justify-between border-b-[1.5px] border-ink gap-4">
        <div className="flex gap-6 md:gap-7 overflow-x-auto no-scrollbar min-w-0 -mb-px">
          {tabs.map((x, i) => (
            <button key={x.t} onClick={() => setTab(i)} className={`pb-3 -mb-[1.5px] shrink-0 whitespace-nowrap font-display text-xl md:text-2xl font-bold border-b-[3px] transition-colors ${tab === i ? "border-signal text-ink" : "border-transparent text-mute hover:text-ink"}`}>{x.t}</button>
          ))}
        </div>
        <Link href="/laptops" className="pb-3 shrink-0 whitespace-nowrap text-sm font-semibold hover:text-signal flex items-center gap-1.5">View all <Icon name="right-arrow" /></Link>
      </div>
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
        {tabs[tab].list.map((p) => (<ProductCard key={p.id} p={p} />))}
      </div>
    </div>
  );
}

type EmiItem = { id: string; unit: number; qty?: number; ram?: number; storage?: number };

/** Type a product name, pick it, and the EMI band switches to that product. */
function EmiSearch({ onPick }: { onPick: (id: string) => void }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const rows = [
    ...catalogue.filter((i) => i.price >= EMI_MIN).map((i) => ({ id: i.id, name: i.name, tag: i.tag, price: i.price, art: i })),
    ...bundles.map((b) => ({ id: bundleLineId(b), name: b.name, tag: `Bundle · ${b.items.length} items`, price: b.price, art: b.items[0] })),
  ];
  const hits = words.length ? rows.filter((r) => words.every((w) => `${r.name} ${r.tag}`.toLowerCase().includes(w))).slice(0, 6) : [];
  return (
    <div className="relative mt-6 max-w-[420px]" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mute pointer-events-none" />
      <input
        value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)}
        placeholder="Search a product to add it" aria-label="Search a product for EMI"
        className="w-full h-12 pl-10 pr-3 bg-white text-ink placeholder:text-mute outline-none border-[1.5px] border-transparent focus:border-signal"
      />
      {open && words.length > 0 && (
        <ul className="absolute z-10 left-0 right-0 top-full mt-1 bg-white text-ink shadow-xl border border-line max-h-[340px] overflow-auto slim-scroll">
          {hits.length === 0 && <li className="px-4 py-3 text-sm text-mute">No product matches “{q}”. EMI starts at {formatBDT(EMI_MIN)}.</li>}
          {hits.map((i) => (
            <li key={i.id}>
              <button type="button" onClick={() => { onPick(i.id); setQ(""); setOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-paper focus:bg-paper outline-none">
                <span className="h-11 w-14 shrink-0 border border-line bg-white p-0.5 grid place-items-center overflow-hidden"><ItemArt i={i.art} className="max-h-full" /></span>
                <span className="min-w-0 flex-1"><span className="block text-sm font-semibold leading-snug truncate">{i.name}</span><span className="block text-xs text-mute">{i.tag}</span></span>
                <span className="font-mono text-sm shrink-0">{formatBDT(i.price)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function EmiBand({ item: itemProp }: { item?: EmiItem | null }) {
  const router = useRouter();
  const { addToCart, setCartOpen, cart } = useStore();
  const [picked, setPicked] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState(false); // the product we arrived with was removed with the cross
  const pickedIt = picked ? itemOf(picked) : null;
  const pickedBd = picked ? bundleOfLine(picked) : null;
  const item: EmiItem | null | undefined = (dismissed ? null : itemProp) ?? (pickedIt ? { id: pickedIt.id, unit: pickedIt.price } : pickedBd ? { id: picked!, unit: pickedBd.price } : null);
  const it = item ? itemOf(item.id) : null;
  const bd = item ? bundleOfLine(item.id) : null; // a bundle is financed as one priced product
  const shown = it
    ? { name: it.name, href: it.href, art: <div className="w-28"><ItemArt i={it} /></div> }
    : bd
      ? { name: bd.name, href: bd.custom ? "/bundles/create" : `/bundles/${bd.slug}`, art: <div className="flex -space-x-2">{bd.items.slice(0, 3).map((x) => (<span key={x.id} className="h-14 w-16 bg-white border border-line p-1 grid place-items-center overflow-hidden"><ItemArt i={x} className="max-h-full" /></span>))}</div> }
      : null;
  const pick = (id: string) => {
    const o = itemOf(id), v = o?.p ? variantsFor(o.p) : null;
    setRam(v?.ram[0].gb); setStorage(v?.storage[0].gb); setOff([]); setPicked(id);
  };
  const [free, setPrice] = useState(120000);
  const locked = !!(item && shown);
  // a laptop can be re-configured right here; accessories have no variants
  const vars = it?.p ? variantsFor(it.p) : null;
  const [ram, setRam] = useState(item?.ram && vars?.ram.some((x) => x.gb === item.ram) ? item.ram : vars?.ram[0].gb);
  const [storage, setStorage] = useState(item?.storage && vars?.storage.some((x) => x.gb === item.storage) ? item.storage : vars?.storage[0].gb);
  const price = !locked ? free : vars && it?.p ? it.p.price + (vars.ram.find((x) => x.gb === ram)?.delta ?? 0) + (vars.storage.find((x) => x.gb === storage)?.delta ?? 0) : item!.unit;
  const me = { id: item?.id ?? "", ram: vars ? ram : undefined, storage: vars ? storage : undefined };
  // other things already in the cart can share this one card swipe
  const others = locked ? cart.filter((l) => (itemOf(l.id) || bundleOfLine(l.id)) && l.unit * l.qty >= EMI_MIN && lineKey(l) !== lineKey(me)) : [];
  const [off, setOff] = useState<string[]>([]);
  const joined = others.filter((l) => !off.includes(lineKey(l)));
  const extra = joined.reduce((s, l) => s + l.unit * l.qty, 0);
  const qty = item?.qty ?? 1; // quantity chosen on the product page
  const fin = price * qty + extra;
  const hold = () => {
    const group: EmiGroup = { bankId, months: plan.months, lines: [lineKey(me), ...joined.map(lineKey)] };
    sessionStorage.setItem(EMI_KEY, JSON.stringify(group));
    addToCart({ ...me, unit: price, qty });
  };
  const [bankId, setBankId] = useState(activeEmiBanks.find((b) => b.slug === "brac-bank")?.id ?? activeEmiBanks[0].id);
  const bank = activeEmiBanks.find((b) => b.id === bankId)!;
  const [months, setMonths] = useState(12);
  const plan = bank.plans.find((p) => p.months === months) ?? bank.plans[bank.plans.length - 1];
  return (
    <div className="border-[1.5px] border-ink bg-white grid md:grid-cols-[1fr_1.4fr]">
      <div className="p-7 md:p-10 bg-brand-dk text-white">
        <div className="eyebrow !text-gold">EMI, in plain numbers</div>
        {locked && shown ? (
          <>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight">Your EMI plan</h2>
            <div className="relative mt-5 bg-white text-ink p-4 pr-11 flex gap-4 items-center">
              <button type="button" aria-label="Remove this product and pick another" title="Pick another product" onClick={() => { setPicked(null); setDismissed(true); setOff([]); }} className="absolute top-2 right-2 h-7 w-7 grid place-items-center text-mute hover:text-white hover:bg-signal"><X size={16} strokeWidth={2.4} /></button>
              <div className="shrink-0">{shown.art}</div>
              <div className="min-w-0"><div className="font-bold leading-snug">{shown.name}</div><div className="font-display text-xl font-bold mt-1">{formatBDT(price)}{qty > 1 && <span className="ml-2 text-sm font-mono font-normal text-mute">× {qty}</span>}</div></div>
            </div>
            {vars && (
              <div className="mt-4 space-y-3">
                {([["Memory", vars.ram, ram, setRam, (g: number) => `${g} GB`], ["Storage", vars.storage, storage, setStorage, storageLabel]] as const).map(([label, opts, cur, set, fmt]) => (
                  <div key={label}>
                    <div className="eyebrow !text-white/60 mb-1.5">{label}</div>
                    <div className="flex flex-wrap gap-2">
                      {opts.map((o) => (
                        <button key={o.gb} type="button" onClick={() => set(o.gb)} className={`px-3.5 h-10 border-[1.5px] text-sm font-semibold ${cur === o.gb ? "bg-white text-ink border-white" : "border-white/35 text-white hover:border-white"}`}>
                          {fmt(o.gb)}{o.delta > 0 && <span className="ml-1.5 text-xs font-normal opacity-70">+{formatBDT(o.delta)}</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
            {others.length > 0 && (
              <div className="mt-5 border border-white/25 p-3.5">
                <div className="eyebrow !text-gold">Already in your cart</div>
                <p className="text-xs text-white/60 mt-1">Tick what goes into this EMI order: one card, one bank, one plan. Unticked items stay in your cart for a separate order.</p>
                <ul className="mt-2.5 space-y-2">
                  {others.map((l) => {
                    const k = lineKey(l), on = !off.includes(k), o = { name: itemOf(l.id)?.name ?? bundleOfLine(l.id)?.name ?? l.id };
                    return (
                      <li key={k}>
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input type="checkbox" checked={on} onChange={() => setOff(on ? [...off, k] : off.filter((x) => x !== k))} className="h-[18px] w-[18px] shrink-0 accent-[#ef4a23]" />
                          <span className="min-w-0 flex-1 text-sm leading-snug">{o.name}{l.qty > 1 && <span className="text-white/60"> × {l.qty}</span>}</span>
                          <span className="font-mono text-sm shrink-0">{formatBDT(l.unit * l.qty)}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            <p className="mt-4 text-white/70 text-sm">{bd ? "The whole bundle is financed at its bundle price. " : "The price follows the option you pick. "}Choose your bank and tenure, add it to your cart, and checkout will already have them selected.</p>
            {picked
              ? <button type="button" onClick={() => setPicked(null)} className="btn btn-line !text-white !border-white/60 hover:!bg-white hover:!text-brand-dk mt-5">Change product</button>
              : <Link href={shown.href} className="btn btn-line !text-white !border-white/60 hover:!bg-white hover:!text-brand-dk mt-5">Back to product</Link>}
          </>
        ) : (
          <>
            <h2 className="mt-3 font-display text-4xl font-bold leading-tight">See the monthly figure before you walk in.</h2>
            <p className="mt-4 text-white/70 max-w-[40ch]">Pick your bank and your laptop’s price. We show the instalment for each tenure that bank offers.</p>
            <EmiSearch onPick={pick} />
            <Link href="/emi" className="btn btn-line !text-white !border-white/60 hover:!bg-white hover:!text-brand-dk mt-5">EMI terms &amp; banks</Link>
          </>
        )}
      </div>
      <div className="p-7 md:p-10">
        <label className="eyebrow block">Your bank</label>
        <select value={bankId} onChange={(e) => setBankId(+e.target.value)} className="mt-2 w-full h-11 border-[1.5px] border-line px-3 font-semibold bg-white">
          {activeEmiBanks.map((b) => (<option key={b.id} value={b.id}>{b.name}</option>))}
        </select>
        {locked ? (
          <>
          <div className="mt-5 flex justify-between items-baseline"><span className="eyebrow">{extra > 0 ? "Total to finance" : "Product price"}</span><span className="font-display text-3xl font-bold">{formatBDT(fin)}</span></div>
          {extra > 0 && <div className="text-xs text-mute text-right mt-0.5">This product {formatBDT(price * qty)} + {joined.length} from your cart {formatBDT(extra)}</div>}
          </>
        ) : (
          <>
            <div className="mt-5 flex justify-between items-baseline"><span className="eyebrow">Laptop price</span><PriceInput value={price} min={30000} max={350000} onCommit={setPrice} label="Laptop price" className="font-display text-3xl font-bold text-right" /></div>
            <Range min={30000} max={350000} step={1000} value={price} onChange={setPrice} label="Price" className="mt-3" />
          </>
        )}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {bank.plans.map((pl) => (
            <button key={pl.months} onClick={() => setMonths(pl.months)} className={`text-left p-3 border-[1.5px] ${plan.months === pl.months ? "border-signal bg-signal/5" : "border-line hover:border-ink"}`}>
              <div className="font-mono text-[12.5px] text-mute">{pl.months} months · {pl.rate}%</div>
              <div className="font-display text-[17px] font-bold mt-1">{formatBDT(emiInstalment(fin, pl))}</div>
              <div className="text-[12.5px] text-mute">per month</div>
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink-2">Total payable over {plan.months} months: <b>{formatBDT(emiTotal(fin, plan))}</b> ({plan.rate}% charge).</p>
        <p className="mt-2 text-xs text-mute">Indicative only. Final rate, fee and eligibility are set by your bank.</p>
        {locked && (
          <div className="mt-5 flex flex-wrap gap-2">
            <button className="btn flex-1 min-w-[150px]" onClick={() => { hold(); setCartOpen(true); }}>Add to cart</button>
            <button className="btn btn-signal flex-1 min-w-[190px]" onClick={() => { hold(); router.push("/checkout"); }}>Buy with {plan.months}-month EMI</button>
          </div>
        )}
      </div>
    </div>
  );
}
