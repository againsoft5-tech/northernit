"use client";
import Link from "next/link";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { ProductArt } from "./ProductArt";
import { AccessoryArt } from "./Bundle";
import { useStore } from "@/lib/store";
import { accessories, byId, formatBDT, storageLabel } from "@/lib/data";
import { bundleOfLine } from "@/lib/bundles";
import { ItemArt } from "./bundles/Parts";
import { usePathname } from "next/navigation";

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, setQty, removeLine } = useStore();
  const total = cart.reduce((s, l) => s + l.unit * l.qty, 0);
  return (
    <div className={`fixed inset-0 z-[60] ${cartOpen ? "" : "pointer-events-none"}`} aria-hidden={!cartOpen}>
      <div onClick={() => setCartOpen(false)} className={`absolute inset-0 bg-ink/50 transition-opacity ${cartOpen ? "opacity-100" : "opacity-0"}`} />
      <aside className={`absolute right-0 top-0 bottom-0 w-full max-w-[420px] bg-paper flex flex-col transition-transform duration-300 ${cartOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between px-5 h-16 border-b border-line">
          <div className="font-display text-xl font-bold">Your cart <span className="font-mono text-sm text-mute">({cart.reduce((s, l) => s + l.qty, 0)})</span></div>
          <button onClick={() => setCartOpen(false)} aria-label="Close cart"><X /></button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {cart.length === 0 ? (
            <div className="p-8 text-center text-mute">
              <Icon name="cart" className="!w-10 !h-10 opacity-30" />
              <p className="mt-3">Your cart is empty.</p>
              <Link onClick={() => setCartOpen(false)} href="/laptops" className="btn btn-sm mt-5">Browse laptops</Link>
            </div>
          ) : cart.map((l) => {
            const p = byId(l.id);
            const acc = accessories.find((a) => a.id === l.id);
            const bd = bundleOfLine(l.id);
            const name = bd?.name ?? p?.name ?? acc?.name ?? "Item";
            return (
              <div key={`${l.id}-${l.ram}-${l.storage}`} className="flex gap-3 p-4 border-b border-line-2">
                <div className="w-24 shrink-0 bg-white border border-line-2 p-1.5 self-start">
                  {bd ? <div className="grid grid-cols-2 gap-1">{bd.items.slice(0, 4).map((i) => <span key={i.id} className="aspect-square grid place-items-center overflow-hidden"><ItemArt i={i} /></span>)}</div> : p ? <ProductArt p={p} className="w-full h-auto" /> : <AccessoryArt a={acc ?? { name, hue: 0 }} className="w-full h-auto aspect-square" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                  <Link href={bd ? (bd.custom ? "/bundles/create" : `/bundles/${bd.slug}`) : p ? `/product/${p.slug}` : acc ? `/accessories/${acc.slug}` : "/accessories"} onClick={() => setCartOpen(false)} className="font-semibold text-sm leading-snug hover:text-signal block min-w-0">{name}</Link>
                  <button onClick={() => removeLine(l.id, l.ram, l.storage)} aria-label="Remove from cart" title="Remove" className="shrink-0 -mt-1 -mr-1 h-8 w-8 grid place-items-center text-mute hover:text-signal-dk hover:bg-signal/10 rounded-full transition-colors"><Trash2 size={17} /></button>
                  </div>
                  {bd && <div className="text-xs text-mute mt-0.5 leading-snug">{bd.items.map((i) => i.name).join(" + ")}{bd.gifts?.length ? ` + free ${bd.gifts.map((g) => g.name).join(", ")}` : ""}</div>}
                  {p && <div className="text-xs text-mute mt-0.5">{l.ram} GB · {storageLabel(l.storage ?? p.storage)}</div>}
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center border border-line bg-white">
                      <button className="h-8 w-8 grid place-items-center" onClick={() => setQty(l.id, l.qty - 1, l.ram, l.storage)} aria-label="Decrease"><Minus size={13} /></button>
                      <span className="w-7 text-center text-sm font-mono">{l.qty}</span>
                      <button className="h-8 w-8 grid place-items-center" onClick={() => setQty(l.id, l.qty + 1, l.ram, l.storage)} aria-label="Increase"><Plus size={13} /></button>
                    </div>
                    <div className="font-bold">{formatBDT(l.unit * l.qty)}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {cart.length > 0 && (
          <div className="border-t-[1.5px] border-ink p-5 bg-white">
            <div className="flex justify-between text-lg font-display font-bold"><span>Subtotal</span><span>{formatBDT(total)}</span></div>
            <p className="text-xs text-mute mt-1">Delivery and coupon applied at checkout.</p>
            <div className="grid grid-cols-2 gap-2 mt-4">
              <Link href="/cart" onClick={() => setCartOpen(false)} className="btn btn-line">View cart</Link>
              <Link href="/checkout" onClick={() => setCartOpen(false)} className="btn btn-signal">Checkout</Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

export function Toast() {
  const { toast } = useStore();
  return (
    <div className={`fixed bottom-24 lg:bottom-5 left-1/2 -translate-x-1/2 z-[70] transition-all duration-300 ${toast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"}`}>
      <div className="bg-ink text-white px-5 py-3 text-sm font-semibold border-l-4 border-signal shadow-xl">{toast}</div>
    </div>
  );
}

export function CompareBar() {
  const { compare, clearCompare } = useStore();
  const path = usePathname();
  if (compare.length === 0 || path === "/compare") return null;
  return (
    <div className="fixed bottom-[80px] lg:bottom-0 inset-x-0 z-[45] bg-ink text-white border-t-2 border-signal rise">
      <div className="wrap flex items-center gap-4 h-14">
        <Icon name="compare" />
        <span className="text-sm"><b>{compare.length}</b> selected to compare <span className="text-white/50">(max 4)</span></span>
        <button onClick={clearCompare} className="text-xs text-white/60 hover:text-white ml-auto">Clear</button>
        <Link href="/compare" className="btn btn-sm btn-signal">Compare now</Link>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-white pb-[90px] lg:pb-0">
      <div className="wrap py-12 md:py-14 grid grid-cols-2 gap-x-6 gap-y-10 md:gap-12 text-center md:text-left md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="col-span-2 md:col-span-1 flex flex-col items-center md:items-start">
          <Logo light />
          <p className="mt-5 text-white/65 max-w-[34ch] leading-relaxed">Laptops and laptop accessories, sold by people who will still pick up the phone after you’ve paid. Genuine stock, official warranty, Tangail showroom.</p>
          <div className="flex gap-2.5 mt-6 justify-center md:justify-start">
            {([
              ["facebook", "Facebook", "#1877F2"],
              ["instagram", "Instagram", "linear-gradient(45deg,#FEDA75 0%,#FA7E1E 25%,#D62976 50%,#962FBF 75%,#4F5BD5 100%)"],
              ["youtube", "YouTube", "#FF0000"],
              ["tiktok", "TikTok", "#000"],
              ["whatsapp", "WhatsApp", "#25D366"],
            ] as const).map(([n, label, bg]) => (
              <a key={n} href="#" aria-label={label} title={label} style={{ background: bg }} className={`h-10 w-10 rounded-full grid place-items-center text-white transition-transform hover:-translate-y-0.5 hover:shadow-[0_6px_14px_rgba(0,0,0,.4)] ${n === "tiktok" ? "ring-1 ring-white/40" : ""}`}><Icon name={n} className="!w-[19px] !h-[19px]" /></a>
            ))}
          </div>
        </div>
        <div>
          <div className="eyebrow !text-white/45 mb-4">Shop</div>
          <ul className="space-y-2.5 text-[14.5px]">
            {[["All laptops", "/laptops"], ["Gaming", "/gaming-laptops"], ["Student", "/student-laptops"], ["Freelancer", "/freelancer-laptops"], ["Business", "/business-laptops"], ["Ultrabooks", "/ultrabooks"], ["Accessories", "/accessories"]].map(([t, h]) => (
              <li key={h}><Link href={h} className="text-white/80 hover:text-white hover:underline underline-offset-4">{t}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="eyebrow !text-white/45 mb-4">Help</div>
          <ul className="space-y-2.5 text-[14.5px]">
            {[["Laptop Finder", "/laptop-finder"], ["EMI calculator", "/emi"], ["Order tracking", "/order-track"], ["Warranty", "/page/warranty"], ["Delivery", "/page/delivery"], ["Refund & returns", "/page/refund"], ["Blog", "/blog"], ["Contact", "/contact"]].map(([t, h]) => (
              <li key={h}><Link href={h} className="text-white/80 hover:text-white hover:underline underline-offset-4">{t}</Link></li>
            ))}
          </ul>
        </div>
        <div className="col-span-2 md:col-span-1">
          <div className="eyebrow !text-white/45 mb-4">Visit or call</div>
          <address className="not-italic text-[14.5px] text-white/80 leading-relaxed">
            Northern IT<br />Tangail, Bangladesh<br />
            <span className="text-white/50">Daily 10 am – 9 pm</span>
          </address>
          <div className="mt-4 space-y-1.5 font-mono text-[14px]">
            <a className="block hover:text-gold" href="tel:+8801718521216">+880 1718-521216</a>
            <a className="block hover:text-gold" href="tel:+8801716680433">+880 1716-680433</a>
          </div>
          <div className="eyebrow !text-white/45 mt-6 mb-2">We accept</div>
          <div className="flex flex-wrap gap-1.5 justify-center md:justify-start">
            {([["bkash", "bKash"], ["nagad", "Nagad"], ["rocket", "Rocket"], ["visa", "VISA"], ["mastercard", "Mastercard"], ["amex", "American Express"], ["dbbl", "DBBL Nexus"]] as const).map(([f, t]) => (
              <span key={f} title={t} className="bg-white rounded-[3px] h-8 px-2 flex items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/payments/${f}.png`} alt={t} className="h-5 w-auto" loading="lazy" />
              </span>
            ))}
            <span className="border border-white/25 rounded-[3px] h-8 px-2.5 flex items-center text-[12.5px] font-mono">Cash on delivery</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap py-5 flex flex-col md:flex-row flex-wrap items-center justify-between gap-2 md:gap-3 text-center text-[13px] text-white/55">
          <span>© 2026 Northern IT. All rights reserved.</span>
          <span className="flex gap-5"><Link href="/page/privacy" className="hover:text-white">Privacy</Link><Link href="/page/terms" className="hover:text-white">Terms</Link></span>
          <span>Developed by <a href="https://www.againsoft.com" target="_blank" rel="noopener" className="text-white hover:text-signal font-semibold">Againsoft</a></span>
        </div>
      </div>
    </footer>
  );
}
