"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyCode({ code }: { code: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => { try { await navigator.clipboard.writeText(code); setOk(true); setTimeout(() => setOk(false), 1800); } catch {} }}
      className="inline-flex items-center gap-3 h-12 pl-4 pr-3 bg-white text-ink border-[1.5px] border-dashed border-ink rounded-[6px] font-mono font-bold tracking-wider"
      aria-label={`Copy code ${code}`}
    >
      {code}
      <span className="inline-flex items-center gap-1 text-[12.5px] font-sans font-semibold text-brand">{ok ? <><Check size={15} /> Copied</> : <><Copy size={15} /> Copy</>}</span>
    </button>
  );
}
