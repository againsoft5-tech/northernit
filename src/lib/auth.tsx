"use client";
/* DEMO customer accounts, kept in this browser's localStorage so the storefront can be shown without a backend.
   Same flow as the AgainERP storefront: sign in with a mobile number, then the 4-digit PIN when the customer has
   set one, otherwise a one-time code by SMS; a new number becomes an account. When the real API is connected,
   replace the functions below with calls to it; the pages do not need to change.
   PINs are only SHA-256 hashed here, which is NOT real security. The demo OTP is always 1234. */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type OrderStatus = "pending" | "processing" | "completed" | "cancelled";
export type OrderLine = { id: string; name: string; qty: number; unit: number; bundle?: string };
export type Order = {
  no: string; date: string; items: OrderLine[]; total: number; paid: number; status: OrderStatus;
  payment: "paid" | "partial" | "unpaid" | "refunded"; shipment: string; method: string; trx?: string;
};
export type User = {
  id: string; name: string; phone: string; email: string; altPhone: string; city: string; region: string; address: string;
  pin: string; avatar: string; since: string; orders: Order[];
};
export type Customer = Omit<User, "pin"> & { hasPin: boolean };
export type Profile = Partial<Pick<User, "name" | "email" | "altPhone" | "city" | "region" | "address" | "avatar">>;

export const DEMO_OTP = "1234";
export const DEMO_LOGIN = { phone: "01700000000", pin: "1234" };

const USERS = "nit.users", SESSION = "nit.session";
const DAY = 864e5;
const iso = (daysAgo: number) => new Date(Date.now() - daysAgo * DAY).toISOString();

async function sha(s: string) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("nit:" + s));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
export class AuthError extends Error {}

export const isBdMobile = (v: string) => /^(?:\+?88)?01[3-9]\d{8}$/.test(v.replace(/[\s-]/g, ""));
const clean = (v: string) => v.replace(/[\s-]/g, "").replace(/^\+?88/, "");
export const maskPhone = (p: string) => p.slice(0, 3) + "•••••" + p.slice(-3);

const readUsers = (): User[] => { try { return JSON.parse(localStorage.getItem(USERS) || "[]"); } catch { return []; } };
const writeUsers = (u: User[]) => localStorage.setItem(USERS, JSON.stringify(u));

async function seedDemo(): Promise<User> {
  return {
    id: "u-demo", name: "Demo Customer", phone: DEMO_LOGIN.phone, email: "demo@northernit.example", altPhone: "", city: "Tangail", region: "Sadar", address: "Station Road, Tangail Sadar",
    pin: await sha(DEMO_LOGIN.pin), avatar: "", since: iso(210),
    orders: [
      { no: "NIT-495533", date: iso(1), status: "processing", total: 139560, paid: 40000, payment: "partial", shipment: "packing", method: "bKash", trx: "BK7H2Q9XA1", items: [{ id: "p03", name: "HP Victus 16-r0", qty: 1, unit: 139500 }] },
      { no: "NIT-491207", date: iso(5), status: "completed", total: 6620, paid: 6620, payment: "paid", shipment: "delivered", method: "Cash on delivery", items: [{ id: "a02", name: "Logitech M331 Silent Plus", qty: 1, unit: 1650 }, { id: "a07", name: "Anker 735 Charger (Nano II 65W)", qty: 1, unit: 4910 }] },
      { no: "NIT-482910", date: iso(26), status: "completed", total: 104560, paid: 104560, payment: "paid", shipment: "delivered", method: "Nagad", trx: "NG55K02LPE", items: [{ id: "p01", name: "Lenovo LOQ 15IAX9", qty: 1, unit: 104500 }] },
      { no: "NIT-488004", date: iso(20), status: "cancelled", total: 48960, paid: 0, payment: "unpaid", shipment: "", method: "Cash on delivery", items: [{ id: "p09", name: "HP Laptop 15-fd0", qty: 1, unit: 48900 }] },
      { no: "NIT-480112", date: iso(48), status: "pending", total: 1860, paid: 0, payment: "unpaid", shipment: "", method: "Cash on delivery", items: [{ id: "a05", name: "ONIKUMA T209 Earbuds", qty: 1, unit: 1800 }] },
    ],
  };
}

