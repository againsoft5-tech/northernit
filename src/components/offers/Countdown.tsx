"use client";
import { useEffect, useState } from "react";

/** Days / hours / minutes / seconds to `to`. Starts after mount so server and browser HTML match. */
export function Countdown({ to, label = "Ends in", compact = false }: { to: string; label?: string; compact?: boolean }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const left = now === null ? 0 : Math.max(0, Date.parse(to) - now);
  const parts: [string, number][] = [["Days", Math.floor(left / 864e5)], ["Hours", Math.floor(left / 36e5) % 24], ["Min", Math.floor(left / 6e4) % 60], ["Sec", Math.floor(left / 1e3) % 60]];
  return (
    <div className={compact ? "flex items-center gap-3" : ""}>
      <div className="text-[12.5px] font-semibold uppercase tracking-wider opacity-80 shrink-0">{label}</div>
      <div className={`flex ${compact ? "gap-1.5" : "mt-2 gap-2"}`} aria-live="off">
        {parts.map(([l, n]) => (
          <div key={l} className={`text-center bg-white/15 backdrop-blur-sm border border-white/25 rounded-[8px] ${compact ? "min-w-[46px] md:min-w-[52px] py-1.5" : "min-w-[58px] md:min-w-[68px] py-2"}`}>
            <div className={`font-mono font-bold leading-none tabular-nums ${compact ? "text-lg md:text-xl" : "text-2xl md:text-3xl"}`}>{now === null ? "--" : String(n).padStart(2, "0")}</div>
            <div className={`opacity-80 ${compact ? "text-[10.5px] mt-0.5" : "text-[11.5px] mt-1"}`}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
