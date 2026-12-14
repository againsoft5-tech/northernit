import Link from "next/link";
import { formatBDT } from "@/lib/data";
import type { Bundle } from "@/lib/bundles";
import { AddIcon } from "./AddBundle";
import { ItemArt, Plus } from "./Parts";

const PHOTOS = 4;

export function BundleCard({ b }: { b: Bundle }) {
  const shown = b.items.slice(0, PHOTOS);
  const n = shown.length;
  const href = `/bundles/${b.slug}`;
  return (
    <article className="bg-white border border-line rounded-[6px] p-5 flex flex-col hover:border-ink hover:shadow-[0_6px_22px_rgba(8,22,33,.08)] transition">
      <div className="flex items-center justify-between gap-2">
        <span className="eyebrow">Bundle · {b.items.length} items</span>
        <span className="text-[12.5px] font-bold text-white bg-signal px-2 py-1 rounded-[3px]">Save {formatBDT(b.save)}</span>
      </div>
      <h3 className="font-display text-[clamp(1.0938rem,_1.0326rem_+_0.272vw,_1.25rem)] font-bold leading-snug mt-2.5"><Link href={href} className="hover:text-brand">{b.name}</Link></h3>

      <Link href={href} tabIndex={-1} aria-hidden className="relative mt-4 block h-[250px] bg-paper border border-line-2 rounded-[4px] p-3 grid grid-cols-2 grid-rows-2 gap-2 place-items-center">
        {shown.map((i, k) => {
          // 2 items sit on the diagonal, 3 items put the last one centred underneath, 4 items fill a 2×2 grid
          const place = n === 2 ? (k === 0 ? "col-start-1 row-start-1" : "col-start-2 row-start-2") : n === 3 && k === 2 ? "col-span-2 row-start-2" : "";
          return <span key={i.id} className={`${place} h-full max-h-[118px] aspect-square bg-white border border-line-2 rounded-[4px] p-2 grid place-items-center overflow-hidden`}><ItemArt i={i} /></span>;
        })}
        {n === 3 ? (<>
          <Plus className="absolute left-1/2 top-[25%] -translate-x-1/2 -translate-y-1/2" />
          <Plus className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
        </>) : <Plus className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />}
        <span className="absolute -top-2.5 -right-2 bg-ink text-white font-mono text-[12.5px] px-2 py-0.5 rounded-[3px]">-{b.pct}%</span>
      </Link>

      <ul className="mt-4 text-[14px] divide-y divide-line-2 flex-1">
        {b.items.map((i) => (<li key={i.id} className="py-1.5 flex justify-between gap-3"><span className="line-clamp-1">{i.name}</span><em className="not-italic font-mono text-mute shrink-0">{formatBDT(i.price)}</em></li>))}
        {b.gifts?.map((g) => (<li key={g.id} className="py-1.5 flex justify-between gap-3 text-pine"><span>Free: {g.name}</span><em className="not-italic font-mono font-bold">FREE</em></li>))}
      </ul>

      <div className="mt-4 pt-4 border-t border-line flex items-end justify-between gap-3">
        <div>
          <div className="font-display text-[clamp(1.2813rem,_1.1467rem_+_0.598vw,_1.625rem)] font-bold leading-none">{formatBDT(b.price)}</div>
          <s className="text-[13px] text-mute font-mono">{formatBDT(b.total)}</s>
        </div>
        <div className="flex gap-2"><AddIcon b={b} /><Link href={href} className="btn btn-sm !h-10">View bundle</Link></div>
      </div>
    </article>
  );
}