type Ctx = {
  ready: boolean; customer: Customer | null;
  /** which way this number signs in: its PIN, or a code by SMS */
  method: (phone: string) => Promise<{ method: "pin" | "otp"; masked: string; isNew: boolean }>;
  requestOtp: (phone: string) => Promise<{ masked: string }>;
  verifyOtp: (phone: string, otp: string, name?: string) => Promise<void>;
  loginPin: (phone: string, pin: string) => Promise<void>;
  signOut: () => void;
  updateProfile: (p: Profile) => void;
  setPin: (pin: string) => Promise<void>;
  clearPin: () => void;
  addOrder: (o: { no: string; total: number; items: OrderLine[]; method: string }) => void;
};
const A = createContext<Ctx | null>(null);
export const useAuth = () => { const c = useContext(A); if (!c) throw new Error("useAuth outside AuthProvider"); return c; };

const METHOD_NAME: Record<string, string> = { cod: "Cash on delivery", bkash: "bKash", nagad: "Nagad", card: "Card", emi: "EMI" };

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [uid, setUid] = useState<string | null>(null);
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    (async () => {
      let u = readUsers();
      // older demo data (password logins) is replaced by the PIN flow
      if (!u.some((x) => x.id === "u-demo" && "pin" in x)) { u = [await seedDemo(), ...u.filter((x) => x.id !== "u-demo" && "pin" in x)]; writeUsers(u); }
      setUsers(u);
      const s = localStorage.getItem(SESSION);
      setUid(s && u.some((x) => x.id === s) ? s : null);
      setReady(true);
    })();
  }, []);

  const save = useCallback((fn: (u: User[]) => User[]) => {
    setUsers((cur) => { const next = fn(cur); writeUsers(next); return next; });
  }, []);
  const begin = (id: string) => { localStorage.setItem(SESSION, id); setUid(id); };

  const api = useMemo<Ctx>(() => {
    const me = users.find((x) => x.id === uid) ?? null;
    const customer: Customer | null = me ? (({ pin, ...rest }) => ({ ...rest, hasPin: !!pin }))(me) : null;
    const patch = (fn: (u: User) => User) => save((all) => all.map((x) => (x.id === uid ? fn(x) : x)));
    return {
      ready, customer,
      async method(phone) {
        if (!isBdMobile(phone)) throw new AuthError("Enter your mobile number, e.g. 01712345678");
        const u = readUsers().find((x) => x.phone === clean(phone));
        return { method: u?.pin ? "pin" : "otp", masked: maskPhone(clean(phone)), isNew: !u };
      },
      async requestOtp(phone) {
        if (!isBdMobile(phone)) throw new AuthError("Enter a valid 11-digit number");
        return { masked: maskPhone(clean(phone)) };
      },
      async verifyOtp(phone, otp, name) {
        if (otp !== DEMO_OTP) throw new AuthError("That code is not right");
        const ph = clean(phone);
        let u = readUsers().find((x) => x.phone === ph);
        if (!u) {
          if (!name || name.trim().length < 2) throw new AuthError("Enter your name to create the account");
          u = { id: "u-" + Date.now(), name: name.trim(), phone: ph, email: "", altPhone: "", city: "", region: "", address: "", pin: "", avatar: "", since: new Date().toISOString(), orders: [] };
          const created = u;
          save((all) => [...all, created]);
        }
        begin(u.id);
      },
      async loginPin(phone, pin) {
        const u = readUsers().find((x) => x.phone === clean(phone));
        if (!u || !u.pin || u.pin !== (await sha(pin))) throw new AuthError("That PIN is not right");
        begin(u.id);
      },
      signOut() { localStorage.removeItem(SESSION); setUid(null); },
      updateProfile: (p) => patch((u) => ({ ...u, ...p })),
      async setPin(pin) {
        if (!/^\d{4}$/.test(pin)) throw new AuthError("PIN must be exactly 4 digits");
        const h = await sha(pin);
        patch((u) => ({ ...u, pin: h }));
      },
      clearPin: () => patch((u) => ({ ...u, pin: "" })),
      addOrder: (o) => {
        const method = METHOD_NAME[o.method] ?? o.method;
        patch((u) => ({ ...u, orders: [{ no: o.no, total: o.total, items: o.items, date: new Date().toISOString(), status: "pending", paid: 0, payment: "unpaid", shipment: "", method }, ...u.orders] }));
      },
    };
  }, [ready, users, uid, save]);

  return <A.Provider value={api}>{children}</A.Provider>;
}

export const initials = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("") || "U";
