import { toneClass, type Offer } from "@/lib/offers";

/**
 * Offer banner. The banner is ONE finished image (title, gradient and laptop are baked in), like the home page banners.
 * Only the offer type chip is drawn on top of it; the live / coming soon / ended badge is added by the card.
 * Replace the files in /public/offers/banners (same names, 1200 x 750 px) to change a banner.
 */
export function OfferArt({ o, dim = false }: { o: Offer; dim?: boolean }) {
  const t = toneClass[o.tone];
  return (
    <div className={`relative overflow-hidden aspect-[8/5] ${dim ? "grayscale opacity-70" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={o.image} alt={`${o.title}: ${o.value}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <span className={`absolute left-4 top-4 z-10 inline-block text-[12.5px] font-semibold tracking-wide px-2.5 py-1 rounded-full backdrop-blur-sm ${t.chip}`}>{o.type}</span>
    </div>
  );
}
