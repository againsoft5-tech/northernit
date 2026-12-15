"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { fmtRange, leftLabel, offerTypes, statusOf, type Offer, type OfferType } from "@/lib/offers";
import { OfferArt } from "./OfferArt";

const badge = { live: "bg-pine text-white", soon: "bg-gold text-ink", ended: "bg-line text-ink-2" } as const;

export function OffersView({ offers, now }: { offers: Offer[]; now: number }) {
  const [tab, setTab] = useState<OfferType | "All">("All");
  const present = offerTypes.filter((t) => offers.some((o) => o.type === t));
  const shown = offers.filter((o) => tab === "All" || o.type === tab);
  const order = { live: 0, soon: 1, ended: 2 };
  const sorted = [...shown].sort((a, b) => order[statusOf(a, now)] - order[statusOf(b, now)] || Date.parse(a.end) - Date.parse(b.end));
  const count = (t: OfferType | "All") => offers.filter((o) => t === "All" || o.type === t).length;

  return (
    <>
      <div role="tablist" aria-label="Offer type" className="no-scrollbar flex gap-2 overflow-x-auto -mx-1 px-1 pb-1">
        {(["All", ...present] as const).map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`shrink-0 whitespace-nowrap h-10 px-4 rounded-full border-[1.5px] text-sm font-semibold transition-colors ${tab === t ? "bg-ink text-white border-ink" : "bg-white border-line hover:border-ink"}`}
          >
            {t} <span className={tab === t ? "text-white/60" : "text-mute"}>{count(t)}</span>
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((o) => {
          const s = statusOf(o, now);
          return (
            <Link key={o.slug} href={`/offers/${o.slug}`} className="group bg-white border border-line rounded-[10px] overflow-hidden flex flex-col hover:border-ink hover:shadow-[0_10px_28px_rgba(8,22,33,.1)] transition">
              <div className="relative">
                <OfferArt o={o} dim={s === "ended"} />
                <span className={`absolute right-4 top-4 z-20 text-[12.5px] font-bold px-2.5 py-1 rounded-full ${badge[s]}`}>{s === "live" ? "Live" : s === "soon" ? "Coming soon" : "Ended"}</span>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h2 className="font-display text-xl font-bold leading-snug group-hover:text-brand">{o.title}</h2>
                <p className="mt-1.5 text-[14.5px] text-ink-2 leading-relaxed line-clamp-2">{o.summary}</p>
                <div className="mt-auto pt-4 flex items-end justify-between gap-3">
                  <div className="text-[13px] text-mute leading-snug">
                    <div>{fmtRange(o)}</div>
                    <div className={`font-semibold mt-0.5 ${s === "live" ? "text-signal" : "text-ink-2"}`}>{leftLabel(o, now)}</div>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold text-brand group-hover:gap-2.5 transition-all">View details <ArrowRight size={16} /></span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
      {sorted.length === 0 && <div className="mt-8 border border-dashed border-line p-10 text-center text-mute">No offers in this group right now.</div>}
    </>
  );
}
