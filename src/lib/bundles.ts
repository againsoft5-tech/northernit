import { accessories, byId, products, type Accessory, type Product } from "./data";

/* One catalogue row for anything that can sit inside a bundle: a laptop or an accessory. */
export type CItem = {
  id: string; name: string; price: number; kind: "laptop" | "accessory";
  /** short category label under the name */
  tag: string; href: string; inStock: boolean; p?: Product; a?: Accessory;
};

export const itemOf = (id: string): CItem | null => {
  const p = byId(id);
  if (p) return { id, name: p.name, price: p.price, kind: "laptop", tag: `Laptop · ${p.brand}`, href: `/product/${p.slug}`, inStock: p.stock > 0, p };
  const a = accessories.find((x) => x.id === id);
  if (a) return { id, name: a.name, price: a.price, kind: "accessory", tag: `${a.type} · ${a.brand}`, href: `/accessories/${a.slug}`, inStock: true, a };
  return null;
};
export const catalogue: CItem[] = [...products.map((p) => p.id), ...accessories.map((a) => a.id)].map((id) => itemOf(id)!).filter((i) => i.inStock);

/* ---------- free gifts (custom bundles) ---------- */
export type Gift = { id: string; name: string; value: number; icon: "shirt" | "pad" | "hub" | "bag" | "head" | "mouse" | "pad2" | "kb"; premium?: boolean };
export const GIFTS: Gift[] = [
  { id: "mousepad", name: "XL Desk Mat", value: 900, icon: "pad" },
  { id: "usbhub", name: "4-Port USB 3.0 Hub", value: 800, icon: "hub" },
  { id: "sleeve", name: "Laptop Sleeve", value: 1100, icon: "bag" },
  { id: "tee", name: "Northern IT T-shirt", value: 700, icon: "shirt" },
  { id: "earbuds", name: "Wired Earphones", value: 1200, icon: "head" },
  { id: "mouse", name: "Wireless Mouse", value: 1500, icon: "mouse", premium: true },
  { id: "gamepad", name: "USB Gamepad", value: 2200, icon: "pad2", premium: true },
  { id: "keyboard", name: "Compact Keyboard", value: 2400, icon: "kb", premium: true },
];
export const giftOf = (id: string) => GIFTS.find((g) => g.id === id);

/* one plan per bundle size: discount %, how many gifts to pick, whether premium gifts are open */
export type Plan = { size: number; pct: number; picks: number; premium: boolean };
export const PLANS: Plan[] = [
  { size: 2, pct: 3, picks: 1, premium: false },
  { size: 3, pct: 5, picks: 2, premium: false },
  { size: 4, pct: 8, picks: 2, premium: true },
];
export const planFor = (size: number) => PLANS.find((p) => p.size === size);
export const giftsFor = (plan: Plan) => GIFTS.filter((g) => plan.premium || !g.premium);
export function fitGifts(chosen: string[], plan: Plan): string[] {
  const pool = giftsFor(plan).map((g) => g.id);
  const kept = [...new Set(chosen)].filter((id) => pool.includes(id)).slice(0, plan.picks);
  return [...kept, ...pool.filter((id) => !kept.includes(id))].slice(0, plan.picks);
}

/* ---------- bundles ---------- */
export type Bundle = {
  slug: string; name: string; tagline: string; type: string;
  items: CItem[]; total: number; price: number; save: number; pct: number;
  inStock: boolean; custom?: boolean; gifts?: Gift[];
};
export const BUNDLE_TYPES = ["Gaming", "Student", "Work", "Creator"];

const priceAfter = (total: number, pct: number) => Math.round((total * (1 - pct / 100)) / 100) * 100;

function make(slug: string, name: string, tagline: string, type: string, ids: string[], pct: number, extra: Partial<Bundle> = {}): Bundle {
  const items = ids.map((i) => itemOf(i)!);
  const total = items.reduce((s, i) => s + i.price, 0);
  const price = priceAfter(total, pct);
  return { slug, name, tagline, type, items, total, price, save: total - price, pct: Math.round(((total - price) / total) * 100), inStock: items.every((i) => i.inStock), ...extra };
}

