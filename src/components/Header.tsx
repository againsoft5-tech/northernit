"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Menu, X, ChevronDown, Phone, MapPin } from "lucide-react";
import { Icon, WaBadge } from "./Icon";
import { Logo } from "./Logo";
import { brands, categories, formatBDT, products, useCases } from "@/lib/data";
import { useStore } from "@/lib/store";
import { ProductArt } from "./ProductArt";

function Badge({ n }: { n: number }) {
  if (!n) return null;
  return <span className="absolute -top-1.5 -right-2 min-w-[18px] h-[18px] px-1 grid place-items-center rounded-full bg-signal text-white text-[11.5px] font-bold font-mono">{n}</span>;
}

function SearchBox({ onDone }: { onDone?: () => void }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);
  const hits = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (s.length < 2) return [];
    return products.filter((p) => `${p.name} ${p.brand} ${p.cpu} ${p.gpu} ${p.series}`.toLowerCase().includes(s)).slice(0, 5);
  }, [q]);
  useEffect(() => {
    const h = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const go = (e: React.FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    setOpen(false); onDone?.();
    router.push(`/laptops?q=${encodeURIComponent(q.trim())}`);
  };
  return (
    <div ref={ref} className="relative w-full">
      <form onSubmit={go} className="flex h-11 bg-white rounded-[4px] overflow-hidden">
        <input
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder="Search laptops, brands, RTX 4060, i7, OLED…"
          className="flex-1 px-4 text-sm outline-none bg-transparent min-w-0 text-ink placeholder:text-mute"
          aria-label="Search"
        />
        <button className="w-12 grid place-items-center bg-signal text-white hover:bg-signal-dk transition-colors" aria-label="Search"><Icon name="search" /></button>
      </form>
      {open && hits.length > 0 && (
        <div className="absolute z-50 left-0 right-0 top-full mt-1 bg-white text-ink border-[1.5px] border-ink shadow-[6px_6px_0_rgba(17,20,24,.12)]">
          {hits.map((p) => (
            <Link key={p.id} href={`/product/${p.slug}`} onClick={() => { setOpen(false); setQ(""); onDone?.(); }} className="flex items-center gap-3 px-3 py-2 hover:bg-paper border-b border-line-2 last:border-0">
              <div className="w-14 bg-white p-1"><ProductArt p={p} className="w-full h-auto" /></div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold truncate">{p.name}</div>
                <div className="text-xs text-mute truncate">{p.cpu} · {p.gpu}</div>
              </div>
              <div className="text-sm font-bold">{formatBDT(p.price)}</div>
            </Link>
          ))}
          <Link href={`/laptops?q=${encodeURIComponent(q)}`} onClick={() => { setOpen(false); onDone?.(); }} className="block px-3 py-2 text-sm font-semibold text-signal hover:bg-paper">See all results for “{q}”</Link>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const { cart, wishlist, compare, setCartOpen } = useStore();
  const [mobile, setMobile] = useState(false);
  const [mega, setMega] = useState(false);
  const [msearch, setMsearch] = useState(false);
  const count = cart.reduce((s, l) => s + l.qty, 0);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    document.body.toggleAttribute("data-menu-open", mobile);
    return () => { document.body.style.overflow = ""; document.body.removeAttribute("data-menu-open"); };
  }, [mobile]);

  const nav = [
    { href: "/gaming-laptops", label: "Gaming" },
    { href: "/student-laptops", label: "Student" },
    { href: "/freelancer-laptops", label: "Freelancer" },
    { href: "/business-laptops", label: "Business" },
    { href: "/ultrabooks", label: "Ultrabooks" },
    { href: "/accessories", label: "Accessories" },
    { href: "/bundles", label: "Bundles" },
    { href: "/laptop-finder", label: "Laptop Finder", mark: true },
    { href: "/emi", label: "EMI" },
    { href: "/offers", label: "Offers", hot: true },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="hidden sm:block bg-[#050f17] text-white text-[12.5px]">
        <div className="wrap flex h-9 items-center justify-between gap-4">
          <div className="flex items-center gap-5 min-w-0">
            <a href="tel:+8801718521216" className="flex items-center gap-1.5 hover:text-gold"><Phone size={13} /> <span className="font-mono">01718-521216</span></a>
            <span className="hidden md:flex items-center gap-1.5 text-white/70"><MapPin size={13} /> Showroom open daily, 10 am – 9 pm · Tangail</span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/order-track" className="hidden sm:flex items-center gap-1.5 hover:text-gold"><Icon name="track" className="invert-0" /> Order track</Link>
            <Link href="/offers" className="hidden lg:flex items-center gap-1.5 hover:text-gold"><Icon name="fire" /> Offers &amp; deals</Link>
            <a href="https://wa.me/8801718521216" className="hidden lg:flex items-center gap-1.5 hover:text-gold"><WaBadge size={18} /> WhatsApp</a>
          </div>
        </div>
      </div>

      <div className="bg-ink text-white">
        <div className="wrap flex h-[72px] items-center gap-4 lg:gap-8">
          <button className="lg:hidden -ml-1 p-2" onClick={() => setMobile(true)} aria-label="Menu"><Menu size={22} /></button>
          <Logo light />
          <div className="hidden lg:block flex-1 max-w-[640px] mx-auto"><SearchBox /></div>
          <div className="ml-auto lg:ml-0 flex items-center gap-1 sm:gap-2">
            <button onClick={() => setMsearch((v) => !v)} className="p-2.5 hover:text-signal lg:hidden flex items-center" aria-label="Search" aria-expanded={msearch}>{msearch ? <X size={22} /> : <Icon name="search" className="!w-[23px] !h-[23px]" />}</button>
            <Link href="/offers/year-end-gaming-sale" className="group hidden lg:flex items-center gap-2 p-2.5 text-signal hover:text-white" aria-label="Year-end gaming sale" title="Year-end gaming sale"><Icon name="fire" className="!w-[22px] !h-[22px] offer-blink" /><span className="hidden xl:block text-left text-[12.5px] font-bold leading-[1.15] text-white group-hover:text-signal">Year End<span className="block text-[10.5px] font-semibold tracking-wide opacity-80">gaming sale</span></span></Link>
            <Link href="/compare" className="relative p-2.5 hover:text-signal hidden lg:flex items-center" aria-label="Compare"><Icon name="compare" className="!w-[22px] !h-[22px]" /><Badge n={compare.length} /></Link>
            <Link href="/wishlist" className="relative p-2.5 hover:text-signal hidden sm:flex items-center" aria-label="Wishlist"><Icon name="heart" className="!w-[22px] !h-[22px]" /><Badge n={wishlist.length} /></Link>
            <Link href="/account" className="p-2.5 hover:text-signal hidden sm:flex items-center" aria-label="Account"><Icon name="account" className="!w-[22px] !h-[22px]" /></Link>
            <button onClick={() => setCartOpen(true)} className="relative flex items-center gap-2 p-2.5 hover:text-signal" aria-label="Cart">
              <Icon name="cart" className="!w-[22px] !h-[22px]" /><Badge n={count} />
            </button>
          </div>
        </div>
        {msearch && (
          <div className="lg:hidden absolute inset-x-0 top-full z-10 shadow-[0_10px_22px_rgba(8,22,33,.22)] rise [&_form]:!rounded-none [&_form]:!h-12">
            <SearchBox onDone={() => setMsearch(false)} />
          </div>
        )}
      </div>

      <nav className="hidden lg:block border-b border-line bg-white shadow-[0_1px_2px_rgba(8,22,33,.05)]" onMouseLeave={() => setMega(false)}>
        <div className="wrap flex h-12 items-center gap-7 text-[14px] font-semibold">
          <button onMouseEnter={() => setMega(true)} onClick={() => setMega((v) => !v)} className={`h-full flex items-center gap-2 pr-6 border-r border-line ${mega ? "text-signal" : ""}`}>
            <Menu size={16} /> All Laptops <ChevronDown size={14} className={`transition ${mega ? "rotate-180" : ""}`} />
          </button>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onMouseEnter={() => setMega(false)} className={`relative hover:text-signal ${n.hot ? "text-signal" : ""}`}>
              {n.label}
              {n.mark && <span className="ml-1.5 align-middle text-[11px] bg-pine text-white px-1.5 py-[2px] tracking-wider font-mono">NEW</span>}
            </Link>
          ))}
        </div>
        {mega && (
          <div className="absolute left-0 right-0 bg-white border-y-[1.5px] border-ink shadow-xl rise">
            <div className="wrap grid grid-cols-[1.1fr_1fr_1.3fr] gap-10 py-7">
              <div>
                <div className="eyebrow mb-3">By brand</div>
                <ul className="grid grid-cols-2 gap-y-2 text-[14.5px]">
                  {brands.map((b) => (<li key={b}><Link onClick={() => setMega(false)} href={`/brand/${b.toLowerCase()}`} className="hover:text-signal hover:underline underline-offset-4">{b}</Link></li>))}
                </ul>
              </div>
              <div>
                <div className="eyebrow mb-3">By use</div>
                <ul className="space-y-2 text-[14.5px]">
                  {useCases.map((u) => (<li key={u.key}><Link onClick={() => setMega(false)} href={`/${u.slug}`} className="hover:text-signal">{u.label} <span className="text-mute text-xs">· {u.line}</span></Link></li>))}
                </ul>
              </div>
              <div className="border-l border-line pl-10">
                <div className="eyebrow mb-3">Not sure?</div>
                <p className="font-display text-xl font-semibold leading-snug">Tell us your budget and what you do. We narrow 22 laptops down to three.</p>
                <Link onClick={() => setMega(false)} href="/laptop-finder" className="btn btn-sm mt-4">Open Laptop Finder</Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {mobile && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setMobile(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-[86%] max-w-[360px] bg-paper overflow-y-auto rise">
            <div className="flex items-center justify-between p-4 border-b border-line"><Logo /><button onClick={() => setMobile(false)} aria-label="Close"><X /></button></div>
            <div className="p-4 space-y-1 font-display text-lg font-semibold">
              <Link onClick={() => setMobile(false)} href="/laptops" className="block py-2.5 border-b border-line-2">All Laptops</Link>
              {nav.map((n) => (<Link key={n.href} onClick={() => setMobile(false)} href={n.href} className={`block py-2.5 border-b border-line-2 ${n.hot ? "text-signal" : ""}`}>{n.label}</Link>))}
            </div>
            <div className="p-4 pt-1">
              <div className="eyebrow mb-2">Brands</div>
              <div className="flex flex-wrap gap-2">{brands.map((b) => (<Link key={b} onClick={() => setMobile(false)} href={`/brand/${b.toLowerCase()}`} className="px-3 py-1.5 border border-line bg-white text-sm">{b}</Link>))}</div>
              <div className="mt-6 grid grid-cols-3 gap-2 text-sm text-center">
                <Link onClick={() => setMobile(false)} href="/account" className="border border-line bg-white py-3 flex flex-col items-center gap-1"><Icon name="account" /> Account</Link>
                <Link onClick={() => setMobile(false)} href="/wishlist" className="border border-line bg-white py-3 flex flex-col items-center gap-1"><Icon name="heart" /> Wishlist</Link>
                <Link onClick={() => setMobile(false)} href="/order-track" className="border border-line bg-white py-3 flex flex-col items-center gap-1"><Icon name="track" /> Track</Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
