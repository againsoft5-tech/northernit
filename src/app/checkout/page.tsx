"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { COUPONS, accessories, byId, formatBDT } from "@/lib/data";
import { activeEmiBanks, emiInstalment, lineKey, readEmiGroup } from "@/lib/emi";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import { bundleLines, bundleOfLine, itemOf } from "@/lib/bundles";

const DISTRICTS = ["Bagerhat", "Bandarban", "Barguna", "Barishal", "Bhola", "Bogura", "Brahmanbaria", "Chandpur", "Chapainawabganj", "Chattogram", "Chuadanga", "Cox's Bazar", "Cumilla", "Dhaka", "Dinajpur", "Faridpur", "Feni", "Gaibandha", "Gazipur", "Gopalganj", "Habiganj", "Jamalpur", "Jashore", "Jhalokati", "Jhenaidah", "Joypurhat", "Khagrachhari", "Khulna", "Kishoreganj", "Kurigram", "Kushtia", "Lakshmipur", "Lalmonirhat", "Madaripur", "Magura", "Manikganj", "Meherpur", "Moulvibazar", "Munshiganj", "Mymensingh", "Naogaon", "Narail", "Narayanganj", "Narsingdi", "Natore", "Netrokona", "Nilphamari", "Noakhali", "Pabna", "Panchagarh", "Patuakhali", "Pirojpur", "Rajbari", "Rajshahi", "Rangamati", "Rangpur", "Satkhira", "Shariatpur", "Sherpur", "Sirajganj", "Sunamganj", "Sylhet", "Tangail", "Thakurgaon"];

const pays = [
  ["cod", "Cash on delivery", "Pay the rider when you have checked the laptop."],
  ["bkash", "bKash", "Pay to our merchant number after placing the order."],
  ["nagad", "Nagad", "Pay to our merchant number after placing the order."],
  ["rocket", "Rocket", "Pay to our merchant number after placing the order."],
  ["card", "Card / SSLCommerz", "Visa, Mastercard, AmEx and internet banking."],
  ["emi", "Card EMI", "3 to 36 months on partner banks."],
];

