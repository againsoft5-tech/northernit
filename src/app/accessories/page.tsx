"use client";
import { useState } from "react";
import { AccessoryCard } from "@/components/AccessoryCard";
import { accessories } from "@/lib/data";

export default function Page() {
  const [t, setT] = useState("All");
  const types = ["All", ...Array.from(new Set(accessories.map((a) => a.type)))];
  const list = accessories.filter((a) => t === "All" || a.type === t);
  return (
    <div className="wrap py-8">
      <div className="pb-6 border-b-[1.5px] border-ink"><div className="eyebrow">Shop</div><h1 className="font-display text-4xl md:text-6xl font-bold leading-none mt-2">Accessories</h1></div>
      <div className="flex gap-2 mt-6 flex-wrap">{types.map((x) => (<button key={x} onClick={() => setT(x)} className={`px-4 h-10 border-[1.5px] text-sm font-semibold rounded-[4px] ${t === x ? "bg-brand text-white border-brand" : "border-line bg-white hover:border-brand"}`}>{x}</button>))}</div>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
        {list.map((a) => <AccessoryCard key={a.id} a={a} />)}
      </div>
    </div>
  );
}
