import { shortSpecs, type Product } from "@/lib/data";

/** Key specs. `plain` (product card): no bullets, no bold. Default (product page): bullets with bold labels. */
export function ShortSpecs({ p, ram, storage, plain = false, className = "text-[15px] space-y-2" }: { p: Product; ram?: number; storage?: number; plain?: boolean; className?: string }) {
  return (
    <ul className={className}>
      {shortSpecs(p, ram, storage).map(([k, val]) => (
        <li key={k} className="flex gap-2.5 leading-snug">
          {!plain && <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-signal" />}
          <span>{plain ? <span className="text-mute">{k}:</span> : <b className="text-ink">{k}:</b>} <span className="text-ink-2">{val}</span></span>
        </li>
      ))}
    </ul>
  );
}