export default function Page() {
  const { cart, clearCart, removeLine, ready } = useStore();
  const router = useRouter();
  const { customer, addOrder } = useAuth();
  const [zone, setZone] = useState<"tangail" | "outside">("tangail");
  const [pay, setPay] = useState("cod");
  const [bankId, setBankId] = useState(activeEmiBanks.find((b) => b.slug === "brac-bank")?.id ?? activeEmiBanks[0].id);
  const [months, setMonths] = useState(12);
  const bank = activeEmiBanks.find((b) => b.id === bankId)!;
  const plan = bank.plans.find((p) => p.months === months) ?? bank.plans[bank.plans.length - 1];
  // came from a product's EMI plan: bank, tenure and which cart lines share the card are already chosen
  const [emiLines, setEmiLines] = useState<string[] | null>(null);
  useEffect(() => {
    const e = readEmiGroup();
    if (e) { setPay("emi"); setBankId(e.bankId); setMonths(e.months); setEmiLines(e.lines); }
  }, []);
  const [f, setF] = useState({ first: "", last: "", phone: "", email: "", address: "", upazila: "", district: "", note: "" });
  // Card EMI is all or nothing for an order: when it is chosen, this order holds only the items ticked on the EMI page
  // (everything, if none were ticked); the rest stay in the cart for a separate order.
  const grouped = emiLines ? cart.filter((l) => emiLines.includes(lineKey(l))) : [];
  const lines = pay === "emi" && grouped.length ? grouped : cart;
  const left = cart.filter((l) => !lines.includes(l));
  const sub = lines.reduce((s, l) => s + l.unit * l.qty, 0);
  const [code, setCode] = useState<string | null>(null);
  useEffect(() => { setCode(sessionStorage.getItem("nit.coupon")); }, []);
  // a signed-in customer does not retype their details
  useEffect(() => {
    if (!customer) return;
    const [first, ...rest] = customer.name.split(" ");
    setF((p) => ({ ...p, first: p.first || first, last: p.last || rest.join(" "), phone: p.phone || customer.phone, email: p.email || customer.email, address: p.address || customer.address }));
  }, [customer]);
  const disc = code && COUPONS[code] ? Math.round(sub * COUPONS[code]) : 0;
  const ship = zone === "tangail" ? 60 : 120;
  const total = sub - disc + ship;
  const emiBase = total; // the whole order, delivery included, goes on the card
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const pickZone = (k: "tangail" | "outside") => { setZone(k); setF((p) => ({ ...p, district: k === "tangail" ? "Tangail" : p.district === "Tangail" ? "" : p.district })); };
  const pickDistrict = (e: React.ChangeEvent<HTMLSelectElement>) => { setF({ ...f, district: e.target.value }); setZone(e.target.value === "Tangail" ? "tangail" : "outside"); };

  if (ready && cart.length === 0)
    return (<div className="wrap py-24 text-center"><h1 className="font-display text-4xl font-bold">Nothing to check out</h1><Link href="/laptops" className="btn mt-6">Browse laptops</Link></div>);

  const place = (e: React.FormEvent) => {
    e.preventDefault();
    const no = "NIT-" + Math.floor(100000 + Math.random() * 900000);
    sessionStorage.removeItem("nit.emi");
    sessionStorage.setItem("nit.last", JSON.stringify({ no, total, pay, name: `${f.first} ${f.last}`.trim(), phone: f.phone, zone }));
    if (customer) {
      addOrder({
        no, total, method: pay === "emi" ? `Card EMI · ${bank.name} · ${plan.months} months · ${formatBDT(emiBase)}` : pay,
        // a bundle is saved as its products, so the order stays complete even if the bundle is later deleted
        items: lines.flatMap((l) => {
          const bd = bundleOfLine(l.id);
          if (bd) return bundleLines(bd, l.qty);
          return [{ id: l.id, name: itemOf(l.id)?.name ?? l.id, qty: l.qty, unit: l.unit }];
        }),
      });
    }
    if (left.length) lines.forEach((l) => removeLine(l.id, l.ram, l.storage)); else clearCart();
    router.push("/order-success");
  };

  return (
    <form onSubmit={place} className="wrap py-8">
      <h1 className="font-display text-4xl md:text-6xl font-bold leading-none pb-5 border-b-[1.5px] border-ink">Checkout</h1>
      <div className="grid lg:grid-cols-[1fr_400px] gap-12 mt-8">
        <div className="space-y-10">
          <section>
            <h2 className="font-display text-2xl font-bold flex items-center gap-3"><span className="font-mono text-sm bg-ink text-white w-7 h-7 grid place-items-center">1</span> Contact &amp; address</h2>
            <div className="grid sm:grid-cols-2 gap-x-4 gap-y-4 mt-4">
              <label className="block text-[13.5px] font-semibold">First name<input required className="field mt-1.5" placeholder="First name" autoComplete="given-name" value={f.first} onChange={set("first")} /></label>
              <label className="block text-[13.5px] font-semibold">Last name<input required className="field mt-1.5" placeholder="Last name" autoComplete="family-name" value={f.last} onChange={set("last")} /></label>
              <label className="block text-[13.5px] font-semibold sm:col-span-2">Address<input required className="field mt-1.5" placeholder="House, road, area" autoComplete="street-address" value={f.address} onChange={set("address")} /></label>
              <label className="block text-[13.5px] font-semibold">Upazila / Thana<input required className="field mt-1.5" placeholder="Upazila / Thana" value={f.upazila} onChange={set("upazila")} /></label>
              <label className="block text-[13.5px] font-semibold">District
                <select required className="field mt-1.5" value={f.district} onChange={pickDistrict}>
                  <option value="" disabled>Select district</option>
                  {DISTRICTS.map((d) => (<option key={d} value={d}>{d}</option>))}
                </select>
              </label>
              <label className="block text-[13.5px] font-semibold">Mobile<input required className="field mt-1.5" type="tel" inputMode="tel" placeholder="01XXXXXXXXX" pattern="01[0-9]{9}" autoComplete="tel" value={f.phone} onChange={set("phone")} /></label>
              <label className="block text-[13.5px] font-semibold">Email <span className="font-normal text-mute">(optional)</span><input className="field mt-1.5" type="email" placeholder="you@example.com" autoComplete="email" value={f.email} onChange={set("email")} /></label>
              <label className="block text-[13.5px] font-semibold sm:col-span-2">Comment <span className="font-normal text-mute">(optional)</span><textarea className="field mt-1.5" rows={3} placeholder="Any special requirement or instruction for us?" value={f.note} onChange={set("note")} /></label>
            </div>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold flex items-center gap-3"><span className="font-mono text-sm bg-ink text-white w-7 h-7 grid place-items-center">2</span> Delivery</h2>
            <div className="grid sm:grid-cols-2 gap-3 mt-4">
              {([["tangail", "Inside Tangail town", "Same day · ৳60"], ["outside", "Outside Tangail", "1–3 days · ৳120"]] as const).map(([k, t, d]) => (
                <label key={k} className={`border-[1.5px] p-4 cursor-pointer flex gap-3 ${zone === k ? "border-ink bg-white" : "border-line"}`}>
                  <input type="radio" name="zone" checked={zone === k} onChange={() => pickZone(k)} className="mt-1 accent-[#ef4a23]" />
                  <span><b className="block">{t}</b><span className="text-sm text-mute">{d}</span></span>
                </label>
              ))}
            </div>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold flex items-center gap-3"><span className="font-mono text-sm bg-ink text-white w-7 h-7 grid place-items-center">3</span> Payment</h2>
            <div className="grid sm:grid-cols-2 gap-3 mt-4">
              {pays.map(([k, t, d]) => (
                <label key={k} className={`border-[1.5px] p-4 cursor-pointer flex gap-3 ${pay === k ? "border-ink bg-white" : "border-line"}`}>
                  <input type="radio" name="pay" checked={pay === k} onChange={() => setPay(k)} className="mt-1 accent-[#ef4a23]" />
                  <span><b className="block">{t}</b><span className="text-sm text-mute">{d}</span></span>
                </label>
              ))}
            </div>
            {pay === "emi" && (
              <div className="mt-3 bg-white border border-line p-4">
                <label className="eyebrow block">Your bank</label>
                <select value={bankId} onChange={(e) => setBankId(+e.target.value)} className="mt-2 mb-4 w-full h-11 border-[1.5px] border-line px-3 font-semibold bg-white">
                  {activeEmiBanks.map((b) => (<option key={b.id} value={b.id}>{b.name}</option>))}
                </select>
                <div className="eyebrow mb-2">Choose tenure</div>
                <div className="flex gap-2 flex-wrap">{bank.plans.map((pl) => (<button type="button" key={pl.months} onClick={() => setMonths(pl.months)} className={`px-4 h-12 border-[1.5px] text-left ${plan.months === pl.months ? "border-signal bg-signal/5" : "border-line"}`}><span className="block font-mono text-[12.5px] text-mute">{pl.months} months · {pl.rate}%</span><b>{formatBDT(emiInstalment(emiBase, pl))}</b>/mo</button>))}</div>
                <div className="mt-4 bg-paper border border-line-2 p-3 text-sm">
                  <div className="flex justify-between gap-3"><span><b>This whole order goes on the card</b> · {lines.length} {lines.length === 1 ? "item" : "items"} + delivery</span><b className="font-mono">{formatBDT(emiBase)}</b></div>
                  {left.length > 0 && <p className="mt-1.5 text-ink-2">{left.length} other {left.length === 1 ? "item stays" : "items stay"} in your cart. Order {left.length === 1 ? "it" : "them"} separately with another payment method.</p>}
                </div>
                <p className="text-sm text-ink-2 mt-3 border-l-[3px] border-brand pl-3"><b>No payment now.</b> Pay by card at our showroom, or on delivery when the rider brings it. The bank turns it into instalments.</p>
                <p className="text-xs text-mute mt-2">Estimate only. Your bank confirms the final plan.</p>
              </div>
            )}
          </section>
        </div>

        <aside className="self-start bg-white border-[1.5px] border-ink p-6 lg:sticky lg:top-[150px]">
          <div className="font-display text-2xl font-bold">Your order</div>
          <ul className="mt-4 divide-y divide-line-2 text-sm">
            {lines.map((l) => { const p = byId(l.id); const a = accessories.find((x) => x.id === l.id); return (
              <li key={`${l.id}${l.ram}${l.storage}`} className="py-3 flex justify-between gap-3"><span>{bundleOfLine(l.id)?.name ?? p?.name ?? a?.name} <span className="text-mute">× {l.qty}</span>{bundleOfLine(l.id) && <span className="block mt-1 text-xs text-mute font-normal">Includes {bundleOfLine(l.id)!.items.map((x) => x.name).join(", ")}</span>}</span><span className="font-mono">{formatBDT(l.unit * l.qty)}</span></li>
            ); })}
          </ul>
          {left.length > 0 && (
            <div className="mt-3 border-t border-dashed border-line pt-3 text-xs text-mute">
              <div className="font-semibold text-ink-2 mb-1">Not in this order, still in your cart</div>
              {left.map((l) => (<div key={lineKey(l)} className="flex justify-between gap-3"><span className="truncate">{bundleOfLine(l.id)?.name ?? byId(l.id)?.name ?? accessories.find((x) => x.id === l.id)?.name} × {l.qty}</span><span className="font-mono shrink-0">{formatBDT(l.unit * l.qty)}</span></div>))}
            </div>
          )}
          <dl className="mt-3 space-y-2 text-[14.5px] border-t border-line pt-4">
            <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-mono">{formatBDT(sub)}</dd></div>
            {disc > 0 && <div className="flex justify-between text-pine"><dt>Coupon {code}</dt><dd className="font-mono">−{formatBDT(disc)}</dd></div>}
            <div className="flex justify-between"><dt>Delivery</dt><dd className="font-mono">{formatBDT(ship)}</dd></div>
          </dl>
          <div className="flex justify-between font-display text-2xl font-bold mt-4 pt-4 border-t-[1.5px] border-ink"><span>Total</span><span>{formatBDT(total)}</span></div>
          <button className="btn btn-signal w-full mt-5 !h-12">Place order</button>
          <p className="text-xs text-mute mt-3">By placing the order you agree to our <Link href="/page/terms" className="underline">terms</Link> and <Link href="/page/refund" className="underline">return policy</Link>.</p>
        </aside>
      </div>
    </form>
  );
}
