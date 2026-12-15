import { products, type Product } from "./data";

/* Demo offers for the client presentation. Titles, amounts, dates and terms are placeholders
   until Northern IT confirms the real campaigns. Dates are Bangladesh time (UTC+6). */

export type OfferType = "Discount" | "EMI & Bank" | "Bundle" | "Gift" | "Exchange" | "Student" | "Coupon";
export const offerTypes: OfferType[] = ["Discount", "EMI & Bank", "Bundle", "Student", "Gift", "Exchange", "Coupon"];

export type Offer = {
  slug: string;
  type: OfferType;
  title: string;
  value: string;      // big headline on the card, e.g. "Up to ৳12,000 off"
  summary: string;
  start: string;      // ISO
  end: string;        // ISO
  tone: "signal" | "brand" | "pine" | "ink" | "gold";
  image: string;      // finished banner image (title, gradient and laptop baked in)
  code?: string;
  steps: string[];
  terms: string[];
  faq: [string, string][];
  /** which laptops the offer applies to */
  pick?: { uses?: Product["uses"][number][]; min?: number; max?: number; onSale?: boolean; ids?: string[] };
  bundles?: boolean;  // show combo bundles instead of / besides laptops
};

export const toneClass: Record<Offer["tone"], { bg: string; text: string; chip: string }> = {
  signal: { bg: "bg-gradient-to-br from-[#ff6a3d] via-[#ef4a23] to-[#c93510]", text: "text-white", chip: "bg-white/20 text-white" },
  brand: { bg: "bg-gradient-to-br from-[#4a5fd6] via-[#3749bb] to-[#00237e]", text: "text-white", chip: "bg-white/20 text-white" },
  pine: { bg: "bg-gradient-to-br from-[#27a063] via-[#1b7f4b] to-[#0f5a33]", text: "text-white", chip: "bg-white/20 text-white" },
  ink: { bg: "bg-gradient-to-br from-[#17324a] via-[#0c2030] to-[#050f17]", text: "text-white", chip: "bg-white/15 text-white" },
  gold: { bg: "bg-gradient-to-br from-[#ffd36b] via-[#f5a623] to-[#d4860a]", text: "text-ink", chip: "bg-ink/10 text-ink" },
};

const D = (s: string) => `${s}+06:00`;

