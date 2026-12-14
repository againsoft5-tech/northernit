"use client";
import Link from "next/link";
import { useState } from "react";
import { formatBDT } from "@/lib/data";
import { useStore } from "@/lib/store";

const orders = [
  { no: "NIT-482910", date: "28 Nov 2026", item: "Lenovo LOQ 15IAX9", total: 104560, status: "Delivered" },
  { no: "NIT-471302", date: "02 Oct 2026", item: "Logitech M331 Silent Plus", total: 1710, status: "Delivered" },
];

export default function Page() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [user, setUser] = useState<string | null>(null);
  const [tab, setTab] = useState("orders");
  const { wishlist } = useStore();

  if (!user)
    return (
      <div className="wrap py-14 grid md:grid-cols-2 gap-14 max-w-[1000px]">
        <div>
          <div className="eyebrow">My account</div>
          <h1 className="font-display text-5xl font-bold leading-[1.02] mt-2">Orders, wishlist and warranty in one place.</h1>
          <ul className="mt-6 space-y-2 text-ink-2 text-sm"><li>Track every order and download invoices</li><li>Keep your warranty serial numbers</li><li>Save addresses for faster checkout</li></ul>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); const d = new FormData(e.currentTarget); setUser(String(d.get("name") || d.get("phone"))); }} className="bg-white border-[1.5px] border-ink p-7 self-start">
          <div className="flex border-b border-line mb-5">{(["login", "register"] as const).map((m) => (<button type="button" key={m} onClick={() => setMode(m)} className={`flex-1 pb-3 -mb-px font-display text-lg font-bold capitalize border-b-[3px] ${mode === m ? "border-signal" : "border-transparent text-mute"}`}>{m === "login" ? "Sign in" : "Create account"}</button>))}</div>
          <div className="space-y-3">
            {mode === "register" ? (<>
              <input required name="name" className="field" placeholder="Full name" autoComplete="name" />
              <input required name="email" type="email" className="field" placeholder="Email address" autoComplete="email" />
              <input required name="phone" type="tel" inputMode="tel" pattern="01[0-9]{9}" title="11-digit mobile number, e.g. 01718521216" className="field" placeholder="Mobile number (01XXXXXXXXX)" autoComplete="tel" />
            </>) : (
              <input required name="phone" className="field" placeholder="Mobile number or email" autoComplete="username" />
            )}
            <input required type="password" name="password" className="field" placeholder="Password" autoComplete={mode === "login" ? "current-password" : "new-password"} />
          </div>
          <button className="btn w-full mt-5 !h-12">{mode === "login" ? "Sign in" : "Create account"}</button>
          {mode === "login" && <button type="button" className="text-sm underline mt-3 block mx-auto">Forgot password?</button>}
        </form>
      </div>
    );

  return (
    <div className="wrap py-8">
      <div className="pb-6 border-b-[1.5px] border-ink flex items-end justify-between"><div><div className="eyebrow">My account</div><h1 className="font-display text-4xl md:text-5xl font-bold leading-none mt-2">Hello, {user}</h1></div><button onClick={() => setUser(null)} className="text-sm underline">Sign out</button></div>
      <div className="grid md:grid-cols-[220px_1fr] gap-10 mt-6">
        <nav className="flex md:flex-col gap-1 overflow-x-auto no-scrollbar">{[["orders", "Orders"], ["warranty", "Warranty"], ["addresses", "Addresses"], ["profile", "Profile"]].map(([k, l]) => (<button key={k} onClick={() => setTab(k)} className={`text-left px-4 py-2.5 text-sm font-semibold whitespace-nowrap ${tab === k ? "bg-ink text-white" : "hover:bg-white"}`}>{l}</button>))}
          <Link href="/wishlist" className="px-4 py-2.5 text-sm font-semibold hover:bg-white whitespace-nowrap">Wishlist ({wishlist.length})</Link></nav>
        <div>
          {tab === "orders" && <div className="border-t-[1.5px] border-ink">{orders.map((o) => (<div key={o.no} className="grid grid-cols-[1fr_auto] sm:grid-cols-[130px_1fr_130px_110px] gap-3 py-4 border-b border-line items-center text-sm"><b className="font-mono">{o.no}</b><span>{o.item}<span className="block text-xs text-mute">{o.date}</span></span><span className="font-mono">{formatBDT(o.total)}</span><span className="text-pine font-semibold">{o.status}</span></div>))}</div>}
          {tab === "warranty" && <div className="border-t-[1.5px] border-ink py-4 text-sm"><b>Lenovo LOQ 15IAX9</b><div className="text-mute mt-1">Serial PF4X8K2L · Warranty until 28 Nov 2028</div></div>}
          {tab === "addresses" && <div className="bg-white border border-line p-5 max-w-[420px] text-sm">Home<div className="text-mute mt-1">Station Road, Tangail Sadar</div></div>}
          {tab === "profile" && <div className="max-w-[420px] space-y-3"><input className="field" defaultValue={user} /><input className="field" placeholder="Email" /><button className="btn">Save changes</button></div>}
        </div>
      </div>
    </div>
  );
}
