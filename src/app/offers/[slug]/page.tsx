import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronDown } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { BundleCard } from "@/components/bundles/BundleCard";
import { OfferArt } from "@/components/offers/OfferArt";
import { Countdown } from "@/components/offers/Countdown";
import { CopyCode } from "@/components/offers/CopyCode";
import { bundles } from "@/lib/bundles";
import { findOffer, fmtRange, leftLabel, offerProducts, offers, statusOf, toneClass } from "@/lib/offers";

export const dynamic = "force-dynamic";
export function generateStaticParams() { return offers.map((o) => ({ slug: o.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const o = findOffer((await params).slug);
  return { title: o ? `${o.title} · Offers` : "Offer not found" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const o = findOffer((await params).slug);
  if (!o) notFound();
  const now = Date.now();
  const s = statusOf(o, now);
  const list = offerProducts(o);
  const t = toneClass[o.tone];
  const others = offers.filter((x) => x.slug !== o.slug && statusOf(x, now) !== "ended").slice(0, 3);

  return (
    <>
      <nav aria-label="Breadcrumb" className="wrap pt-5 text-[13.5px] text-mute font-mono flex items-center gap-2 min-w-0">
        <Link href="/" className="hover:text-ink shrink-0">Home</Link><span aria-hidden>/</span>
        <Link href="/offers" className="hover:text-ink shrink-0">Offers</Link><span aria-hidden>/</span>
        <span aria-current="page" className="text-ink min-w-0 truncate">{o.title}</span>
      </nav>

      {/* compact offer header: everything about the offer in one short band, so the products start right below */}
      <section className="wrap mt-3">
        <div className={`relative overflow-hidden rounded-[12px] ${t.bg} ${t.text} px-4 py-4 md:px-6 md:py-5 ${s === "ended" ? "grayscale opacity-80" : ""}`}>
          <span aria-hidden className="absolute -right-14 -top-14 h-44 w-44 rounded-full border-[22px] border-white/10" />
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-6">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-[12px] font-semibold px-2.5 py-0.5 rounded-full ${t.chip}`}>{o.type}</span>
                <span className={`text-[12px] font-bold px-2.5 py-0.5 rounded-full ${s === "live" ? "bg-pine text-white" : s === "soon" ? "bg-gold text-ink" : "bg-white/80 text-ink"}`}>{s === "live" ? "Live now" : s === "soon" ? "Coming soon" : "Ended"}</span>
                <span className="text-[13px] opacity-85">{fmtRange(o)} · {leftLabel(o, now)}</span>
              </div>
              <h1 className="mt-2 font-display text-2xl md:text-[clamp(1.75rem,_1.4rem_+_1.2vw,_2.5rem)] font-bold leading-[1.05]">{o.title}</h1>
              <p className="mt-1 font-semibold text-[17px] md:text-lg">{o.value}</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 md:justify-end">
              {s === "live" && <Countdown to={o.end} compact />}
              {s === "soon" && <Countdown to={o.start} label="Starts in" compact />}
              {o.code && s !== "ended" && <CopyCode code={o.code} />}
              {s === "ended" && <Link href="/offers" className="inline-flex items-center h-11 px-5 rounded-[6px] bg-white text-ink font-semibold">See live offers</Link>}
            </div>
          </div>
        </div>
      </section>

      {(list.length > 0 || o.bundles) && (
        <section className="wrap mt-5">
          <div className="flex items-end justify-between gap-3 mb-5">
            <h2 className="font-display text-2xl md:text-3xl font-bold">{o.bundles ? "Ready-made bundles" : "Laptops in this offer"} <span className="text-mute text-lg font-sans font-normal">({o.bundles ? bundles.length : list.length})</span></h2>
          </div>
          {o.bundles ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{bundles.slice(0, 6).map((b) => <BundleCard key={b.slug} b={b} />)}</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
          )}
        </section>
      )}

      <section className="wrap mt-12">
        <h2 className="font-display text-2xl md:text-3xl font-bold">About this offer</h2>
        <p className="mt-3 text-lg text-ink-2 leading-relaxed max-w-[70ch]">{o.summary}</p>
      </section>

      {o.steps.length > 0 && (
        <section className="wrap mt-12">
          <h2 className="font-display text-2xl md:text-3xl font-bold">How to get this offer</h2>
          <ol className="mt-5 grid md:grid-cols-3 gap-4">
            {o.steps.map((x, i) => (
              <li key={i} className="bg-white border border-line rounded-[10px] p-5">
                <span className="h-9 w-9 rounded-full bg-ink text-white grid place-items-center font-mono font-bold">{i + 1}</span>
                <p className="mt-3 leading-relaxed">{x}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="wrap mt-12 grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="font-display text-2xl md:text-3xl font-bold">Terms &amp; conditions</h2>
          <ul className="mt-5 space-y-3">
            {o.terms.map((x) => (
              <li key={x} className="flex gap-3 leading-relaxed"><Check size={18} className="mt-1 shrink-0 text-pine" />{x}</li>
            ))}
          </ul>
        </div>
        {o.faq.length > 0 && (
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold">Questions</h2>
            <div className="mt-5 border-t border-line">
              {o.faq.map(([q, a]) => (
                <details key={q} className="group border-b border-line py-4">
                  <summary className="flex items-center justify-between gap-4 font-semibold cursor-pointer list-none">{q}<ChevronDown size={18} className="shrink-0 transition group-open:rotate-180" /></summary>
                  <p className="mt-2 text-ink-2 leading-relaxed">{a}</p>
                </details>
              ))}
            </div>
          </div>
        )}
      </section>

      {others.length > 0 && (
        <section className="wrap mt-14">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-5">More offers</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {others.map((x) => (
              <Link key={x.slug} href={`/offers/${x.slug}`} className="group bg-white border border-line rounded-[10px] overflow-hidden hover:border-ink transition">
                <OfferArt o={x} />
                <div className="p-4 flex items-center justify-between gap-3"><span className="font-display font-bold leading-snug group-hover:text-brand">{x.title}</span><span className="text-sm text-signal font-semibold shrink-0">{leftLabel(x, now)}</span></div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