type Def = [slug: string, name: string, tagline: string, type: string, ids: string[], pct: number];
const DEFS: Def[] = [
  ["lenovo-loq-gaming-kit", "Lenovo LOQ 15IAX9 gaming kit", "Everything to start gaming on day one: laptop, mechanical keyboard, wireless mouse and a headset, priced together.", "Gaming", ["p01", "a11", "a09", "a10"], 5],
  ["tuf-a15-esports-pack", "ASUS TUF A15 e-sports pack", "A 144Hz laptop with a wireless gaming mouse, a headset and a 65W charger for long sessions.", "Gaming", ["p02", "a09", "a10", "a07"], 5],
  ["vivobook-go-student-pack", "Vivobook Go 15 student pack", "A light, affordable laptop with a silent mouse and a 1TB portable SSD for projects. Ready for the first day of class.", "Student", ["p25", "a02", "a08"], 4],
  ["vivobook-s14-travel-pack", "Vivobook S14 travel pack", "A slim 14-inch laptop with a 65W GaN charger and a 1TB portable SSD, for people who carry it everywhere.", "Student", ["p24", "a07", "a08"], 4],
  ["latitude-office-pack", "Dell Latitude 5450 office pack", "A business-class laptop with a silent mouse, a fast charger and a portable SSD for backups.", "Work", ["p20", "a02", "a07", "a08"], 4],
  ["macbook-air-13-pack", "MacBook Air 13 M4 pack", "A MacBook Air with a 65W charger and a portable 1TB SSD so storage never runs out.", "Work", ["p14", "a07", "a08"], 3],
  ["envy-x360-mouse-duo", "HP ENVY x360 + silent mouse", "A 2-in-1 touchscreen laptop and a silent wireless mouse, bought together.", "Student", ["p26", "a02"], 3],
  ["victus-16-creator-pack", "HP Victus 16 creator pack", "RTX 4060 power for editing, plus a 1TB portable SSD and a wireless mouse for the timeline.", "Creator", ["p03", "a08", "a09"], 4],
  ["macbook-air-15-creator-pack", "MacBook Air 15 M4 creator pack", "A big, quiet 15-inch Air with a portable SSD and a silent mouse.", "Creator", ["p23", "a08", "a02"], 3],
];
export const bundles: Bundle[] = DEFS.map(([s, n, t, ty, ids, pct]) => make(s, n, t, ty, ids, pct)).filter((b) => b.inStock);
export const bundleBySlug = (slug: string) => bundles.find((b) => b.slug === slug);

/* ---------- customer-made bundles ---------- */
const CUSTOM = "c-";
/** cart / link code: c-<id.id.id>~<gift.gift> */
export const customCode = (ids: string[], gifts: string[]) => `${CUSTOM}${ids.join(".")}~${gifts.join(".")}`;

export function customBundle(ids: string[], giftIds: string[]): Bundle | null {
  const plan = planFor(ids.length);
  if (!plan) return null;
  const items = ids.map((i) => itemOf(i));
  if (items.some((i) => !i)) return null;
  const gifts = fitGifts(giftIds, plan).map((g) => giftOf(g)!);
  const its = items as CItem[];
  const total = its.reduce((s, i) => s + i.price, 0);
  const price = priceAfter(total, plan.pct);
  return {
    slug: customCode(ids, gifts.map((g) => g.id)), name: `My Custom Bundle · ${its.length} items`, tagline: "Built by you", type: "Custom",
    items: its, total, price, save: total - price, pct: Math.round(((total - price) / total) * 100), inStock: its.every((i) => i.inStock), custom: true, gifts,
  };
}

/** a bundle from its cart key (without the "b:" prefix): a shop bundle's slug or a custom code */
export function bundleByKey(key: string): Bundle | null {
  if (!key.startsWith(CUSTOM)) return bundleBySlug(key) ?? null;
  const [items, gifts] = key.slice(CUSTOM.length).split("~");
  const ids = (items || "").split(".").filter(Boolean).slice(0, 4);
  return customBundle(ids, (gifts || "").split(".").filter(Boolean));
}
export const bundleLineId = (b: Bundle) => `b:${b.slug}`;
export const bundleOfLine = (lineId: string) => (lineId.startsWith("b:") ? bundleByKey(lineId.slice(2)) : null);

/** A bundle as plain product lines, for an order. The order keeps the products and their prices, not a link to
    the bundle, so it stays complete after the bundle is deleted. The bundle discount is spread over the items
    (the first item takes any rounding), so the lines add up to exactly the price paid. Gifts are free lines. */
export function bundleLines(b: Bundle, qty: number): { id: string; name: string; qty: number; unit: number; bundle: string }[] {
  const shares = b.items.map((i) => Math.round((i.price * b.price) / b.total));
  shares[0] += b.price - shares.reduce((s, x) => s + x, 0);
  return [
    ...b.items.map((i, k) => ({ id: i.id, name: i.name, qty, unit: shares[k], bundle: b.name })),
    ...(b.gifts ?? []).map((g) => ({ id: `gift:${g.id}`, name: `Free gift: ${g.name}`, qty, unit: 0, bundle: b.name })),
  ];
}
