"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { ProductArt } from "@/components/ProductArt";
import { byId, formatBDT } from "@/lib/data";
import { useAuth } from "@/lib/auth";
import AuthForm, { type Mode } from "./AuthForm";

const STEPS = [
  ["Track", "every order from the Tangail showroom to your door"],
  ["Keep", "your invoices, payments and what is still due in one place"],
  ["Skip", "retyping your address every time you check out"],
] as const;

/** where to go after signing in: only a path on this site, never "//other.site" or "https://…" */
const safeNext = (n: string | null) => (n && n.startsWith("/") && !n.startsWith("//") && !n.startsWith("/\\") ? n : undefined);

/** a shop-window product tag: a real product from the store, nothing about anyone’s order */
function Tag() {
  const p = byId("p03");
  if (!p) return null;
  const storage = p.storage >= 1024 ? `${p.storage / 1024}TB` : `${p.storage}GB`;
  return (
    <Link href={`/product/${p.slug}`} className="group relative block mx-auto w-full max-w-[400px] -rotate-[1.5deg] hover:rotate-0 transition-transform">
      <div className="bg-white border-[1.5px] border-ink shadow-[7px_7px_0_0_#081621]">
        <div className="relative bg-white border-b-[1.5px] border-ink px-4 pt-6 pb-2">
          <span className="absolute left-3 top-3 font-mono text-[11px] uppercase tracking-[.14em] text-mute">On the shelf</span>
          <ProductArt p={p} className="w-full max-h-[170px]" />
        </div>
        <div className="p-4 flex items-end justify-between gap-4">
          <p className="font-display font-bold text-lg leading-tight">{p.name}<span className="block font-sans font-normal text-[13px] text-mute mt-1">{p.cpu} · {p.ram}GB · {storage}</span><span className="block font-sans font-normal text-[13px] text-mute">{p.gpu}</span></p>
          <b className="font-mono text-lg shrink-0">{formatBDT(p.price)}</b>
        </div>
        {p.stock > 0 && <p className="px-4 pb-4 -mt-1 text-[13px] font-semibold text-pine">● In stock</p>}
      </div>
      <span aria-hidden className="absolute -top-3 left-1/2 -translate-x-1/2 rotate-2 h-6 w-28 bg-gold/70" />
      <span aria-hidden className="absolute -right-3 -top-4 rotate-6 bg-signal text-white font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-1">{p.badge ?? "Popular"}</span>
    </Link>
  );
}

export default function AuthPage({ mode }: { mode: Mode }) {
  const router = useRouter();
  const { ready, customer } = useAuth();
  const reg = mode === "register";
  const next = safeNext(useSearchParams().get("next"));

  useEffect(() => { if (ready && customer) router.replace(next ?? "/account"); }, [ready, customer, next, router]);

  return (
    <div className="wrap py-8 md:py-14">
      <nav aria-label="Breadcrumb" className="text-[13.5px] text-mute font-mono flex items-center gap-2 mb-8">
        <Link href="/" className="hover:text-ink">Home</Link><span aria-hidden>/</span><span className="text-ink">{reg ? "Register" : "Login"}</span>
      </nav>
      <div className="grid lg:grid-cols-[minmax(0,500px)_1fr] gap-10 lg:gap-16 items-start">
        <section className="bg-white border-[1.5px] border-ink p-6 md:p-9 shadow-[7px_7px_0_0_#ef4a23]">
          <AuthForm mode={mode} onSwitch={(m) => router.push(next ? `/${m}?next=${encodeURIComponent(next)}` : `/${m}`)} onDone={() => router.push(next ?? "/account")} />
        </section>
        <aside className="hidden lg:block">
          <p className="font-mono text-xs uppercase tracking-[.16em] text-signal">{reg ? "Free to join" : "Welcome back"}</p>
          <h2 className="font-display text-4xl xl:text-[46px] font-bold leading-[1.04] mt-3 max-w-[18ch]">{reg ? "One number. That is all it takes." : "Your orders, right where you left them."}</h2>
          <ol className="mt-6 space-y-2.5 max-w-[46ch]">
            {STEPS.map(([a, b], i) => (
              <li key={a} className="flex gap-4 items-baseline border-b border-line pb-2.5">
                <span className="font-mono text-[13px] text-mute">0{i + 1}</span>
                <p className="text-[15.5px] text-ink-2"><b className="text-ink">{a}</b> {b}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 mb-4 pl-6"><Tag /></div>
        </aside>
      </div>
    </div>
  );
}
