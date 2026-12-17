import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { BadgeCheck, Truck, Wrench } from "lucide-react";
import { AddBundle } from "@/components/bundles/AddBundle";
import { BundleCard } from "@/components/bundles/BundleCard";
import { GiftIcon, ItemArt, Plus } from "@/components/bundles/Parts";
import { bundleBySlug, bundles } from "@/lib/bundles";
import { emiMonthly, formatBDT } from "@/lib/data";

export const generateStaticParams = () => bundles.map((b) => ({ slug: b.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = bundleBySlug((await params).slug);
  return b ? { title: `${b.name} — save ${formatBDT(b.save)}`, description: b.tagline } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const b = bundleBySlug((await params).slug);
  if (!b) notFound();
  const more = bundles.filter((x) => x.slug !== b.slug).sort((x, y) => +(y.type === b.type) - +(x.type === b.type)).slice(0, 3);
  return (
    <div className="wrap py-8">
      <nav className="text-sm text-mute mb-5"><Link href="/" className="hover:text-ink">Home</Link> / <Link href="/bundles" className="hover:text-ink">Bundles</Link> / <b className="text-ink">{b.name}</b></nav>

      <div className="grid lg:grid-cols-[1.25fr_1fr] gap-8">
        <div className="relative bg-white border border-line rounded-[6px] p-6 md:p-8 flex flex-col">
          <span className="absolute top-4 right-4 bg-ink text-white font-mono text-sm px-2.5 py-1 rounded-[3px]">-{b.pct}%</span>
          {b.items.length <= 3 && (
            <div className={`pt-8 flex items-center gap-2 my-auto ${b.items.length === 3 ? "max-sm:hidden" : ""}`}>
              {b.items.map((i, k) => (
                <Fragment key={i.id}>
                  {k > 0 && <Plus />}
                  <Link href={i.href} title={i.name} className={`min-w-0 relative bg-paper border border-line-2 rounded-[4px] p-3 pb-8 h-[170px] sm:h-[250px] grid place-items-center ${k === 0 && b.items.length > 2 ? "flex-[1.35]" : "flex-1"}`}>
                    <div className="w-full max-h-full"><ItemArt i={i} /></div>
                    <span className="absolute bottom-2 left-3 right-3 truncate text-[12px] font-mono text-mute uppercase">{i.name}</span>
                  </Link>
                </Fragment>
              ))}
            </div>
          )}
          {b.items.length >= 3 && (
          <div className={`pt-6 flex flex-col gap-3 ${b.items.length === 3 ? "sm:hidden" : ""}`}>
            <Link href={b.items[0].href} title={b.items[0].name} className="block bg-paper border border-line-2 rounded-[4px] p-6 relative">
              <div className="max-w-[460px] mx-auto"><ItemArt i={b.items[0]} /></div>
              <span className="absolute bottom-2 left-3 text-[12px] font-mono text-mute uppercase">{b.items[0].name}</span>
            </Link>
            <div className="relative flex items-center gap-3">
              <div className="absolute left-1/2 -top-[18px] z-10 -translate-x-1/2 pointer-events-none"><Plus /></div>
              {b.items.slice(1).map((i, k) => (
                <Fragment key={i.id}>
                  <Link href={i.href} title={i.name} className="flex-1 min-w-0 aspect-square bg-paper border border-line-2 rounded-[4px] p-2 grid place-items-center"><ItemArt i={i} /></Link>
                </Fragment>
              ))}
            </div>
          </div>
          )}
        </div>

        <div>
          <div className="eyebrow">{b.type} bundle · {b.items.length} items</div>
          <h1 className="font-display text-3xl md:text-4xl font-bold leading-tight mt-2">{b.name}</h1>
          <p className="text-ink-2 mt-3">{b.tagline}</p>

          <div className="mt-5 bg-white border border-line rounded-[6px] p-5">
            <div className="flex items-end gap-3 flex-wrap">
              <b className="font-display text-4xl leading-none">{formatBDT(b.price)}</b>
              <s className="text-mute font-mono">{formatBDT(b.total)}</s>
              <span className="text-[13px] font-bold text-white bg-signal px-2 py-1 rounded-[3px]">Save {formatBDT(b.save)}</span>
            </div>
            <p className="text-sm text-mute mt-2">EMI from <b className="text-ink">{formatBDT(emiMonthly(b.price, 12))}/mo</b> over 12 months{!b.custom && <> · <Link href={`/emi?b=${b.slug}#plan`} className="underline text-ink">see plans</Link></>}</p>
          </div>

          {!!b.gifts?.length && (
            <div className="mt-4 border border-pine/40 bg-[#eef8f2] rounded-[6px] p-4">
              <div className="font-bold text-pine text-sm mb-2">Free gift{b.gifts.length > 1 ? "s" : ""} with this bundle</div>
              {b.gifts.map((g) => (<div key={g.id} className="flex items-center gap-3 text-sm py-1"><GiftIcon g={g} /><b className="flex-1">{g.name}</b><s className="text-mute font-mono">{formatBDT(g.value)}</s><em className="not-italic text-pine font-bold">FREE</em></div>))}
            </div>
          )}

          <div className="mt-5"><AddBundle b={b} /></div>
          <ul className="mt-5 grid grid-cols-3 gap-2 text-[13px]">
            {[[BadgeCheck, "Compatibility checked"], [Truck, "Same-day in Tangail"], [Wrench, "Official warranty"]].map(([I, t]) => { const Ic = I as typeof Truck; return (<li key={t as string} className="flex items-center gap-2 text-ink-2"><Ic size={18} className="text-brand shrink-0" />{t as string}</li>); })}
          </ul>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-8 mt-10">
        <section>
          <h2 className="font-display text-2xl font-bold mb-3">What&apos;s in this bundle</h2>
          <ul className="bg-white border border-line rounded-[6px] divide-y divide-line-2">
            {b.items.map((i, k) => (
              <li key={i.id} className="flex items-center gap-4 p-4">
                <span className="w-6 h-6 rounded-full bg-ink text-white text-xs font-mono grid place-items-center shrink-0">{k + 1}</span>
                <Link href={i.href} className="w-20 h-20 shrink-0 bg-paper border border-line-2 p-1.5 grid place-items-center"><ItemArt i={i} /></Link>
                <div className="flex-1 min-w-0">
                  <div className="eyebrow">{i.tag}</div>
                  <Link href={i.href} className="font-bold leading-snug hover:text-brand">{i.name}</Link>
                </div>
                <strong className="font-mono">{formatBDT(i.price)}</strong>
              </li>
            ))}
          </ul>
        </section>
        <aside className="self-start bg-white border-[1.5px] border-ink p-5">
          <div className="font-display text-xl font-bold mb-3">Price breakdown</div>
          <div className="space-y-1.5 text-sm">
            {b.items.map((i) => (<div key={i.id} className="flex justify-between gap-3"><span className="text-ink-2 line-clamp-1">{i.name}</span><span className="font-mono">{formatBDT(i.price)}</span></div>))}
            <div className="flex justify-between border-t border-line pt-2 mt-2"><span>Bought separately</span><span className="font-mono">{formatBDT(b.total)}</span></div>
            <div className="flex justify-between text-pine"><span>Bundle discount ({b.pct}%)</span><span className="font-mono">−{formatBDT(b.save)}</span></div>
            <div className="flex justify-between text-lg font-display font-bold border-t-[1.5px] border-ink pt-3 mt-2"><span>You pay</span><span>{formatBDT(b.price)}</span></div>
          </div>
        </aside>
      </div>

      <section className="mt-14">
        <div className="flex items-end justify-between mb-4"><div><div className="eyebrow">Keep saving</div><h2 className="font-display text-3xl font-bold mt-1">More bundles</h2></div><Link href="/bundles" className="font-semibold text-sm hover:text-signal">All bundles →</Link></div>
        <div className="grid md:grid-cols-3 gap-5">{more.map((x) => <BundleCard key={x.slug} b={x} />)}</div>
      </section>
    </div>
  );
}
