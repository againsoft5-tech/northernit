"use client";
import { useState } from "react";
import { formatBDT } from "@/lib/data";

// Looks like plain bold text; on hover it shows a text cursor and a dashed underline so it reads as editable.
export function PriceInput({ value, min, max, onCommit, label, className = "" }: { value: number; min: number; max: number; onCommit: (v: number) => void; label: string; className?: string }) {
  const [draft, setDraft] = useState<string | null>(null);
  const shown = draft ?? formatBDT(value);
  const commit = () => {
    if (draft !== null) {
      const n = parseInt(draft.replace(/\D/g, ""), 10);
      if (!Number.isNaN(n)) onCommit(Math.min(max, Math.max(min, n)));
    }
    setDraft(null);
  };
  return (
    <input
      type="text" inputMode="numeric" aria-label={label} title="Click to type an amount"
      value={shown}
      style={{ width: `${shown.length + 0.6}ch` }}
      onFocus={(e) => { setDraft(String(value)); requestAnimationFrame(() => e.target.select()); }}
      onChange={(e) => setDraft(e.target.value.replace(/[^\d]/g, ""))}
      onBlur={commit}
      onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); if (e.key === "Escape") { setDraft(null); (e.target as HTMLInputElement).blur(); } }}
      className={`bg-transparent p-0 m-0 border-0 border-b border-dashed border-transparent outline-none cursor-text hover:border-ink/50 focus:border-signal focus:border-solid text-ink ${className}`}
    />
  );
}