export const offers: Offer[] = [
  {
    slug: "year-end-gaming-sale", type: "Discount", title: "Year-end gaming sale", value: "Up to ৳12,000 off",
    summary: "Price cuts on RTX gaming laptops while stock lasts. The cut is already in the price you see on every laptop in this offer.",
    start: D("2026-12-01T00:00:00"), end: D("2026-12-31T23:59:59"), tone: "signal", image: "/offers/banners/year-end-gaming-sale.webp",
    steps: ["Pick a laptop from the list below. The sale price is already applied.", "Add it to the cart and choose delivery or showroom pickup.", "Pay online, by card EMI or cash on delivery."],
    terms: ["Valid on listed gaming laptops only, while stock lasts.", "Cannot be combined with other price-cut offers on the same laptop.", "Warranty is the official brand warranty shown on each product page.", "Northern IT may end the offer early if stock runs out."],
    faq: [["Is the discount already in the price?", "Yes. The crossed-out price is the old price and the price in bold is what you pay."], ["Can I use EMI?", "Yes. Card EMI works on every laptop in this offer."]],
    pick: { uses: ["gaming"], onSale: true },
  },
  {
    slug: "weekend-flash-ultrabooks", type: "Discount", title: "Weekend flash: ultrabooks", value: "Extra 3% off",
    summary: "A short weekend sale on thin and light laptops. Ends Saturday night.",
    start: D("2026-12-17T00:00:00"), end: D("2026-12-19T23:59:59"), tone: "ink", image: "/offers/banners/weekend-flash-ultrabooks.webp",
    code: "FLASH3",
    steps: ["Add a laptop from this offer to the cart.", "Enter the code FLASH3 at checkout.", "The 3% is taken off the laptop price before delivery."],
    terms: ["Valid for orders placed between 17 and 19 December 2026.", "One code use per order.", "Applies to laptops marked as ultrabooks only."],
    faq: [["Does it work with EMI?", "Yes, the discount is applied before the EMI is worked out."]],
    pick: { uses: ["ultrabook"] },
  },
  {
    slug: "emi-up-to-12-months", type: "EMI & Bank", title: "Bank card EMI, up to 12 months", value: "EMI up to 12 months",
    summary: "Spread the cost over 3, 6, 9 or 12 months on selected bank credit cards. See the exact monthly figure on every product page.",
    start: D("2026-10-01T00:00:00"), end: D("2027-03-31T23:59:59"), tone: "brand", image: "/offers/banners/emi-up-to-12-months.webp",
    steps: ["Choose a laptop priced ৳30,000 or above.", "Open the EMI calculator on the product page, or on the EMI page, to see your monthly figure.", "At checkout pick EMI and select your bank and months."],
    terms: ["Available on credit cards of the listed banks only.", "Minimum purchase value ৳30,000.", "Bank processing fee, if any, follows your bank's rules.", "Approval is by your bank."],
    faq: [["Which banks are supported?", "The list is on the EMI page and changes when a bank joins or leaves the programme."], ["Is there a down payment?", "Not from Northern IT. Your bank decides."]],
    pick: { min: 30000 },
  },
  {
    slug: "student-pack", type: "Student", title: "Student pack", value: "Free sleeve + mouse",
    summary: "Show your student ID and get a laptop sleeve and a wireless mouse free with any student laptop under ৳80,000.",
    start: D("2026-11-15T00:00:00"), end: D("2027-01-31T23:59:59"), tone: "pine", image: "/offers/banners/student-pack.webp",
    steps: ["Choose a laptop from the list below.", "Bring your valid student ID to the Tangail showroom, or send a photo of it on WhatsApp for online orders.", "The sleeve and mouse are packed with the laptop."],
    terms: ["Valid student ID (school, college, university or coaching) is required.", "Applies to laptops priced ৳80,000 or less.", "One pack per student.", "Gift models may change with stock."],
    faq: [["Can I claim it online?", "Yes. Send the ID photo on WhatsApp after you order and we will confirm before dispatch."]],
    pick: { uses: ["student"], max: 80000 },
  },
  {
    slug: "combo-bundles", type: "Bundle", title: "Combo bundles", value: "Save up to 8%",
    summary: "A laptop plus the accessories people actually buy with it, at a better total price. Or build your own bundle.",
    start: D("2026-10-01T00:00:00"), end: D("2027-06-30T23:59:59"), tone: "gold", image: "/offers/banners/combo-bundles.webp",
    steps: ["Open a ready-made bundle, or start with Build your own.", "Swap items or choose your free gifts.", "Add the bundle to the cart. The bundle price is applied automatically."],
    terms: ["Bundle discount depends on the number of items: 2 items 3%, 3 items 5%, 4 items 8%.", "Free gifts depend on the bundle size and stock.", "A bundle is sold as one order line."],
    faq: [["Can I change what is in a bundle?", "Yes. Use Build your own to pick any in-stock laptop and accessories."]],
    bundles: true,
  },
  {
    slug: "free-gift-premium-laptops", type: "Gift", title: "Free gift on premium laptops", value: "Free backpack + mouse",
    summary: "Buy a laptop priced ৳1,00,000 or above and take home a branded backpack and a wireless mouse.",
    start: D("2026-12-05T00:00:00"), end: D("2027-01-15T23:59:59"), tone: "brand", image: "/offers/banners/free-gift-premium-laptops.webp",
    steps: ["Pick a laptop priced ৳1,00,000 or above.", "Order online or visit the showroom.", "The gift is delivered in the same box."],
    terms: ["Applies to laptops priced ৳1,00,000 and above.", "Gifts cannot be exchanged for cash.", "Gift models may change with stock."],
    faq: [["Is the gift available with EMI orders?", "Yes."]],
    pick: { min: 100000 },
  },
  {
    slug: "old-laptop-exchange", type: "Exchange", title: "Old laptop exchange", value: "Up to ৳15,000 value",
    summary: "Bring your old laptop to the showroom. We check it on the spot and take the value off your new laptop.",
    start: D("2026-11-01T00:00:00"), end: D("2027-02-28T23:59:59"), tone: "pine", image: "/offers/banners/old-laptop-exchange.webp",
    steps: ["Bring the old laptop and its charger to the Tangail showroom.", "Our team checks it and gives you a value in writing.", "That value is taken off the new laptop price."],
    terms: ["Exchange value depends on model, age and condition.", "Showroom only, not available for online orders.", "The old laptop must be in working condition and unlocked."],
    faq: [["How much will I get?", "It depends on the laptop. Up to ৳15,000 for recent models in good condition."]],
    pick: {},
  },
  {
    slug: "online-order-coupon", type: "Coupon", title: "Online order coupon", value: "3% off with NORTH10",
    summary: "Order on the website, use the code NORTH10 at checkout and get 3% off the laptop price.",
    start: D("2026-10-01T00:00:00"), end: D("2027-03-31T23:59:59"), tone: "ink", image: "/offers/banners/online-order-coupon.webp",
    code: "NORTH10",
    steps: ["Add a laptop to the cart.", "Enter NORTH10 in the coupon box at checkout.", "The discount shows in your order total."],
    terms: ["Valid on website orders only.", "One use per order.", "Cannot be combined with the flash-sale code."],
    faq: [["Does it stack with the sale price?", "Yes, it is taken off the price you see on the product."]],
    pick: {},
  },
  {
    slug: "new-year-sale", type: "Discount", title: "New Year sale", value: "Up to ৳10,000 off",
    summary: "Our first sale of the year. Watch this page: the full list goes live on 28 December.",
    start: D("2026-12-28T00:00:00"), end: D("2027-01-05T23:59:59"), tone: "signal", image: "/offers/banners/new-year-sale.webp",
    steps: ["Come back on 28 December.", "Pick a laptop from the list.", "The sale price is already applied."],
    terms: ["Details will be confirmed when the sale starts."],
    faq: [],
    pick: { onSale: true },
  },
  {
    slug: "winter-laptop-fair", type: "Discount", title: "Winter laptop fair", value: "Up to ৳8,000 off",
    summary: "This fair has ended. Look at the live offers for what is running now.",
    start: D("2026-11-20T00:00:00"), end: D("2026-12-10T23:59:59"), tone: "ink", image: "/offers/banners/winter-laptop-fair.webp",
    steps: [], terms: ["This offer has ended."], faq: [],
    pick: { onSale: true },
  },
];

