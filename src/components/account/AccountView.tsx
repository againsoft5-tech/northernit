"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { Camera, CreditCard, Heart, KeyRound, LayoutGrid, LogOut, ShoppingBag, User as UserIcon } from "lucide-react";
import { ItemArt } from "@/components/bundles/Parts";
import { ProductCard } from "@/components/ProductCard";
import { AuthError, initials, useAuth, type Customer, type Order, type OrderStatus } from "@/lib/auth";
import { itemOf } from "@/lib/bundles";
import { byId, formatBDT, type Product } from "@/lib/data";
import { useStore } from "@/lib/store";

type Tab = "dashboard" | "orders" | "wishlist" | "payments" | "profile";
const TABS: [Exclude<Tab, "profile">, string, typeof LayoutGrid][] = [
  ["dashboard", "Dashboard", LayoutGrid], ["orders", "Orders", ShoppingBag], ["wishlist", "Wishlist", Heart], ["payments", "Payments", CreditCard],
];
const STATS: { key: OrderStatus; label: string; ring: string }[] = [
  { key: "pending", label: "Pending", ring: "#f5a623" }, { key: "processing", label: "Processing", ring: "#3749bb" },
  { key: "completed", label: "Completed", ring: "#1b7f4b" }, { key: "cancelled", label: "Cancelled", ring: "#d9422a" },
];
const PILL: Record<string, string> = {
  pending: "bg-[#fff4d6] text-[#8a5a00]", processing: "bg-[#e3ebff] text-[#2339a8]", completed: "bg-[#e1f5ea] text-[#136a3c]", cancelled: "bg-[#fde4e0] text-[#b1301b]",
};
const payTone = (p: string): OrderStatus => (p === "paid" ? "completed" : p === "partial" ? "processing" : p === "refunded" ? "cancelled" : "pending");
const label = (s: string) => s.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());
const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const box = "bg-white border border-line rounded-[10px]";
const lab = "block text-[13.5px] font-semibold mb-1.5";

const Pill = ({ s, text }: { s: string; text?: string }) => <span className={`inline-block text-[12.5px] font-semibold px-2.5 py-1 rounded-full ${PILL[s] ?? PILL.pending}`}>{text ?? label(s)}</span>;

/** a customer's photo, or their initials */
function Avatar({ c, size = 56 }: { c: Customer; size?: number }) {
  return c.avatar
    // eslint-disable-next-line @next/next/no-img-element
    ? <img src={c.avatar} alt="" width={size} height={size} className="rounded-full object-cover shrink-0" style={{ width: size, height: size }} />
    : <span className="rounded-full bg-ink text-white grid place-items-center font-display font-bold shrink-0" style={{ width: size, height: size, fontSize: size * 0.36 }}>{initials(c.name)}</span>;
}

function Ring({ title, count, pct, color }: { title: string; count: number; pct: number; color: string }) {
  const C = 2 * Math.PI * 26;
  return (
    <div className="text-center">
      <div className="relative h-[84px] w-[84px] mx-auto">
        <svg viewBox="0 0 64 64" className="-rotate-90" aria-hidden>
          <circle cx="32" cy="32" r="26" fill="none" stroke="#e7eaf0" strokeWidth="6" />
          <circle cx="32" cy="32" r="26" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" strokeDasharray={`${(C * pct) / 100} ${C}`} />
        </svg>
        <span className="absolute inset-0 grid place-content-center leading-none"><b className="font-display text-xl">{count}</b><small className="text-[11px] text-mute mt-0.5">{pct}%</small></span>
      </div>
      <p className="text-[13px] mt-2 text-ink-2">{title}</p>
    </div>
  );
}

function Thumbs({ o }: { o: Order }) {
  return (
    <span className="flex -space-x-2 shrink-0">
      {o.items.slice(0, 3).map((l) => {
        const it = itemOf(l.id);
        return <span key={l.id} title={l.name} className="h-10 w-12 bg-white border border-line rounded-[6px] p-0.5 grid place-items-center overflow-hidden">{it ? <ItemArt i={it} className="max-h-full" /> : null}</span>;
      })}
    </span>
  );
}

