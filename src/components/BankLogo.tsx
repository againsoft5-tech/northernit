"use client";
import { useEffect, useRef, useState } from "react";

const initials = (name: string) => name.replace(/\b(bank|limited|ltd|finance)\b/gi, "").split(/\s+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 3).toUpperCase() || name.slice(0, 2).toUpperCase();

/** Bank logo from /public/banks/<slug>.png; shows a monogram until the file exists. */
export function BankLogo({ slug, name, className = "h-14 w-32" }: { slug: string; name: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // The image may already have failed before hydration, in which case onError never fires.
  useEffect(() => { const el = ref.current; if (el && el.complete && el.naturalWidth === 0) setFailed(true); }, []);
  return (
    <span className={`relative grid place-items-center shrink-0 overflow-hidden bg-paper border border-line ${className}`}>
      {failed ? (
        <span className="font-mono text-[13px] font-bold text-ink-2">{initials(name)}</span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img ref={ref} src={`/banks/${slug}.png`} alt="" loading="lazy" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-contain p-2 mix-blend-multiply" />
      )}
    </span>
  );
}
