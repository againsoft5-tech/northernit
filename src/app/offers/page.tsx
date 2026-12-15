import { Icon } from "@/components/Icon";
import { OffersView } from "@/components/offers/OffersView";
import { offers, statusOf } from "@/lib/offers";

export const metadata = { title: "Offers & deals" };
export const dynamic = "force-dynamic"; // status badges and "days left" depend on today's date

export default function Page() {
  const now = Date.now();
  const live = offers.filter((o) => statusOf(o, now) === "live").length;
  return (
    <div className="wrap py-8">
      <div className="pb-6 border-b-[1.5px] border-ink flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="eyebrow flex items-center gap-2 !text-signal"><Icon name="fire" /> Northern IT</div>
          <h1 className="font-display text-4xl md:text-6xl font-bold leading-none mt-2">Offers &amp; deals</h1>
          <p className="mt-3 text-ink-2 max-w-[60ch]">Every running campaign in one place, with its dates, terms and the laptops it covers. Tap an offer to see how to get it.</p>
        </div>
        <div className="bg-ink text-white px-5 py-3 text-sm rounded-[4px]"><b className="font-mono text-gold text-lg">{live}</b> offers live now</div>
      </div>
      <div className="mt-6"><OffersView offers={offers} now={now} /></div>
    </div>
  );
}
