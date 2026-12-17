import Link from "next/link";
import { ArrowRight, Calculator, Compass, Gift, Headset, Laptop, PackageSearch } from "lucide-react";

export const metadata = { title: "Page not found" };

const GO: [string, string, typeof Laptop][] = [
  ["All laptops", "/laptops", Laptop],
  ["Laptop Finder", "/laptop-finder", Compass],
  ["EMI calculator", "/emi", Calculator],
  ["Offers & deals", "/offers", Gift],
  ["Track an order", "/order-track", PackageSearch],
  ["Talk to us", "/contact", Headset],
];

/** A laptop whose screen shows the error, so the page still looks like it belongs to a laptop shop. */
function BrokenLaptop() {
  return (
    <svg viewBox="0 0 420 300" className="w-full h-auto" role="img" aria-label="A laptop showing a 404 error">
      <rect x="62" y="22" width="296" height="188" rx="10" fill="#081621" />
      <rect x="74" y="34" width="272" height="164" rx="3" fill="#0d2233" />
      <text x="210" y="124" textAnchor="middle" fontFamily="Trebuchet MS, sans-serif" fontWeight="700" fontSize="74" fill="#fff">404</text>
      <rect x="150" y="140" width="120" height="5" fill="#ef4a23" />
      <text x="210" y="170" textAnchor="middle" fontFamily="Consolas, monospace" fontSize="11" fill="#8da2b5" letterSpacing="2">PAGE NOT FOUND</text>
      <circle cx="210" cy="28" r="2" fill="#35516a" />
      <path d="M30 216 H390 L372 240 Q370 244 364 244 H56 Q50 244 48 240 Z" fill="#c9d1dc" />
      <rect x="170" y="216" width="80" height="6" rx="3" fill="#aab4c2" />
      <rect x="40" y="262" width="340" height="6" fill="#081621" opacity="0.08" />
    </svg>
  );
}

export default function NotFound() {
  return (
    <div className="wrap py-14 md:py-20">
      <div className="grid md:grid-cols-[1.1fr_1fr] gap-10 md:gap-14 items-center">
        <div>
          <div className="eyebrow">Error 404</div>
          <h1 className="mt-3 font-display text-4xl md:text-6xl font-bold leading-[1.02]">We could not find that page.</h1>
          <p className="mt-4 text-ink-2 max-w-[50ch]">The link may be old, or the address has a typo. Search for the laptop you wanted, or jump to one of the places below.</p>

          <form action="/laptops" className="mt-7 flex max-w-[520px]">
            <input name="q" placeholder="Search laptops, brands, RTX 4060, i7…" aria-label="Search" className="field flex-1 !border-r-0" />
            <button className="btn btn-signal !px-5">Search</button>
          </form>

          <div className="mt-8 grid grid-cols-2 gap-2.5 max-w-[520px]">
            {GO.map(([label, href, Icon]) => (
              <Link key={href} href={href} className="group flex items-center gap-2.5 bg-white border border-line px-3.5 h-12 text-sm font-semibold hover:border-ink">
                <Icon size={17} className="text-signal shrink-0" />
                <span className="flex-1 truncate">{label}</span>
                <ArrowRight size={14} className="text-mute group-hover:text-ink group-hover:translate-x-0.5 transition" />
              </Link>
            ))}
          </div>

          <Link href="/" className="inline-block mt-6 text-sm font-semibold underline underline-offset-4 hover:text-signal">Back to the home page</Link>
        </div>

        <div className="max-md:order-first max-w-[420px] md:max-w-none mx-auto w-full"><BrokenLaptop /></div>
      </div>
    </div>
  );
}