function OrderList({ orders, empty }: { orders: Order[]; empty: ReactNode }) {
  if (!orders.length) return <p className="text-mute">{empty}</p>;
  return (
    <ul className="divide-y divide-line-2">
      {orders.map((o) => {
        const due = o.status === "cancelled" ? 0 : o.total - o.paid;
        return (
          <li key={o.no} className="py-4 first:pt-0 last:pb-0">
            <div className="flex items-center gap-3 flex-wrap">
              <p className="mr-auto"><b className="font-mono">#{o.no}</b><span className="text-mute text-[13.5px] ml-3">{day(o.date)}</span></p>
              <Pill s={o.status} />
              <b className="font-mono">{formatBDT(o.total)}</b>
            </div>
            <div className="flex items-center gap-3 mt-2.5 min-w-0">
              <Thumbs o={o} />
              <span className="truncate text-ink-2 text-sm">{o.items[0].name}{o.items.length > 1 ? ` +${o.items.length - 1} more` : ""}</span>
            </div>
            <div className="flex items-center gap-x-4 gap-y-1 flex-wrap mt-2.5 text-[13px] text-mute">
              <span>Payment: {label(o.payment)}</span>
              {o.shipment && <span>Delivery: {label(o.shipment)}</span>}
              {due > 0 && <span className="text-[#b1301b] font-semibold">Due {formatBDT(due)}</span>}
              <Link href={`/order-track?id=${o.no}`} className="ml-auto text-brand font-semibold hover:underline">Track order</Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** shrink a chosen photo to a small square so it fits in the browser's storage */
function shrink(file: File): Promise<string> {
  return new Promise((ok, no) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const s = 256, k = Math.max(s / img.width, s / img.height), c = document.createElement("canvas");
      c.width = c.height = s;
      const g = c.getContext("2d")!;
      g.drawImage(img, (s - img.width * k) / 2, (s - img.height * k) / 2, img.width * k, img.height * k);
      URL.revokeObjectURL(url);
      ok(c.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => { URL.revokeObjectURL(url); no(new Error("bad image")); };
    img.src = url;
  });
}

const H = ({ children, right }: { children: ReactNode; right?: ReactNode }) => <div className="flex items-center justify-between gap-3 mb-4"><h2 className="font-display text-xl font-bold">{children}</h2>{right}</div>;

export default function AccountView() {
  const { say, wishlist } = useStore();
  const { ready, customer, signOut, updateProfile, setPin: savePin, clearPin } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const asked = params.get("tab");
  const tab: Tab = (["dashboard", "orders", "wishlist", "payments", "profile"] as const).find((t) => t === asked) ?? "dashboard";

  const [form, setForm] = useState({ name: "", email: "", altPhone: "", city: "", region: "", address: "" });
  const [formMsg, setFormMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pinOpen, setPinOpen] = useState(false);
  const [pin, setPin] = useState({ a: "", b: "", err: "", busy: false });
  const [photoErr, setPhotoErr] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  // signed out → login, which comes back to this exact tab once signed in
  useEffect(() => {
    if (ready && !customer) router.replace(`/login?next=${encodeURIComponent(location.pathname + location.search)}`);
  }, [ready, customer, router]);

  const cid = customer?.id;
  useEffect(() => {
    if (!customer) return;
    setForm({ name: customer.name, email: customer.email, altPhone: customer.altPhone, city: customer.city, region: customer.region, address: customer.address });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cid]);

  const orders = customer?.orders ?? [];
  const live = useMemo(() => orders.filter((o) => o.status !== "cancelled"), [orders]);
  const wl = wishlist.map((id) => byId(id)).filter(Boolean) as Product[];
  const payments = useMemo(() => orders.filter((o) => o.paid > 0).map((o) => ({ ...o })), [orders]);
  const dueOrders = live.filter((o) => o.total - o.paid > 0);

  const go = (t: Tab) => router.replace(t === "dashboard" ? "/account" : `/account?tab=${t}`, { scroll: false });

  if (!ready || !customer) return <div className="wrap py-8 min-h-[60vh]" />;

  const stats = STATS.map((s) => {
    const count = orders.filter((o) => o.status === s.key).length;
    return { ...s, count, pct: orders.length ? Math.round((count / orders.length) * 100) : 0 };
  });
  const spent = live.reduce((s, o) => s + o.total, 0);
  const set = (k: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submitProfile = (e: FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 2) return setFormMsg({ ok: false, text: "Enter your full name" });
    if (form.email.trim() && !EMAIL.test(form.email.trim())) return setFormMsg({ ok: false, text: "Enter a valid email address" });
    updateProfile({ name: form.name.trim(), email: form.email.trim(), altPhone: form.altPhone.trim(), city: form.city.trim(), region: form.region.trim(), address: form.address.trim() });
    setFormMsg({ ok: true, text: "Saved" });
    setTimeout(() => setFormMsg(null), 2500);
  };

  const submitPin = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(pin.a)) return setPin((p) => ({ ...p, err: "PIN must be exactly 4 digits" }));
    if (pin.a !== pin.b) return setPin((p) => ({ ...p, err: "PINs don't match" }));
    try { await savePin(pin.a); say("PIN saved"); setPinOpen(false); setPin({ a: "", b: "", err: "", busy: false }); }
    catch (er) { setPin((p) => ({ ...p, err: er instanceof AuthError ? er.message : "Couldn't save the PIN" })); }
  };

  const pickPhoto = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) return setPhotoErr("Please choose an image (JPG, PNG or WebP).");
    if (file.size > 5 * 1024 * 1024) return setPhotoErr("Image is too large, maximum 5 MB.");
    setPhotoErr("");
    try { updateProfile({ avatar: await shrink(file) }); } catch { setPhotoErr("Couldn't read that image."); }
  };
  const choosePhoto = () => fileRef.current?.click();
  const logout = () => { signOut(); router.push("/"); };

  const chip = "inline-flex items-center gap-2 h-10 px-4 rounded-full border border-line text-[14px] font-semibold hover:border-ink";

  return (
    <div className="wrap py-8">
      <nav aria-label="Breadcrumb" className="text-[13.5px] text-mute font-mono flex items-center gap-2 mb-5"><Link href="/" className="hover:text-ink">Home</Link><span aria-hidden>/</span><span className="text-ink">Account</span></nav>

      <section className={`${box} p-5`}>
        <div className="flex items-center gap-4 flex-wrap">
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={pickPhoto} />
          <button type="button" onClick={choosePhoto} className="relative shrink-0" aria-label={customer.avatar ? "Change profile photo" : "Add profile photo"} title={customer.avatar ? "Change photo" : "Add photo"}>
            <Avatar c={customer} size={64} />
            <span className="absolute -right-1 -bottom-1 h-7 w-7 rounded-full bg-signal text-white grid place-items-center border-2 border-white"><Camera size={14} /></span>
          </button>
          <p className="min-w-0 mr-auto"><b className="block font-display text-xl leading-tight">{customer.name}</b><span className="text-mute text-[14px] break-all">{customer.phone}{customer.email ? ` · ${customer.email}` : ""}</span></p>
          <div className="flex gap-2">
            <button onClick={() => go("profile")} className={`${chip} ${tab === "profile" ? "bg-ink text-white border-ink" : ""}`}><UserIcon size={16} />Profile</button>
            <button onClick={logout} className={chip}><LogOut size={16} />Logout</button>
          </div>
        </div>
        <nav role="tablist" className="mt-5 -mx-1 px-1 flex gap-1 overflow-x-auto no-scrollbar border-t border-line-2 pt-4">
          {TABS.map(([k, name, Ic]) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => go(k)} className={`shrink-0 inline-flex items-center gap-2 h-11 px-4 rounded-[6px] text-[14.5px] font-semibold ${tab === k ? "bg-ink text-white" : "hover:bg-paper"}`}><Ic size={17} />{name}</button>
          ))}
        </nav>
      </section>

      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_320px] gap-6 mt-6 items-start">
        <div className="min-w-0 space-y-6">
          {tab === "dashboard" && (
            <>
              <section className={`${box} p-5`}>
                <H right={<button onClick={() => go("orders")} className="text-[14px] font-semibold text-brand hover:underline">View orders</button>}>Order status</H>
                <div className="flex gap-8 flex-wrap text-[14px] text-mute mb-5">
                  <span>Total orders <b className="text-ink text-lg ml-1">{orders.length}</b></span>
                  <span>Total spent <b className="text-signal text-lg ml-1">{formatBDT(spent)}</b></span>
                </div>
                {orders.length ? <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">{stats.map((s) => <Ring key={s.key} title={s.label} count={s.count} pct={s.pct} color={s.ring} />)}</div> : <p className="text-mute">No orders yet.</p>}
              </section>
              <section className={`${box} p-5`}>
                <H right={<button onClick={() => go("orders")} className="text-[14px] font-semibold text-brand hover:underline">See all</button>}>Recent orders</H>
                <OrderList orders={orders.slice(0, 3)} empty="No orders yet. Place your first order from the shop." />
              </section>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => go("payments")} className={`${box} p-4 flex items-center gap-3 hover:border-ink text-left`}><CreditCard size={22} /><span className="font-semibold">Payments</span>{dueOrders.length > 0 && <em className="not-italic ml-auto text-xs font-bold bg-signal text-white rounded-full px-2 py-0.5">{dueOrders.length}</em>}</button>
                <button onClick={() => go("wishlist")} className={`${box} p-4 flex items-center gap-3 hover:border-ink text-left`}><Heart size={22} /><span className="font-semibold">Wishlist</span>{wl.length > 0 && <em className="not-italic ml-auto text-xs font-bold bg-signal text-white rounded-full px-2 py-0.5">{wl.length}</em>}</button>
              </div>
            </>
          )}

          {tab === "orders" && (
            <section className={`${box} p-5`}>
              <H right={<span className="text-mute text-sm">{orders.length} total</span>}>My orders</H>
              <OrderList orders={orders} empty="No orders yet. Place your first order from the shop." />
              {!orders.length && <Link href="/laptops" className="btn mt-4">Start shopping</Link>}
            </section>
          )}

          {tab === "wishlist" && (
            <section>
              <H right={wl.length > 0 ? <span className="text-mute text-sm">{wl.length} saved</span> : null}>Wishlist</H>
              {wl.length ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">{wl.map((p) => <ProductCard key={p.id} p={p} />)}</div>
              ) : (
                <div className={`${box} p-10 text-center`}><Heart className="mx-auto text-mute" size={30} /><b className="block mt-3">Your wishlist is empty</b><p className="text-mute text-sm mt-1">Tap the heart on any product to save it here.</p><Link href="/laptops" className="btn mt-4">Browse laptops</Link></div>
              )}
            </section>
          )}

          {tab === "payments" && (
            <section className={`${box} p-5`}>
              <H>Payments</H>
              {!payments.length ? <p className="text-mute">No payments yet.</p> : (
                <ul className="divide-y divide-line-2">
                  {payments.map((p) => (
                    <li key={p.no} className="py-3.5 first:pt-0 last:pb-0 flex items-center gap-3 flex-wrap">
                      <p className="mr-auto min-w-0"><b className="font-mono block">#{p.no}</b><span className="text-mute text-[13.5px]">{day(p.date)} · {p.method}{p.trx ? ` · ${p.trx}` : ""}</span></p>
                      <b className="font-mono">{formatBDT(p.paid)}</b>
                      <Pill s={payTone(p.payment)} text={label(p.payment)} />
                    </li>
                  ))}
                </ul>
              )}
              {dueOrders.length > 0 && (
                <div className="mt-5 border-t border-line-2 pt-4">
                  <h3 className="font-semibold mb-2">Still due</h3>
                  {dueOrders.map((o) => <p key={o.no} className="flex justify-between text-sm py-1"><span className="font-mono">#{o.no}</span><b className="text-[#b1301b] font-mono">{formatBDT(o.total - o.paid)}</b></p>)}
                </div>
              )}
            </section>
          )}

          {tab === "profile" && (
            <section className={`${box} p-5`}>
              <H right={<span className="text-mute text-sm">Customer since {day(customer.since)}</span>}>Account profile</H>
              <div className="flex items-center gap-4 pb-5 mb-5 border-b border-line-2">
                <Avatar c={customer} size={80} />
                <div>
                  <b>Profile photo</b>
                  <p className="text-mute text-[13.5px]">JPG, PNG or WebP, up to 5 MB.</p>
                  <div className="flex gap-2 mt-2">
                    <button type="button" className="btn btn-sm" onClick={choosePhoto}>{customer.avatar ? "Change photo" : "Upload photo"}</button>
                    {customer.avatar && <button type="button" className="btn btn-line btn-sm" onClick={() => updateProfile({ avatar: "" })}>Remove</button>}
                  </div>
                  {photoErr && <small className="block text-[13px] text-[#b1301b] mt-1.5" role="alert">{photoErr}</small>}
                </div>
              </div>
              <form onSubmit={submitProfile} className="grid sm:grid-cols-2 gap-4">
                <label><span className={lab}>Full name</span><input className="field" value={form.name} onChange={set("name")} autoComplete="name" /></label>
                <label><span className={lab}>Mobile number</span><input className="field bg-paper" value={customer.phone} disabled title="Your sign-in number" /></label>
                <label><span className={lab}>Email</span><input className="field" type="email" value={form.email} onChange={set("email")} autoComplete="email" placeholder="you@example.com" /></label>
                <label><span className={lab}>Alternate number</span><input className="field" value={form.altPhone} onChange={set("altPhone")} inputMode="tel" placeholder="Another number we can call" /></label>
                <label><span className={lab}>City / District</span><input className="field" value={form.city} onChange={set("city")} placeholder="e.g. Tangail" /></label>
                <label><span className={lab}>Area / Thana</span><input className="field" value={form.region} onChange={set("region")} placeholder="e.g. Sadar" /></label>
                <label className="sm:col-span-2"><span className={lab}>Delivery address</span><textarea className="field" rows={3} value={form.address} onChange={set("address")} placeholder="House, road, area" /></label>
                <div className="sm:col-span-2 flex items-center gap-4">
                  <button className="btn">Save changes</button>
                  {formMsg && <span className={`text-sm font-semibold ${formMsg.ok ? "text-pine" : "text-[#b1301b]"}`} role="status">{formMsg.text}</span>}
                </div>
              </form>
            </section>
          )}
        </div>

        <aside className="space-y-6">
          <section className={`${box} p-5`}>
            <div className="flex items-center justify-between gap-3"><h3 className="font-display text-lg font-bold">Login PIN</h3><Pill s={customer.hasPin ? "completed" : "pending"} text={customer.hasPin ? "Set" : "Not set"} /></div>
            <p className="text-mute text-[14px] mt-2">{customer.hasPin ? "Your 4-digit PIN is set. Sign in with it instead of waiting for an SMS code." : `Sign in faster: set a 4-digit PIN for ${customer.phone}.`}</p>
            {pinOpen ? (
              <form onSubmit={submitPin} className="mt-4 space-y-3">
                <input className="field" value={pin.a} onChange={(e) => setPin({ ...pin, a: e.target.value.replace(/\D/g, "").slice(0, 4), err: "" })} inputMode="numeric" type="password" placeholder="New PIN" aria-label="New PIN" autoFocus />
                <input className="field" value={pin.b} onChange={(e) => setPin({ ...pin, b: e.target.value.replace(/\D/g, "").slice(0, 4), err: "" })} inputMode="numeric" type="password" placeholder="Confirm PIN" aria-label="Confirm PIN" />
                {pin.err && <small className="block text-[13px] text-[#b1301b]" role="alert">{pin.err}</small>}
                <div className="flex gap-2"><button type="button" className="btn btn-line flex-1 justify-center" onClick={() => setPinOpen(false)}>Cancel</button><button className="btn flex-1 justify-center">Save PIN</button></div>
              </form>
            ) : (
              <div className="mt-4 space-y-2">
                <button className="btn w-full justify-center" onClick={() => setPinOpen(true)}><KeyRound size={16} />{customer.hasPin ? "Change PIN" : "Set PIN"}</button>
                {customer.hasPin && <button className="btn btn-line w-full justify-center" onClick={() => { clearPin(); say("PIN removed"); }}>Remove PIN</button>}
              </div>
            )}
          </section>
          <section className={`${box} p-5`}>
            <h3 className="font-display text-lg font-bold">Need help?</h3>
            <p className="text-mute text-[14px] mt-2">Track deliveries, warranty claims or anything about an order.</p>
            <div className="mt-3 flex flex-col gap-2 text-[14.5px] font-semibold text-brand">
              <Link href="/order-track" className="hover:underline">Track an order</Link>
              <button onClick={() => go("profile")} className="text-left hover:underline">Account profile</button>
              <Link href="/contact" className="hover:underline">Contact support</Link>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
