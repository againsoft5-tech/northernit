"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { Icon } from "./Icon";
import { Range } from "./Range";
import { LaptopArt } from "./LaptopArt";
import { ProductArt } from "./ProductArt";
import { ProductCard } from "./ProductCard";
import { heroSlides } from "@/lib/banners";
import { formatBDT, products, type Product } from "@/lib/data";
import { activeEmiBanks, emiInstalment, emiTotal } from "@/lib/emi";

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
        <div className="eyebrow mt-6">2 · Budget up to <b className="text-ink text-sm font-sans">{formatBDT(budget)}</b></div>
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

export function EmiBand() {
  const [price, setPrice] = useState(120000);
  const [bankId, setBankId] = useState(activeEmiBanks.find((b) => b.slug === "brac-bank")?.id ?? activeEmiBanks[0].id);
  const bank = activeEmiBanks.find((b) => b.id === bankId)!;
  const [months, setMonths] = useState(12);
  const plan = bank.plans.find((p) => p.months === months) ?? bank.plans[bank.plans.length - 1];
  return (
    <div className="border-[1.5px] border-ink bg-white grid md:grid-cols-[1fr_1.4fr]">
      <div className="p-7 md:p-10 bg-brand-dk text-white">
        <div className="eyebrow !text-gold">EMI, in plain numbers</div>
        <h2 className="mt-3 font-display text-4xl font-bold leading-tight">See the monthly figure before you walk in.</h2>
        <p className="mt-4 text-white/70 max-w-[40ch]">Pick your bank and your laptop’s price. We show the instalment for each tenure that bank offers.</p>
        <Link href="/emi" className="btn btn-line !text-white !border-white/60 hover:!bg-white hover:!text-brand-dk mt-6">EMI terms &amp; banks</Link>
      </div>
      <div className="p-7 md:p-10">
        <label className="eyebrow block">Your bank</label>
        <select value={bankId} onChange={(e) => setBankId(+e.target.value)} className="mt-2 w-full h-11 border-[1.5px] border-line px-3 font-semibold bg-white">
          {activeEmiBanks.map((b) => (<option key={b.id} value={b.id}>{b.name}</option>))}
        </select>
        <div className="mt-5 flex justify-between items-baseline"><span className="eyebrow">Laptop price</span><span className="font-display text-3xl font-bold">{formatBDT(price)}</span></div>
        <Range min={30000} max={350000} step={1000} value={price} onChange={setPrice} label="Price" className="mt-3" />
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {bank.plans.map((pl) => (
            <button key={pl.months} onClick={() => setMonths(pl.months)} className={`text-left p-3 border-[1.5px] ${plan.months === pl.months ? "border-signal bg-signal/5" : "border-line hover:border-ink"}`}>
              <div className="font-mono text-[12.5px] text-mute">{pl.months} months · {pl.rate}%</div>
              <div className="font-display text-[17px] font-bold mt-1">{formatBDT(emiInstalment(price, pl))}</div>
              <div className="text-[12.5px] text-mute">per month</div>
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink-2">Total payable over {plan.months} months: <b>{formatBDT(emiTotal(price, plan))}</b> ({plan.rate}% charge).</p>
        <p className="mt-2 text-xs text-mute">Indicative only. Final rate, fee and eligibility are set by your bank.</p>
      </div>
    </div>
  );
}
