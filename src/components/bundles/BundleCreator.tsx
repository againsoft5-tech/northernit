"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Check, Search, Share2, X } from "lucide-react";
import { Icon } from "../Icon";
import { GiftIcon, ItemArt, Plus } from "./Parts";
import { GIFTS, PLANS, bundleLineId, catalogue, customBundle, fitGifts, giftOf, itemOf, planFor, type CItem } from "@/lib/bundles";
import { formatBDT } from "@/lib/data";
import { useStore } from "@/lib/store";

const PAGE = 12;
const TABS = ["All", "Laptops", "Mouse", "Keyboard", "Headphone", "Gamepad", "Charger", "Storage", "Cooler"];
const inTab = (i: CItem, t: string) => t === "All" || (t === "Laptops" ? i.kind === "laptop" : i.a?.type === t);

export function BundleCreator() {
  const sp = useSearchParams();
  const router = useRouter();
  const { addToCart, setCartOpen, say } = useStore();

  const initialIds = useMemo(() => (sp.get("items") ?? "").split(/[.,]/).filter((i) => itemOf(i)?.inStock).slice(0, 4), []); // eslint-disable-line react-hooks/exhaustive-deps
  const asked = Number(sp.get("size"));
  const [size, setSize] = useState(() => planFor(Math.max(asked, initialIds.length))?.size ?? Math.max(PLANS[0].size, initialIds.length));
  const [ids, setIds] = useState<string[]>(initialIds);
  const [gifts, setGifts] = useState<string[]>(() => fitGifts((sp.get("gifts") ?? "").split(",").filter(Boolean), planFor(size)!));
  const [name, setName] = useState((sp.get("name") ?? "").slice(0, 40));
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("All");
  const [limit, setLimit] = useState(PAGE);
  const [share, setShare] = useState(false);
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("");
  const shared = !!sp.get("items") && initialIds.length > 0;

  const plan = planFor(size)!;
  const items = ids.map((i) => itemOf(i)!).filter(Boolean);
  const bundle = ids.length === size ? customBundle(ids, gifts) : null;
  const chosen = gifts.map((g) => giftOf(g)!).filter(Boolean);
  const giftsReady = gifts.length === plan.picks;
  const canBuy = !!bundle && giftsReady;
  const giftValue = chosen.reduce((s, g) => s + g.value, 0);
  const subtotal = items.reduce((s, i) => s + i.price, 0);
  const left = size - ids.length;
  const full = left <= 0;

  // the address bar is the bundle: sharing is copying the URL
  const query = `size=${size}${ids.length ? `&items=${ids.join(".")}` : ""}&gifts=${gifts.join(",")}${name.trim() ? `&name=${encodeURIComponent(name.trim())}` : ""}`;
  useEffect(() => { window.history.replaceState(null, "", `?${query}`); setOrigin(window.location.origin); setCopied(false); }, [query]);
  const link = `${origin}/bundles/create?${query}`;
  const shareText = `${name.trim() || "My custom bundle"}: ${size} products for ${bundle ? formatBDT(bundle.price) : ""}${chosen.length ? ` + free ${chosen.map((g) => g.name).join(" & ")}` : ""} at Northern IT`;

  const hits = useMemo(() => {
    const term = q.trim().toLowerCase();
    return catalogue.filter((i) => inTab(i, tab) && (!term || `${i.name} ${i.tag}`.toLowerCase().includes(term)));
  }, [q, tab]);
  const results = hits.slice(0, limit);

  const choosePlan = (n: number) => { setSize(n); setIds((c) => c.slice(0, n)); setGifts((g) => fitGifts(g, planFor(n)!)); setShare(false); };
  const toggleGift = (id: string) => setGifts((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id].slice(-plan.picks)));
  const toggle = (i: CItem) => setIds((c) => (c.includes(i.id) ? c.filter((x) => x !== i.id) : c.length < size ? [...c, i.id] : c));
  const add = (go: boolean) => {
    if (!bundle) return;
    addToCart({ id: bundleLineId(bundle), unit: bundle.price });
    say("Bundle added to cart");
    if (go) router.push("/checkout"); else setCartOpen(true);
  };
  const copy = async () => { try { await navigator.clipboard.writeText(link); setCopied(true); } catch { window.prompt("Copy this link:", link); } };

  return (
    <div className="wrap py-8">
      <nav className="text-sm text-mute mb-4"><Link href="/" className="hover:text-ink">Home</Link> / <Link href="/bundles" className="hover:text-ink">Bundles</Link> / <b className="text-ink">Create your bundle</b></nav>
      <div className="pb-5 border-b-[1.5px] border-ink">
        <div className="eyebrow">Build your own combo</div>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-none mt-2">Create your bundle</h1>
        <p className="text-ink-2 mt-3 max-w-2xl">Choose a bundle size, pick your products, and get a bundle discount plus free gifts of your choice.</p>
      </div>

      {shared && <div className="mt-5 flex gap-3 items-center bg-[#eef2fb] border border-brand/30 rounded-[6px] p-4 text-sm"><Share2 size={18} className="text-brand shrink-0" /><span><b>Someone shared this bundle with you.</b> Add it to your cart as it is, or swap products to make it yours.</span></div>}

      {/* 1. size */}
      <div className="mt-6 grid sm:grid-cols-3 gap-3" role="tablist" aria-label="Bundle size">
        {PLANS.map((p) => {
          const on = size === p.size;
          return (
            <button key={p.size} role="tab" aria-selected={on} onClick={() => choosePlan(p.size)} className={`relative text-left rounded-[6px] border-[1.5px] p-4 flex items-center gap-4 transition-colors ${on ? "bg-white border-signal shadow-[0_0_0_3px_rgba(239,74,35,.12)]" : "bg-white border-line hover:border-ink"}`}>
              <span className={`w-14 h-14 rounded-[4px] grid place-items-center text-center leading-none shrink-0 ${on ? "bg-signal text-white" : "bg-paper text-ink"}`}><span><b className="block font-display text-2xl">{p.size}</b><span className="text-[11px]">items</span></span></span>
              <span>
                <strong className="block font-display text-lg">{p.size}-product bundle</strong>
                <em className="not-italic text-pine font-bold text-sm">Save {p.pct}%</em>
                <small className="block text-mute text-[13px]">{p.picks} free gift{p.picks > 1 ? "s" : ""}{p.premium ? ", premium included" : ""}</small>
              </span>
              {on && <i className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-signal text-white grid place-items-center"><Check size={12} strokeWidth={3} /></i>}
            </button>
          );
        })}
      </div>

      {/* 2. gifts */}
      <section className="mt-6 bg-white border border-line rounded-[6px] p-5" aria-label="Choose your free gifts">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h2 className="font-display text-xl font-bold">Choose {plan.picks > 1 ? `any ${plan.picks} free gifts` : "your free gift"}</h2>
          <span className={`font-mono text-sm px-2 py-1 border ${giftsReady ? "border-pine text-pine" : "border-line text-mute"}`}>{gifts.length}/{plan.picks} chosen</span>
        </div>
        <ul className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 mt-4">
          {[...GIFTS_SORTED(plan.premium)].map((g) => {
            const on = gifts.includes(g.id);
            const locked = !!g.premium && !plan.premium;
            return (
              <li key={g.id}>
                <button disabled={locked} aria-pressed={on} onClick={() => toggleGift(g.id)} title={locked ? "Premium gift: choose the 4-product bundle to unlock" : undefined}
                  className={`relative w-full h-full p-3 border-[1.5px] rounded-[4px] text-center flex flex-col items-center gap-1.5 ${on ? "border-signal bg-[#fff6f3]" : "border-line bg-white hover:border-ink"} ${locked ? "opacity-45 cursor-not-allowed" : ""}`}>
                  {g.premium && <span className="absolute top-1 left-1 text-[10.5px] font-bold bg-gold text-ink px-1 rounded-[2px]">PREMIUM</span>}
                  {on && <i className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-signal text-white grid place-items-center"><Check size={10} strokeWidth={3} /></i>}
                  <span className="w-11 h-11 rounded-full bg-paper grid place-items-center mt-2 text-ink"><GiftIcon g={g} /></span>
                  <b className="text-[13px] leading-tight">{g.name}</b>
                  <small className="text-mute text-[12px]">{locked ? "4-item bundle only" : `Worth ${formatBDT(g.value)}`}</small>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="grid lg:grid-cols-[1fr_380px] gap-8 mt-6 items-start">
        <div className="min-w-0">
          {/* slots */}
          <div className="bg-white border border-line rounded-[6px] p-5">
            <div className="flex items-stretch gap-2 flex-wrap sm:flex-nowrap">
              {Array.from({ length: size }, (_, k) => {
                const it = items[k];
                return (
                  <div key={it ? it.id : `e${k}`} className="flex items-center gap-2 flex-1 min-w-[120px]">
                    {k > 0 && <Plus className="hidden sm:grid" />}
                    {it ? (
                      <div className="relative flex-1 min-w-0 border border-line rounded-[4px] p-2 bg-paper">
                        <button onClick={() => setIds((c) => c.filter((x) => x !== it.id))} aria-label={`Remove ${it.name}`} className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-ink text-white grid place-items-center z-10"><X size={13} /></button>
                        <div className="aspect-square grid place-items-center bg-white"><ItemArt i={it} /></div>
                        <b className="block text-[12.5px] leading-tight mt-1.5 line-clamp-2 min-h-[2.4em]" title={it.name}>{it.name}</b>
                        <em className="not-italic font-mono text-[13px]">{formatBDT(it.price)}</em>
                      </div>
                    ) : (
                      <button onClick={() => document.getElementById("cb-search")?.focus()} disabled={k > ids.length} className="flex-1 min-w-0 aspect-[4/5] border-[1.5px] border-dashed border-line rounded-[4px] grid place-items-center text-center text-mute text-sm hover:border-signal hover:text-signal disabled:opacity-50 disabled:hover:border-line disabled:hover:text-mute">
                        <span><span className="w-9 h-9 mx-auto mb-1 rounded-full border-[1.5px] border-current grid place-items-center text-xl leading-none">+</span>Add product {k + 1}<small className="block text-[12px] opacity-75">{k === ids.length ? "Pick from the list below" : "Required"}</small></span>
                      </button>
                    )}
                  </div>
                );
              })}
              {plan.picks > 0 && (
                <div className="flex items-center gap-2 flex-1 min-w-[120px]">
                  <Plus className="hidden sm:grid !bg-pine" />
                  <div className={`relative flex-1 min-w-0 border rounded-[4px] p-2 ${bundle ? "border-pine bg-[#eef8f2]" : "border-dashed border-line bg-paper"}`}>
                    <span className="absolute top-1.5 left-1.5 text-[10.5px] font-bold bg-pine text-white px-1.5 rounded-[2px]">FREE</span>
                    <div className="aspect-square grid place-items-center text-ink-2"><div className="flex flex-wrap gap-2 justify-center">{chosen.length ? chosen.map((g) => <GiftIcon key={g.id} g={g} size={chosen.length > 1 ? 30 : 44} />) : <span className="text-3xl text-mute">?</span>}</div></div>
                    <b className="block text-[12.5px] leading-tight mt-1.5 min-h-[2.4em]">{chosen.length ? chosen.map((g) => g.name).join(" + ") : "Choose above"}</b>
                    <em className="not-italic font-mono text-[13px]"><s className="text-mute">{formatBDT(giftValue)}</s> ৳0</em>
                    {!bundle && <small className="block text-[11.5px] text-mute">Unlocks with {size} products</small>}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* picker */}
          <section className="mt-5 bg-white border border-line rounded-[6px] p-5" aria-label="Choose products">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <h2 className="font-display text-xl font-bold">{full ? "Your bundle is complete" : `Choose product ${ids.length + 1} of ${size}`} <span className="font-mono text-sm text-mute font-normal ml-1">{ids.length}/{size} selected</span></h2>
              <div className="relative w-full sm:w-72"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-mute" /><input id="cb-search" className="field !pl-9" value={q} onChange={(e) => { setQ(e.target.value); setLimit(PAGE); }} placeholder="Search products, brands, models" aria-label="Search products" /></div>
            </div>
            <div className="flex gap-2 overflow-x-auto no-scrollbar mt-4 pb-1" role="tablist" aria-label="Category">
              {TABS.map((t) => (<button key={t} role="tab" aria-selected={tab === t} onClick={() => { setTab(t); setLimit(PAGE); }} className={`px-3.5 h-9 shrink-0 text-sm font-semibold border ${tab === t ? "bg-brand text-white border-brand" : "bg-white border-line hover:border-ink"}`}>{t}</button>))}
            </div>
            {results.length ? (
              <ul className="mt-4 divide-y divide-line-2 border border-line-2">
                {results.map((i) => {
                  const on = ids.includes(i.id);
                  return (
                    <li key={i.id} className={`flex items-center gap-3 p-3 ${on ? "bg-[#eef2fb]" : ""}`}>
                      <span className="w-16 h-16 shrink-0 bg-white border border-line-2 p-1 grid place-items-center"><ItemArt i={i} /></span>
                      <span className="flex-1 min-w-0"><b className="block text-[14.5px] leading-snug line-clamp-2">{i.name}</b><small className="text-mute text-[12.5px]">{i.tag}</small></span>
                      <b className="font-mono text-sm shrink-0">{formatBDT(i.price)}</b>
                      <button onClick={() => toggle(i)} disabled={!on && full} title={!on && full ? `This bundle holds ${size} products. Remove one or pick a bigger bundle.` : undefined} className={`btn btn-sm shrink-0 ${on ? "btn-line" : ""}`}>{on ? <><Check size={14} /> Added</> : "Add"}</button>
                    </li>
                  );
                })}
              </ul>
            ) : <div className="mt-4 p-8 text-center text-mute border border-dashed border-line"><b className="block text-ink">No products match</b>Try another search or category.</div>}
            {hits.length > results.length && <button className="btn btn-line w-full mt-3" onClick={() => setLimit((l) => l + PAGE)}>Show more ({hits.length - results.length} left)</button>}
          </section>
        </div>

        {/* summary */}
        <aside className="bg-white border-[1.5px] border-ink p-5 lg:sticky lg:top-[150px]">
          <div className="flex items-center justify-between gap-2 text-sm"><span className="font-bold">{size}-product bundle</span><em className="not-italic text-pine font-bold">−{plan.pct}% + {plan.picks} free gift{plan.picks > 1 ? "s" : ""}</em></div>
          <label className="block mt-4"><span className="text-sm font-semibold">Bundle name <small className="text-mute font-normal">(optional)</small></span><input className="field mt-1" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} placeholder="e.g. My gaming setup" /></label>

          {items.length ? (
            <ul className="mt-4 text-sm divide-y divide-line-2">
              {items.map((i) => <li key={i.id} className="py-1.5 flex justify-between gap-3"><span className="line-clamp-1">{i.name}</span><em className="not-italic font-mono shrink-0">{formatBDT(i.price)}</em></li>)}
              {chosen.map((g) => <li key={g.id} className="py-1.5 flex justify-between gap-3 text-pine"><span>{g.name}</span><em className="not-italic font-bold">{bundle ? "FREE" : "Locked"}</em></li>)}
            </ul>
          ) : <p className="mt-4 text-sm text-mute">Your bundle is empty. Add {size} products to unlock {plan.pct}% off{plan.picks > 0 ? ` and ${plan.picks > 1 ? `${plan.picks} free gifts` : "a free gift"}` : ""}.</p>}

          <dl className="mt-4 pt-4 border-t border-line space-y-1.5 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-mono">{formatBDT(subtotal)}</dd></div>
            <div className="flex justify-between text-pine"><dt>Bundle discount (−{plan.pct}%)</dt><dd className="font-mono">{bundle ? `−${formatBDT(bundle.save)}` : "—"}</dd></div>
            <div className="flex justify-between"><dt>Free gift{chosen.length > 1 ? "s" : ""} ({chosen.length})</dt><dd className="font-mono">{bundle && chosen.length ? `${formatBDT(giftValue)} value` : "—"}</dd></div>
            <div className="flex justify-between font-display text-xl font-bold border-t-[1.5px] border-ink pt-3 mt-2"><dt>Bundle price</dt><dd>{formatBDT(bundle ? bundle.price : subtotal)}</dd></div>
          </dl>

          <p className={`mt-3 text-[13px] ${canBuy ? "text-pine font-semibold" : "text-mute"}`}>
            {bundle
              ? giftsReady ? `Bundle complete! You save ${formatBDT(bundle.save)}${chosen.length ? ` plus ${chosen.length} free gift${chosen.length > 1 ? "s" : ""} worth ${formatBDT(giftValue)}` : ""}.` : `Choose ${plan.picks - gifts.length} more free gift${plan.picks - gifts.length > 1 ? "s" : ""} above to continue.`
              : `Add ${left} more product${left > 1 ? "s" : ""} to complete your bundle and unlock your free gift${plan.picks > 1 ? "s" : ""}.`}
          </p>

          <button className="btn !h-12 w-full mt-4 disabled:opacity-45" disabled={!canBuy} onClick={() => add(false)}><Icon name="cart" /> Add bundle to cart</button>
          <div className="grid grid-cols-2 gap-2 mt-2">
            <button className="btn btn-line disabled:opacity-45" disabled={!canBuy} onClick={() => add(true)}>Buy now</button>
            <button className="btn btn-line disabled:opacity-45" disabled={!canBuy} onClick={() => setShare((s) => !s)} aria-expanded={share}><Share2 size={15} /> Share</button>
          </div>

          {share && canBuy && (
            <div className="mt-3 p-3 bg-paper border border-line-2 text-sm">
              <span className="text-mute">Anyone with this link can view and buy your bundle.</span>
              <div className="flex gap-1.5 mt-2"><input readOnly className="field !h-9 text-xs" value={link} onFocus={(e) => e.target.select()} aria-label="Bundle link" /><button onClick={copy} className="btn btn-sm !h-9">{copied ? "Copied" : "Copy"}</button></div>
              <div className="flex gap-3 mt-2 text-[13px] font-semibold">
                <a href={`https://wa.me/?text=${encodeURIComponent(`${shareText}\n${link}`)}`} target="_blank" rel="noopener noreferrer" className="text-[#128c4a] hover:underline">WhatsApp</a>
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}`} target="_blank" rel="noopener noreferrer" className="text-[#1877F2] hover:underline">Facebook</a>
                <a href={`mailto:?subject=${encodeURIComponent("Check out this bundle")}&body=${encodeURIComponent(`${shareText}\n${link}`)}`} className="hover:underline">Email</a>
              </div>
            </div>
          )}
          {ids.length > 0 && <button className="block mx-auto mt-3 text-sm text-mute hover:text-signal" onClick={() => { setIds([]); setShare(false); }}>Clear bundle</button>}
        </aside>
      </div>
    </div>
  );
}

/** premium gifts first when the plan unlocks them */
function GIFTS_SORTED(premium: boolean) {
  return [...GIFTS].sort((a, b) => (premium ? +!!b.premium - +!!a.premium : 0));
}
