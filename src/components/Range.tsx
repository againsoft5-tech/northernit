"use client";
import type { CSSProperties } from "react";

export function Range({ value, min, max, step, onChange, label, className = "" }: { value: number; min: number; max: number; step: number; onChange: (v: number) => void; label: string; className?: string }) {
  const p = ((value - min) / (max - min)) * 100;
  return (
    <input
      type="range" className={`range ${className}`} min={min} max={max} step={step} value={value}
      aria-label={label} onChange={(e) => onChange(+e.target.value)}
      style={{ "--p": `${p}%` } as CSSProperties}
    />
  );
}
