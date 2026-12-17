"use client";
import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Ban, Check, ClipboardCheck, Copy, Headset, MapPin, PackageCheck, PhoneCall, Search, ShieldCheck, Truck, Home } from "lucide-react";
import { ItemArt } from "@/components/bundles/Parts";
import { useAuth, type Order } from "@/lib/auth";
import { itemOf } from "@/lib/bundles";
import { formatBDT } from "@/lib/data";
import { useStore } from "@/lib/store";

/* DEMO tracking. Orders placed from a signed-in account are looked up here; any other well-formed number gets a
   repeatable demo status. The real version reads the order and courier status from the API. */

const STEPS = [
  { key: "placed", title: "Order placed", icon: ClipboardCheck, done: "We received your order.", wait: "" },
  { key: "confirmed", title: "Confirmed", icon: PhoneCall, done: "Our team called to confirm your details.", wait: "Waiting for our confirmation call." },
  { key: "packed", title: "Packed", icon: PackageCheck, done: "Checked, tested and packed at the Tangail showroom.", wait: "We will test and pack it next." },
  { key: "courier", title: "Handed to courier", icon: Truck, done: "On its way with the courier.", wait: "Courier pickup comes after packing." },
  { key: "delivered", title: "Delivered", icon: Home, done: "Delivered to the address.", wait: "Delivery usually takes 1 to 3 days." },
] as const;

const COURIERS = ["Steadfast Courier", "Pathao Courier", "RedX"];
const DAY = 864e5, HOUR = 36e5;
const OFFSETS = [0, 2 * HOUR, DAY, DAY + 5 * HOUR, 3 * DAY]; // when each step usually happens after the order

const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const when = (t: number) => new Date(t).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true });
const day = (t: number) => new Date(t).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });

type View = { no: string; placed: number; done: number; cancelled: boolean; order: Order | null; demo: boolean };

function resolve(no: string, orders: Order[]): View {
  const order = orders.find((o) => o.no.toUpperCase() === no) ?? null;
  if (order) {
    const done = order.status === "completed" ? 5 : order.status === "processing" ? (order.shipment === "packing" ? 3 : 4) : order.status === "pending" ? 1 : 1;
    return { no, placed: new Date(order.date).getTime(), done, cancelled: order.status === "cancelled", order, demo: false };
  }
  const h = hash(no);
  const done = (h % 5) + 1;
  return { no, placed: Date.now() - (done * 0.8 + 0.3) * DAY, done, cancelled: false, order: null, demo: true };
}

