"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { formatBDT } from "@/lib/data";

export default function Page() {
  const [o, setO] = useState<{ no: string; total: number; pay: string; name: string; phone: string; zone: string } | null>(null);
  useEffect(() => { try { setO(JSON.parse(sessionStorage.getItem("nit.last") || "null")); } catch {} }, []);
  return (
    <div className="wrap py-20 max-w-[720px]">
      <div className="h-14 w-14 bg-pine text-white grid place-items-center"><Check size={30} /></div>
      <h1 className="font-display text-5xl font-bold mt-6 leading-none">Order placed.</h1>
      {o ? (<>
        <p className="mt-4 text-ink-2">Thank you, {o.name}. We’ll call {o.phone} within the hour to confirm.</p>
        <dl className="mt-8 border-t-[1.5px] border-ink">
          {[["Order number", o.no], ["Total", formatBDT(o.total)], ["Payment", o.pay.toUpperCase()], ["Delivery", o.zone === "tangail" ? "Same day, Tangail town" : "1–3 working days"]].map(([k, v]) => (
            <div key={k} className="flex justify-between py-3 border-b border-line"><dt className="font-mono text-xs uppercase tracking-wider text-mute pt-0.5">{k}</dt><dd className="font-semibold">{v}</dd></div>
          ))}
        </dl>
      </>) : <p className="mt-4 text-ink-2">Your order has been received.</p>}
      <div className="flex gap-3 mt-8"><Link href="/order-track" className="btn">Track order</Link><Link href="/laptops" className="btn btn-line">Keep shopping</Link></div>
    </div>
  );
}
