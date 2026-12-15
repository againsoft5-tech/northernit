import { byId } from "@/lib/data";
import { toneClass, type Offer } from "@/lib/offers";
import { ProductArt } from "../ProductArt";

/** Coloured offer panel: type, the headline value and a laptop photo. Used on cards and as the detail-page hero. */
export function OfferArt({ o, big = false, dim = false }: { o: Offer; big?: boolean; dim?: boolean }) {
  const t = toneClass[o.tone];
  const p = byId(o.art);
  return (
    <div className={`relative overflow-hidden ${t.bg} ${t.text} ${dim ? "grayscale opacity-70" : ""} ${big ? "h-[250px] md:h-[340px] p-5 md:p-10" : "aspect-[16/10] p-5"} flex flex-col justify-between`}>
      <span aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[28px] border-white/10" />
      <span aria-hidden className="absolute -left-10 -bottom-24 h-56 w-56 rounded-full bg-white/10" />
      <div className="relative z-10 max-w-[58%]">
        <span className={`inline-block text-[12.5px] font-semibold tracking-wide px-2.5 py-1 rounded-full ${t.chip}`}>{o.type}</span>
        <div className={`mt-3 font-display font-bold leading-[1.02] ${big ? "text-3xl md:text-[clamp(2rem,_1.4rem_+_2vw,_3.25rem)]" : "text-[clamp(1.375rem,_1.2rem_+_0.8vw,_1.75rem)]"}`}>{o.value}</div>
      </div>
      {p && (
        <div className={`absolute z-10 bg-white rounded-[10px] shadow-[0_14px_30px_rgba(0,0,0,.28)] overflow-hidden ${big ? "right-4 md:right-10 inset-y-4 md:inset-y-8 w-[44%] md:w-[38%] p-2 md:p-4 grid place-items-center" : "right-4 bottom-4 w-[44%] p-1.5"}`}>
          <ProductArt p={p} className={big ? "max-h-full w-auto max-w-full" : "w-full h-auto"} />
        </div>
      )}
    </div>
  );
}
