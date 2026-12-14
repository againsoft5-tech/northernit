import Link from "next/link";

export function Logo({ light = false, className = "h-12" }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" className="flex items-center shrink-0" aria-label="Northern IT home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={light ? "/logo-light.png" : "/logo.png"} alt="Northern IT — Laptop Store, Tangail" className={`${className} w-auto`} />
    </Link>
  );
}
