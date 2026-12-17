"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { Check, ShieldCheck, Truck, RotateCcw, Star, ZoomIn } from "lucide-react";
import { Icon } from "./Icon";
import { LaptopArt } from "./LaptopArt";
import { ProductArt } from "./ProductArt";
import { Stars } from "./ProductCard";
import { emiMonthly, formatBDT, reviewsData, storageLabel, variantsFor, type Product } from "@/lib/data";
import { useStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { ProductQA } from "./ProductQA";
import { customerQA } from "@/lib/qa";
import { ShortSpecs } from "./ShortSpecs";
import { ACC_GUIDE } from "@/lib/accessory";

export function ProductView({ p }: { p: Product }) {
  const acc = p.kind === "accessory";
  const guide = ACC_GUIDE[p.accessoryType ?? ""] ?? [];
  const v = variantsFor(p);
  const [ram, setRam] = useState(v.ram[0].gb);
  const [storage, setStorage] = useState(v.storage[0].gb);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"desc" | "specs" | "reviews" | "qa" | "delivery">("specs");
  const [shot, setShot] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0, w: 0, h: 0 });
  const ZOOM = 2.5;
  const lens = { x: Math.min(Math.max(pos.x, pos.w / ZOOM / 2), pos.w - pos.w / ZOOM / 2), y: Math.min(Math.max(pos.y, pos.h / ZOOM / 2), pos.h - pos.h / ZOOM / 2) };
  // Touch / small screens: tap the photo to zoom in, drag to look around, tap again to zoom out.
  const TZ = 2.6;
  const box = useRef<HTMLDivElement>(null);
  const art = useRef<HTMLDivElement>(null);
  const drag = useRef({ id: -1, sx: 0, sy: 0, ox: 0, oy: 0, moved: false });
  const [mz, setMz] = useState(false);
  const [off, setOff] = useState({ x: 0, y: 0 });
  const small = () => window.matchMedia("(max-width: 1023px)").matches;
  const clamp = (x: number, y: number) => {
    const r = box.current?.getBoundingClientRect();
    const c = art.current;
    if (!r || !c) return { x, y };
    // the zoomed photo must keep covering the frame: limit = half of (zoomed size - frame size)
    const mx = Math.max(0, (TZ * c.offsetWidth - r.width) / 2), my = Math.max(0, (TZ * c.offsetHeight - r.height) / 2);
    return { x: Math.max(-mx, Math.min(mx, x)), y: Math.max(-my, Math.min(my, y)) };
  };
  const pick = (i: number) => { setShot(i); setMz(false); setOff({ x: 0, y: 0 }); };
  const [rv, setRv] = useState({ stars: 5, name: "", text: "" });
  const [sent, setSent] = useState(false);
  const [rvOpen, setRvOpen] = useState(false);
  const { wishlist, compare, toggleWish, toggleCompare, addToCart, say, setCartOpen } = useStore();
  const router = useRouter();

  const unit = p.price + (v.ram.find((x) => x.gb === ram)?.delta ?? 0) + (v.storage.find((x) => x.gb === storage)?.delta ?? 0);
  const old = p.oldPrice ? p.oldPrice + (unit - p.price) : 0;
  const wished = wishlist.includes(p.id);
  const cmp = compare.includes(p.id);

  const share = async () => {
    const url = location.href;
    try {
      if (navigator.share) await navigator.share({ title: p.name, url });
      else { await navigator.clipboard.writeText(url); say("Link copied"); }
    } catch {}
  };
  const add = () => { addToCart({ id: p.id, ram, storage, unit, qty }); setCartOpen(true); };

  const specs: [string, string][] = acc ? [
    ["Brand", p.brand], ["Type", p.accessoryType ?? ""], ["Model", p.name], ["Customer rating", `${p.rating.toFixed(1)} of 5 (${p.reviews} reviews)`], ["Availability", "In stock"], ["Warranty", p.warranty],
  ] : [
    ["Processor", p.cpu], ["Graphics", p.gpu], ["Memory", `${ram} GB`], ["Storage", `${storageLabel(storage)} NVMe SSD`],
    ["Display", p.display], ["Panel", `${p.panel} · ${p.refresh}Hz`], ["Battery", p.battery], ["Weight", `${p.weight} kg`],
    ["Operating system", p.os], ["Warranty", p.warranty], ["Model year", String(p.year)],
  ];
  const dist = [5, 4, 3, 2, 1].map((s) => ({ s, n: Math.round(p.reviews * (s === 5 ? p.rating / 6.5 : s === 4 ? 0.22 : s === 3 ? 0.07 : s === 2 ? 0.03 : 0.015)) }));

  return (
    <div className="wrap mt-5">
      <div className="grid lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-14">
        <div className="lg:sticky lg:top-[150px] self-start relative z-30">
          <div className="relative">
            <div
              ref={box}
              className="bg-white border border-line relative overflow-hidden px-8 py-10 lg:cursor-crosshair"
              style={{ touchAction: mz ? "none" : "pan-y" }}
              onPointerDown={(e) => {
                if (!small()) return;
                drag.current = { id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: off.x, oy: off.y, moved: false };
                if (mz) e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                const d = drag.current;
                if (!small() || d.id !== e.pointerId || !mz) return;
                const dx = e.clientX - d.sx, dy = e.clientY - d.sy;
                if (Math.abs(dx) + Math.abs(dy) > 6) d.moved = true;
                setOff(clamp(d.ox + dx, d.oy + dy));
              }}
              onPointerUp={(e) => {
                const d = drag.current;
                if (!small() || d.id !== e.pointerId) return;
                d.id = -1;
                if (d.moved) return;
                if (mz) { setMz(false); setOff({ x: 0, y: 0 }); return; }
                // zoom in around the tapped point
                const r = e.currentTarget.getBoundingClientRect();
                const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
                setMz(true);
                setOff(clamp(-dx * TZ, -dy * TZ));
              }}
              onPointerCancel={() => { drag.current.id = -1; }}
              onMouseEnter={() => setZoom(true)}
              onMouseLeave={() => setZoom(false)}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setPos({ x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height });
              }}
            >
              <div ref={art} style={{ transform: `translate(${off.x}px, ${off.y}px) scale(${mz ? TZ : 1})`, transition: drag.current.id === -1 ? "transform .25s ease" : "none", willChange: "transform" }}>
                <ProductArt p={p} idx={shot} className="w-full h-auto select-none pointer-events-none" />
              </div>
              <span aria-hidden className="lg:hidden absolute right-2 bottom-2 inline-flex items-center gap-1.5 bg-[rgba(8,22,33,.38)] backdrop-blur-md backdrop-saturate-150 border border-white/40 shadow-[0_4px_14px_rgba(8,22,33,.18),inset_0_1px_0_rgba(255,255,255,.35)] text-white text-[12px] font-semibold px-3 py-1.5 rounded-full pointer-events-none"><ZoomIn size={14} />{mz ? "Drag to move · tap to reset" : "Tap to zoom"}</span>
              {p.badge && <span className="absolute left-0 top-4 bg-ink text-white text-xs font-semibold px-3 py-1 pointer-events-none">{p.badge}</span>}
              {zoom && pos.w > 0 && (
                <span aria-hidden className="hidden lg:block absolute pointer-events-none bg-ink/10 border border-ink/30" style={{ width: pos.w / ZOOM, height: pos.h / ZOOM, left: lens.x - pos.w / ZOOM / 2, top: lens.y - pos.h / ZOOM / 2 }} />
              )}
            </div>
            {zoom && pos.w > 0 && (
              <div aria-hidden className="hidden lg:block absolute z-30 left-full ml-4 top-0 bg-white border border-line shadow-[0_12px_40px_rgba(8,22,33,.18)] overflow-hidden pointer-events-none" style={{ width: pos.w, height: pos.h }}>
                <div className="px-8 py-10 origin-top-left" style={{ width: pos.w, height: pos.h, transform: `translate(${pos.w / 2 - lens.x * ZOOM}px, ${pos.h / 2 - lens.y * ZOOM}px) scale(${ZOOM})` }}>
                  <ProductArt p={p} idx={shot} className="w-full h-auto" />
                </div>
              </div>
            )}
          </div>
          <div className="grid grid-cols-4 gap-2 mt-2">
            {Array.from({ length: Math.min(4, p.images?.length ?? (acc ? 1 : 4)) }, (_, i) => i).map((i) => (
              <button key={i} onClick={() => pick(i)} className={`bg-white p-2 border-[1.5px] ${shot === i ? "border-ink" : "border-line"}`} aria-label={`View ${i + 1}`}>
                <ProductArt p={p} idx={i} className="w-full h-auto" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="eyebrow">{acc ? `${p.brand} · ${p.accessoryType}` : `${p.brand} · ${p.series} · ${p.year}`}</div>
          <h1 className="mt-2 font-display text-3xl md:text-[clamp(1.75rem,_1.4565rem_+_1.304vw,_2.5rem)] font-bold leading-[1.05]">{p.name}</h1>
          <div className="mt-3 flex items-center gap-3 text-sm flex-wrap">
            <Stars value={p.rating} size={15} /><b>{p.rating.toFixed(1)}</b>
            <button onClick={() => setTab("reviews")} className="text-mute underline underline-offset-2">{p.reviews} reviews</button>
            <span className={`ml-auto inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[14px] font-bold text-white ${p.stock > 5 ? "bg-pine" : "bg-signal"}`}><span aria-hidden className="h-2 w-2 rounded-full bg-white/90" />{p.stock > 5 ? "In stock" : `Only ${p.stock} left`}</span>
          </div>
          {acc ? (
            <>
              <p className="mt-4 text-[15px] text-ink-2">{p.blurb}</p>
              {guide.length > 0 && <ul className="mt-3 space-y-2 text-[15px]">{guide.map((g) => <li key={g} className="flex gap-2.5 leading-snug"><span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-signal" />{g}</li>)}</ul>}
            </>
          ) : <ShortSpecs p={p} ram={ram} storage={storage} className="mt-4 space-y-2 text-[15px]" />}

          <div className="mt-6 flex items-baseline gap-3 flex-wrap">
            <span className="font-display text-[clamp(1.75rem,_1.4565rem_+_1.304vw,_2.5rem)] font-bold leading-none">{formatBDT(unit * qty)}</span>
            {qty > 1 && <span className="text-sm text-mute font-mono">{qty} × {formatBDT(unit)}</span>}
            {old > 0 && <span className="text-lg text-mute line-through">{formatBDT(old * qty)}</span>}
            {old > 0 && <span className="font-mono text-xs bg-signal text-white px-2 py-1">SAVE {formatBDT((old - unit) * qty)}</span>}
          </div>
          {unit >= 5000 && <div className="mt-2 text-sm text-ink-2 border-l-[3px] border-brand pl-3">EMI from <b>{formatBDT(emiMonthly(unit * qty, 12))}</b>/month for 12 months · <Link href={`/emi?p=${p.id}&unit=${unit}${qty > 1 ? `&qty=${qty}` : ""}${ram ? `&ram=${ram}` : ""}${storage ? `&storage=${storage}` : ""}#plan`} className="underline">see plans</Link></div>}

          {!acc && <div className="mt-7 space-y-5">
            <div>
              <div className="eyebrow mb-2">Memory</div>
              <div className="flex gap-2">{v.ram.map((o) => (
                <button key={o.gb} onClick={() => setRam(o.gb)} className={`px-4 h-11 border-[1.5px] text-sm font-semibold text-left ${ram === o.gb ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>
                  {o.gb} GB{o.delta > 0 && <span className="ml-2 text-xs font-normal opacity-70">+{formatBDT(o.delta)}</span>}
                </button>))}</div>
            </div>
            <div>
              <div className="eyebrow mb-2">Storage</div>
              <div className="flex gap-2">{v.storage.map((o) => (
                <button key={o.gb} onClick={() => setStorage(o.gb)} className={`px-4 h-11 border-[1.5px] text-sm font-semibold ${storage === o.gb ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>
                  {storageLabel(o.gb)}{o.delta > 0 && <span className="ml-2 text-xs font-normal opacity-70">+{formatBDT(o.delta)}</span>}
                </button>))}</div>
            </div>
          </div>}

          <div className="mt-7 flex gap-2 flex-wrap">
            <div className="flex border-[1.5px] border-ink bg-white h-[46px]">
              <button className="w-10 text-lg" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Less">−</button>
              <span className="w-10 grid place-items-center font-mono">{qty}</span>
              <button className="w-10 text-lg" onClick={() => setQty(Math.min(p.stock, qty + 1))} aria-label="More">+</button>
            </div>
            <button className="btn flex-1 !h-[46px] min-w-[150px]" onClick={add}><Icon name="cart" /> Add to cart</button>
            <button className="btn btn-signal !h-[46px] flex-1 min-w-[130px]" onClick={() => { addToCart({ id: p.id, ram, storage, unit, qty }); router.push("/checkout"); }}>Buy now</button>
          </div>
          <div className={`mt-3 grid gap-2 ${acc ? "grid-cols-1 max-w-[180px]" : "grid-cols-3"}`}>
            {!acc && <button onClick={() => toggleWish(p.id)} className={`btn btn-line btn-sm ${wished ? "!text-signal !border-signal" : ""}`}><Icon name={wished ? "heart-fill" : "heart"} /> {wished ? "Saved" : "Wishlist"}</button>}
            {!acc && <button onClick={() => toggleCompare(p.id)} className={`btn btn-line btn-sm ${cmp ? "!bg-ink !text-white" : ""}`}><Icon name="compare" /> {cmp ? "In compare" : "Compare"}</button>}
            <button onClick={share} className="btn btn-line btn-sm"><Icon name="share" /> Share</button>
          </div>

          <ul className="mt-7 grid gap-3 text-sm border-t border-line pt-5">
            <li className="flex gap-3"><ShieldCheck size={18} className="text-pine shrink-0 mt-0.5" /><span><b>{p.warranty}.</b> Serial number recorded on your invoice.</span></li>
            <li className="flex gap-3"><Truck size={18} className="text-pine shrink-0 mt-0.5" /><span>Same-day delivery in Tangail. 1–3 days nationwide.</span></li>
            <li className="flex gap-3"><RotateCcw size={18} className="text-pine shrink-0 mt-0.5" /><span>7-day replacement if it arrives faulty.</span></li>
          </ul>
        </div>
      </div>

      <div className="mt-16 border-b-[1.5px] border-ink flex gap-6 md:gap-8 overflow-x-auto overflow-y-hidden md:overflow-visible whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {([["specs", "Specifications"], ["desc", "Description"], ["reviews", `Reviews (${p.reviews})`], ["qa", `Q&A${customerQA[p.slug]?.length ? ` (${customerQA[p.slug].length})` : ""}`], ["delivery", "Delivery & warranty"]] as const).map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} className={`pb-3 md:-mb-[1.5px] font-display text-lg md:text-xl font-bold border-b-[3px] ${tab === k ? "border-signal" : "border-transparent text-mute hover:text-ink"}`}>{l}</button>
        ))}
      </div>

      {tab === "desc" && (
        <div className="mt-8 max-w-[820px] text-[16px] text-ink-2 leading-relaxed">
          <p className="text-ink text-lg font-semibold leading-snug">{p.blurb}</p>
          {acc ? (
            <>
              <p className="mt-4">The {p.name} is a {(p.accessoryType ?? "").toLowerCase()} from {p.brand}. It is sold new with the brand warranty. If you are not sure it fits your laptop or phone, call or message the showroom and we will check with you before you order.</p>
              {guide.length > 0 && (<><h3 className="mt-7 font-display text-xl font-bold text-ink">Good to know</h3><ul className="mt-3 space-y-2">{guide.map((g) => <li key={g} className="flex gap-3"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-signal" />{g}</li>)}</ul></>)}
            </>
          ) : (
            <>
          <p className="mt-4">{p.name} is powered by the {p.cpu}{p.gpu ? ` with ${p.gpu} graphics` : ""}, and comes with {p.ram} GB of memory and {storageLabel(p.storage)} of storage. The {p.display} {p.panel} screen is backed by a {p.battery} battery, and the laptop weighs {p.weight} kg. It ships with {p.os}.</p>
          <h3 className="mt-7 font-display text-xl font-bold text-ink">Good for</h3>
          <ul className="mt-3 flex flex-wrap gap-2">{p.uses.map((u) => (<li key={u} className="border border-line bg-white px-3 py-1.5 text-[15px] capitalize">{u === "ultrabook" ? "Travel and ultrabook use" : u}</li>))}</ul>
          </>
          )}
          <h3 className="mt-7 font-display text-xl font-bold text-ink">What you get</h3>
          <ul className="mt-3 space-y-2">{[p.warranty, "Genuine product, serial number on your invoice", "Same-day delivery in Tangail, 1 to 3 days nationwide", "7-day replacement if it arrives faulty"].map((t) => (<li key={t} className="flex gap-2.5"><span aria-hidden className="mt-[9px] h-1.5 w-1.5 shrink-0 bg-signal" />{t}</li>))}</ul>
        </div>
      )}

      {tab === "specs" && (
        <dl className="mt-2 max-w-[860px]">
          {specs.map(([k, val], i) => (
            <div key={k} className={`grid grid-cols-[150px_1fr] md:grid-cols-[220px_1fr] py-3.5 text-[15px] border-b border-line ${i % 2 ? "" : ""}`}>
              <dt className="text-mute font-mono text-[13.5px] uppercase tracking-wider pt-0.5">{k}</dt><dd className="font-medium">{val}</dd>
            </div>
          ))}
        </dl>
      )}

      {tab === "reviews" && (
        <div className="mt-8 grid lg:grid-cols-[300px_1fr] gap-12">
          <div>
            <div className="font-display text-6xl font-bold leading-none">{p.rating.toFixed(1)}</div>
            <div className="mt-2"><Stars value={p.rating} size={18} /></div>
            <div className="text-sm text-mute mt-1">Based on {p.reviews} reviews</div>
            <div className="mt-5 space-y-1.5">
              {dist.map((d) => (
                <div key={d.s} className="flex items-center gap-2 text-xs font-mono"><span className="w-3">{d.s}</span><Star size={11} className="text-gold" fill="currentColor" /><div className="flex-1 h-2 bg-line-2"><div className="h-full bg-ink" style={{ width: `${Math.min(100, (d.n / p.reviews) * 100)}%` }} /></div><span className="w-6 text-right text-mute">{d.n}</span></div>
              ))}
            </div>
            <button type="button" onClick={() => setRvOpen(true)} className="btn btn-line mt-6 w-full lg:w-auto">Write a review</button>
          </div>
          <div>
            <div className="space-y-5">
              {reviewsData.slice(0, 3).map((r) => (
                <div key={r.name} className="border-b border-line pb-5">
                  <div className="flex items-center gap-3"><Stars value={r.stars} /><b className="text-sm">{r.name}</b><span className="text-xs text-mute">Verified buyer</span></div>
                  <p className="mt-2 text-[15px] text-ink-2">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "qa" && <ProductQA p={p} />}

      {tab === "delivery" && (
        <div className="mt-8 grid md:grid-cols-2 gap-10 max-w-[900px] text-[15px] text-ink-2 leading-relaxed">
          <div><h3 className="font-display text-xl font-bold text-ink mb-2">Delivery</h3><p>Tangail town: same day, ৳60. Other districts: 1 to 3 working days via Pathao, SteadFast or RedX, ৳120. Open the parcel in front of the rider and record a short video.</p></div>
          <div><h3 className="font-display text-xl font-bold text-ink mb-2">Warranty</h3><p>{p.warranty}. Claims are handled by the brand’s authorised service centre. Keep your invoice and the box until the first month has passed. We help with paperwork and follow-up.</p></div>
        </div>
      )}

      {rvOpen && (
        <div className="fixed inset-0 z-[100] bg-ink/60 grid place-items-center p-4 overflow-y-auto" onClick={() => setRvOpen(false)}>
          <div role="dialog" aria-modal="true" aria-label="Write a review" className="bg-white w-full max-w-[480px] p-6 relative my-auto" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setRvOpen(false)} aria-label="Close" className="absolute right-3 top-3 h-9 w-9 grid place-items-center hover:bg-paper text-xl leading-none">×</button>
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <div className="font-display text-xl font-bold">Write a review</div>
              <div className="text-sm text-mute mt-0.5">{p.name}</div>
              {sent ? <p className="mt-4 text-pine">Thanks. Your review is waiting for moderation and will appear once approved.</p> : (
                <>
                  <div className="flex gap-1 mt-4">{[1, 2, 3, 4, 5].map((n) => (<button type="button" key={n} onClick={() => setRv({ ...rv, stars: n })} aria-label={`${n} stars`}><Star size={26} className="text-gold" fill={rv.stars >= n ? "currentColor" : "none"} /></button>))}</div>
                  <input required className="field mt-3" placeholder="Your name" value={rv.name} onChange={(e) => setRv({ ...rv, name: e.target.value })} />
                  <textarea required className="field mt-3" rows={4} placeholder="What did you like or not like?" value={rv.text} onChange={(e) => setRv({ ...rv, text: e.target.value })} />
                  <button className="btn mt-4 w-full">Submit review</button>
                </>
              )}
            </form>
          </div>
        </div>
      )}

      <div className="fixed bottom-0 inset-x-0 z-40 bg-white border-t-[1.5px] border-ink p-3 flex items-center gap-3 lg:hidden">
        <div className="flex-1"><div className="text-[13.5px] text-mute font-mono truncate">{p.name}</div><div className="font-display text-xl font-bold leading-none">{formatBDT(unit)}</div></div>
        <button className="btn btn-sm" onClick={add}><Icon name="cart" /> Add</button>
      </div>
    </div>
  );
}
