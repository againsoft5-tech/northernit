"use client";
import { useEffect, useState } from "react";
const steps = ["Order placed", "Confirmed", "Packed", "Handed to courier", "Delivered"];
export default function Page() {
  const [no, setNo] = useState("");
  const [shown, setShown] = useState(false);
  // opened from My account: /order-track?id=NIT-…
  useEffect(() => { const id = new URLSearchParams(location.search).get("id"); if (id) { setNo(id); setShown(true); } }, []);
  return (
    <div className="wrap py-10 max-w-[760px]">
      <div className="eyebrow">Order tracking</div>
      <h1 className="font-display text-5xl font-bold leading-none mt-2">Where is my order?</h1>
      <form onSubmit={(e) => { e.preventDefault(); setShown(true); }} className="flex gap-2 mt-6"><input required className="field" placeholder="Order number, e.g. NIT-482910" value={no} onChange={(e) => setNo(e.target.value)} /><button className="btn">Track</button></form>
      {shown && (
        <ol className="mt-10 border-l-[1.5px] border-ink ml-3 space-y-7 rise">
          {steps.map((s, i) => (<li key={s} className="relative pl-7"><span className={`absolute -left-[7px] top-1 h-3 w-3 ${i < 3 ? "bg-signal" : "bg-white border-[1.5px] border-ink"}`} /><div className={`font-semibold ${i < 3 ? "" : "text-mute"}`}>{s}</div>{i === 2 && <div className="text-xs text-mute mt-0.5">Demo status for {no.toUpperCase()}</div>}</li>))}
        </ol>
      )}
    </div>
  );
}
