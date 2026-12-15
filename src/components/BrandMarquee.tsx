import Link from "next/link";
import { brands } from "@/lib/data";

const extra = ["Samsung", "Microsoft", "Razer", "Gigabyte", "Huawei", "Xiaomi"];
const height: Record<string, string> = {
  Apple: "h-6 sm:h-10", HP: "h-8 sm:h-12", Dell: "h-8 sm:h-12", Huawei: "h-7 sm:h-11", Xiaomi: "h-6 sm:h-10", Microsoft: "h-5 sm:h-9", Samsung: "h-5 sm:h-9", Razer: "h-5 sm:h-8", Gigabyte: "h-5 sm:h-8",
};

export function BrandMarquee() {
  // stocked brands first, then the rest; interleave so colours and shapes alternate
  const all = [brands[0], extra[0], brands[1], extra[1], brands[2], extra[2], brands[3], extra[3], brands[4], extra[4], brands[5], extra[5], brands[6]].filter(Boolean) as string[];
  const stocked = new Set(brands);
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-9 pr-9 sm:gap-14 sm:pr-14">
      {all.map((b) => (
        <li key={b} className="shrink-0">
          <Link
            href={stocked.has(b) ? `/brand/${b.toLowerCase()}` : `/laptops?q=${encodeURIComponent(b)}`}
            tabIndex={hidden ? -1 : undefined}
            title={`${b} laptops`}
            className="block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/brands/${b.toLowerCase()}.svg`} alt={hidden ? "" : `${b} laptops`} className={`${height[b] ?? "h-6 sm:h-9"} w-auto max-w-[88px] sm:max-w-[170px] object-contain transition-transform duration-200 hover:scale-110`} />
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="border-y border-line py-4 sm:py-5 flex items-center gap-x-8">
      <span className="eyebrow shrink-0 hidden sm:block">Shop by brand</span>
      <div className="marquee relative flex-1 min-w-0 overflow-hidden">
        <div className="marquee-track flex w-max items-center">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