export type Status = "live" | "soon" | "ended";
export const statusOf = (o: Offer, now: number): Status => (now < Date.parse(o.start) ? "soon" : now > Date.parse(o.end) ? "ended" : "live");
export const findOffer = (slug: string) => offers.find((o) => o.slug === slug);

export function offerProducts(o: Offer): Product[] {
  const f = o.pick;
  if (!f) return [];
  return products.filter((p) =>
    (!f.ids || f.ids.includes(p.id)) &&
    (!f.uses || f.uses.some((u) => p.uses.includes(u))) &&
    (f.min === undefined || p.price >= f.min) &&
    (f.max === undefined || p.price <= f.max) &&
    (!f.onSale || !!p.oldPrice),
  );
}

export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Dhaka" });
export const fmtRange = (o: Offer) => `${fmtDate(o.start)} – ${fmtDate(o.end)}`;
export function leftLabel(o: Offer, now: number) {
  const s = statusOf(o, now);
  if (s === "ended") return "Ended";
  if (s === "soon") { const d = Math.ceil((Date.parse(o.start) - now) / 864e5); return `Starts in ${d} day${d === 1 ? "" : "s"}`; }
  const d = Math.ceil((Date.parse(o.end) - now) / 864e5);
  return d <= 1 ? "Ends today" : d <= 30 ? `${d} days left` : "Running";
}