export default function Page() {
  const { customer } = useAuth();
  const { say } = useStore();
  const [no, setNo] = useState("");
  const [shown, setShown] = useState("");
  const [err, setErr] = useState("");
  const orders = customer?.orders ?? [];

  const run = (raw: string) => {
    const n = raw.trim().toUpperCase().replace(/\s+/g, "");
    if (!/^NIT-?\d{4,8}$/.test(n)) { setErr("That does not look like an order number. It reads like NIT-482910 and is on your confirmation SMS."); setShown(""); return; }
    setErr(""); setShown(n.replace(/^NIT-?/, "NIT-"));
  };
  // opened from My account: /order-track?id=NIT-…
  useEffect(() => { const id = new URLSearchParams(location.search).get("id"); if (id) { setNo(id); run(id); } }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const submit = (e: FormEvent) => { e.preventDefault(); run(no); };

  const v = useMemo(() => (shown ? resolve(shown, orders) : null), [shown, orders]);

  return (
    <div className="wrap py-10 max-w-[1040px]">
      <div className="eyebrow">Order tracking</div>
      <h1 className="font-display text-4xl md:text-5xl font-bold leading-none mt-2">Where is my order?</h1>
      <p className="text-ink-2 mt-3 max-w-[56ch]">Enter the order number from your confirmation SMS. You will see every stage, the courier, and when it should reach you.</p>

      <form onSubmit={submit} className="mt-6 flex gap-2 max-sm:flex-col">
        <div className="relative flex-1">
          <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mute" />
          <input className="field !pl-10 font-mono tracking-wide" placeholder="NIT-482910" value={no} onChange={(e) => setNo(e.target.value)} aria-label="Order number" />
        </div>
        <button className="btn">Track order</button>
      </form>
      {err && <p className="mt-3 text-sm text-signal font-semibold">{err}</p>}
      {!v && !err && (
        <div className="mt-8 grid sm:grid-cols-3 gap-3 text-sm">
          {[[ClipboardCheck, "Find your number", "It is in the SMS we send right after you order, and under My account."], [Truck, "Courier details", "Once handed over you get the courier name and consignment ID."], [Headset, "Stuck?", "Call 01716-680433 or WhatsApp us, we answer from 10 am to 9 pm."]].map(([I, t, d]) => {
            const Ic = I as typeof Truck;
            return (<div key={t as string} className="bg-white border border-line p-4"><Ic size={20} className="text-signal" /><div className="font-bold mt-2">{t as string}</div><p className="text-mute mt-1">{d as string}</p></div>);
          })}
        </div>
      )}

      {v && <Result v={v} say={say} />}
    </div>
  );
}

function Result({ v, say }: { v: View; say: (m: string) => void }) {
  const o = v.order;
  const h = hash(v.no);
  const courier = COURIERS[h % COURIERS.length];
  const consignment = String(10000000 + (h % 89999999));
  const eta = v.placed + 3 * DAY;
  const current = Math.min(v.done, 4); // index of the step in progress (when not all done)
  const delivered = v.done >= 5;
  const withCourier = v.done >= 4;
  const pct = v.cancelled ? 0 : delivered ? 100 : (Math.max(v.done - 1, 0) / 4) * 100 + 12.5;

  const headline = v.cancelled ? "This order was cancelled" : delivered ? "Delivered" : withCourier ? "On its way to you" : v.done >= 3 ? "Packed, waiting for the courier" : v.done >= 2 ? "Confirmed, we are getting it ready" : "Order received";
  const sub = v.cancelled ? "No payment is due. If this is a mistake, call us and we will sort it out." : delivered ? `Delivered on ${day(v.placed + OFFSETS[4])}.` : `Expected by ${day(eta)}.`;

  return (
    <div className="mt-8 rise">
      {/* status hero */}
      <section className="bg-ink text-white p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="eyebrow !text-white/60 flex items-center gap-2">
              Order <span className="font-mono text-white">{v.no}</span>
              <button type="button" aria-label="Copy order number" onClick={() => { navigator.clipboard?.writeText(v.no); say("Order number copied"); }} className="text-white/60 hover:text-white"><Copy size={13} /></button>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 leading-tight">{headline}</h2>
            <p className="text-white/70 mt-1.5">{sub}</p>
          </div>
          <span className={`px-3 h-8 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${v.cancelled ? "bg-white/10 text-white" : delivered ? "bg-pine text-white" : "bg-signal text-white"}`}>
            {v.cancelled ? <Ban size={14} /> : delivered ? <Check size={14} /> : <Truck size={14} />}
            {v.cancelled ? "Cancelled" : delivered ? "Completed" : "In progress"}
          </span>
        </div>

        {!v.cancelled && (
          <div className="mt-8">
            {/* desktop: horizontal rail */}
            <div className="hidden md:block relative pt-1">
              <div className="absolute left-[10%] right-[10%] top-[22px] h-[3px] bg-white/15" />
              <div className="absolute left-[10%] top-[22px] h-[3px] bg-signal transition-all duration-700" style={{ width: `${(Math.max(Math.min(v.done, 5) - 1, 0) / 4) * 80}%` }} />
              <ol className="relative grid grid-cols-5">
                {STEPS.map((s, i) => {
                  const done = i < v.done, now = !delivered && i === current;
                  return (
                    <li key={s.key} className="flex flex-col items-center text-center">
                      <span className={`h-11 w-11 grid place-items-center border-2 ${done ? "bg-signal border-signal text-white" : now ? "bg-ink border-signal text-signal" : "bg-ink border-white/25 text-white/40"} ${now ? "ring-4 ring-signal/25" : ""}`}>
                        {done ? <Check size={20} strokeWidth={3} /> : <s.icon size={19} />}
                      </span>
                      <span className={`mt-3 text-sm font-bold ${done || now ? "text-white" : "text-white/45"}`}>{s.title}</span>
                      <span className="text-xs text-white/50 mt-0.5 h-4">{done ? day(v.placed + OFFSETS[i]) : ""}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
            {/* mobile: compact progress bar */}
            <div className="md:hidden">
              <div className="h-1.5 bg-white/15"><div className="h-full bg-signal" style={{ width: `${pct}%` }} /></div>
              <div className="mt-2 flex justify-between text-xs text-white/60"><span>Step {Math.min(v.done + (delivered ? 0 : 1), 5)} of 5</span><span>{delivered ? "Delivered" : STEPS[current].title}</span></div>
            </div>
          </div>
        )}
      </section>

      <div className="mt-5 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_340px] gap-5 items-start">
        {/* timeline */}
        <section className="bg-white border border-line p-6">
          <h3 className="font-display text-xl font-bold">Order journey</h3>
          <ol className="mt-5">
            {STEPS.map((s, i) => {
              const done = !v.cancelled && i < v.done, now = !v.cancelled && !delivered && i === current;
              const last = i === STEPS.length - 1;
              return (
                <li key={s.key} className="relative pl-12 pb-7 last:pb-0">
                  {!last && <span className={`absolute left-[15px] top-8 bottom-0 w-[2px] ${done && i + 1 < v.done ? "bg-signal" : "bg-line"}`} />}
                  <span className={`absolute left-0 top-0 h-8 w-8 grid place-items-center border-2 ${done ? "bg-signal border-signal text-white" : now ? "border-signal text-signal bg-white" : "border-line text-mute bg-white"}`}>
                    {done ? <Check size={16} strokeWidth={3} /> : <s.icon size={15} />}
                  </span>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <div className={`font-bold ${done || now ? "" : "text-mute"}`}>{s.title}{now && <span className="ml-2 align-middle text-[10px] font-bold uppercase tracking-wider bg-signal/10 text-signal px-1.5 py-0.5">Now</span>}</div>
                    <div className="text-xs text-mute font-mono">{done ? when(v.placed + OFFSETS[i]) : now ? "In progress" : v.cancelled ? "" : `Est. ${day(v.placed + OFFSETS[i])}`}</div>
                  </div>
                  <p className={`text-sm mt-0.5 ${done || now ? "text-ink-2" : "text-mute"}`}>
                    {done ? s.done : s.wait || s.done}
                    {done && s.key === "courier" && ` ${courier}, consignment ${consignment}.`}
                  </p>
                </li>
              );
            })}
          </ol>
          {v.cancelled && <div className="mt-6 border-l-[3px] border-signal bg-paper p-4 text-sm"><b>Cancelled.</b> Steps above show where the order stood. Nothing was charged.</div>}
        </section>

        {/* side column */}
        <aside className="space-y-5 min-w-0">
          {!v.cancelled && (
            <section className="bg-white border border-line p-5">
              <div className="eyebrow">{delivered ? "Delivered" : "Estimated delivery"}</div>
              <div className="font-display text-2xl font-bold mt-1">{day(delivered ? v.placed + OFFSETS[4] : eta)}</div>
              <div className="mt-4 pt-4 border-t border-line-2 text-sm">
                <div className="eyebrow mb-1">Courier</div>
                {withCourier ? (
                  <>
                    <div className="font-bold">{courier}</div>
                    <div className="text-mute mt-0.5">Consignment ID <span className="font-mono text-ink">{consignment}</span></div>
                  </>
                ) : <p className="text-mute">Assigned once your order is packed.</p>}
              </div>
            </section>
          )}

          {o && (
            <section className="bg-white border border-line p-5">
              <div className="eyebrow">In this order</div>
              <ul className="mt-3 space-y-3">
                {o.items.map((l) => {
                  const it = itemOf(l.id);
                  return (
                    <li key={l.id} className="flex items-center gap-3">
                      <span className="h-12 w-14 shrink-0 bg-white border border-line p-1 grid place-items-center overflow-hidden">{it ? <ItemArt i={it} className="max-h-full" /> : null}</span>
                      <div className="min-w-0 text-sm"><div className="font-semibold leading-snug line-clamp-2">{l.name}</div><div className="text-mute">Qty {l.qty} · {l.unit ? formatBDT(l.unit) : "Free"}</div>{l.bundle && <div className="text-xs text-mute">From bundle: {l.bundle}</div>}</div>
                    </li>
                  );
                })}
              </ul>
              <dl className="mt-4 pt-4 border-t border-line-2 text-sm space-y-1.5">
                <div className="flex justify-between"><dt className="text-mute">Order total</dt><dd className="font-bold">{formatBDT(o.total)}</dd></div>
                <div className="flex justify-between"><dt className="text-mute">Paid</dt><dd>{formatBDT(o.paid)}</dd></div>
                {o.status !== "cancelled" && o.total - o.paid > 0 && <div className="flex justify-between"><dt className="text-mute">To pay on delivery</dt><dd className="font-bold text-signal">{formatBDT(o.total - o.paid)}</dd></div>}
                <div className="flex justify-between"><dt className="text-mute">Method</dt><dd>{o.method}</dd></div>
              </dl>
            </section>
          )}

          <section className="bg-white border border-line p-5 text-sm">
            <div className="flex items-start gap-3"><MapPin size={18} className="text-signal shrink-0 mt-0.5" /><div><div className="font-bold">Delivery address</div><p className="text-mute mt-0.5">{o ? "As given at checkout. Tangail city is usually same or next day." : "Sign in to see the address on this order."}</p></div></div>
            <div className="flex items-start gap-3 mt-4"><ShieldCheck size={18} className="text-signal shrink-0 mt-0.5" /><div><div className="font-bold">Open before you pay</div><p className="text-mute mt-0.5">Check the laptop in front of the rider. Not right? Do not accept.</p></div></div>
            <div className="mt-4 pt-4 border-t border-line-2 flex flex-wrap gap-2">
              <a href="tel:01716680433" className="btn btn-sm btn-line"><Headset size={14} /> Call 01716-680433</a>
              <Link href="/contact" className="btn btn-sm btn-line">Contact us</Link>
            </div>
          </section>
        </aside>
      </div>
      {v.demo && <p className="mt-4 text-xs text-mute">Demo status. A real order number will show its live courier updates here.</p>}
    </div>
  );
}
