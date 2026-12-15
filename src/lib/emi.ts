// Source: fairemart database (ac_emiparent / ac_emichild / ac_product_image_emi), exported 2026-12-14.
// rate = TOTAL interest % for that tenure (fairemart simple interest): monthly = price * (1 + rate/100) / months.
// Banks with active:false are switched off in fairemart and are not shown.
// Logos: drop /public/banks/<slug>.png (or .webp/.svg); a monogram is shown until a file exists.
export type EmiPlan = { months: number; rate: number };
export type EmiBank = { id: number; slug: string; name: string; active: boolean; plans: EmiPlan[] };

export const emiBanks: EmiBank[] = [
  {"id":1,"slug":"bank-asia","name":"Bank Asia","active":true,"plans":[{"months":3,"rate":5},{"months":6,"rate":7},{"months":9,"rate":9},{"months":12,"rate":11}]},
  {"id":2,"slug":"brac-bank","name":"BRAC Bank","active":true,"plans":[{"months":3,"rate":5},{"months":6,"rate":7},{"months":9,"rate":9},{"months":12,"rate":12},{"months":18,"rate":15},{"months":24,"rate":20}]},
  {"id":3,"slug":"city-bank","name":"City Bank","active":false,"plans":[{"months":3,"rate":6},{"months":6,"rate":8},{"months":9,"rate":9},{"months":12,"rate":10},{"months":18,"rate":13},{"months":24,"rate":16},{"months":36,"rate":18}]},
  {"id":4,"slug":"dhaka-bank","name":"Dhaka Bank","active":true,"plans":[{"months":3,"rate":5},{"months":6,"rate":7},{"months":9,"rate":8},{"months":12,"rate":9},{"months":24,"rate":11}]},
  {"id":5,"slug":"dutch-bangla-bank","name":"Dutch Bangla Bank","active":true,"plans":[{"months":3,"rate":5},{"months":6,"rate":7},{"months":9,"rate":9},{"months":12,"rate":12},{"months":18,"rate":14},{"months":24,"rate":15},{"months":36,"rate":18}]},
  {"id":6,"slug":"eastern-bank","name":"Eastern Bank","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":8},{"months":9,"rate":9},{"months":12,"rate":12},{"months":18,"rate":15},{"months":24,"rate":20},{"months":36,"rate":22}]},
  {"id":7,"slug":"southeast-bank","name":"Southeast Bank","active":true,"plans":[{"months":3,"rate":5},{"months":6,"rate":6},{"months":9,"rate":8},{"months":12,"rate":10},{"months":18,"rate":13},{"months":24,"rate":17},{"months":30,"rate":19},{"months":36,"rate":21}]},
  {"id":8,"slug":"lankabangla-finance","name":"Lankabangla Finance","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":8},{"months":9,"rate":9},{"months":12,"rate":12}]},
  {"id":9,"slug":"mutual-trust-bank","name":"Mutual Trust Bank","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":8},{"months":9,"rate":9},{"months":12,"rate":12},{"months":18,"rate":16},{"months":24,"rate":18},{"months":30,"rate":21},{"months":36,"rate":25}]},
  {"id":10,"slug":"ncc-bank","name":"NCC Bank","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":8},{"months":9,"rate":9},{"months":12,"rate":12},{"months":18,"rate":15},{"months":24,"rate":18},{"months":36,"rate":23}]},
  {"id":11,"slug":"shahjalal-islami-bank","name":"Shahjalal Islami Bank","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":8},{"months":9,"rate":9},{"months":12,"rate":12}]},
  {"id":12,"slug":"standard-bank","name":"Standard Bank","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":7},{"months":9,"rate":9},{"months":12,"rate":11},{"months":18,"rate":15},{"months":24,"rate":18}]},
  {"id":13,"slug":"standard-chartered-bank","name":"Standard Chartered Bank","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":8},{"months":9,"rate":11},{"months":12,"rate":13},{"months":18,"rate":16},{"months":24,"rate":20},{"months":36,"rate":25}]},
  {"id":14,"slug":"nrb-commercial-bank","name":"NRB Commercial Bank","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":8},{"months":9,"rate":9},{"months":12,"rate":12},{"months":18,"rate":15},{"months":24,"rate":18}]},
  {"id":15,"slug":"nrb-bank","name":"NRB Bank","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":8},{"months":9,"rate":9},{"months":12,"rate":12},{"months":18,"rate":15},{"months":24,"rate":18},{"months":36,"rate":23}]},
  {"id":16,"slug":"meghna-bank","name":"Meghna Bank","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":8},{"months":9,"rate":9},{"months":12,"rate":12},{"months":18,"rate":15},{"months":24,"rate":18}]},
  {"id":17,"slug":"sbac-bank","name":"SBAC Bank","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":8},{"months":9,"rate":9},{"months":12,"rate":12},{"months":18,"rate":15},{"months":24,"rate":18}]},
  {"id":18,"slug":"midland-bank","name":"Midland Bank","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":8},{"months":9,"rate":9},{"months":12,"rate":12},{"months":18,"rate":15},{"months":24,"rate":18}]},
  {"id":19,"slug":"exim-bank","name":"EXIM Bank","active":true,"plans":[{"months":3,"rate":5},{"months":6,"rate":7},{"months":9,"rate":9},{"months":12,"rate":11},{"months":18,"rate":15},{"months":24,"rate":19},{"months":30,"rate":21},{"months":36,"rate":23}]},
  {"id":20,"slug":"prime-bank","name":"Prime Bank","active":true,"plans":[{"months":3,"rate":5},{"months":6,"rate":6},{"months":9,"rate":8},{"months":12,"rate":9}]},
  {"id":21,"slug":"united-commercial-bank","name":"United Commercial Bank","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":8},{"months":9,"rate":9},{"months":12,"rate":12},{"months":24,"rate":20}]},
  {"id":22,"slug":"al-arafah-islami-bank","name":"Al-Arafah Islami Bank","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":8},{"months":9,"rate":9},{"months":12,"rate":12}]},
  {"id":23,"slug":"community-bank-bangladesh","name":"Community Bank Bangladesh","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":6},{"months":9,"rate":7},{"months":12,"rate":10},{"months":18,"rate":12},{"months":24,"rate":15},{"months":36,"rate":18}]},
  {"id":24,"slug":"one-bank","name":"One Bank","active":true,"plans":[{"months":3,"rate":5},{"months":6,"rate":7},{"months":9,"rate":9},{"months":12,"rate":12}]},
  {"id":25,"slug":"trust-bank","name":"Trust Bank","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":8},{"months":9,"rate":9},{"months":12,"rate":12},{"months":18,"rate":15},{"months":24,"rate":19},{"months":30,"rate":21},{"months":36,"rate":23}]},
  {"id":26,"slug":"mercantile-bank","name":"Mercantile Bank","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":8},{"months":9,"rate":9},{"months":12,"rate":12},{"months":18,"rate":15},{"months":24,"rate":19},{"months":30,"rate":21},{"months":36,"rate":23}]},
  {"id":27,"slug":"jamuna-bank","name":"Jamuna Bank","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":8},{"months":9,"rate":9},{"months":12,"rate":12},{"months":18,"rate":15},{"months":24,"rate":18},{"months":36,"rate":23}]},
  {"id":28,"slug":"premier-bank","name":"Premier Bank","active":true,"plans":[{"months":3,"rate":6},{"months":8,"rate":8},{"months":9,"rate":9},{"months":12,"rate":12}]},
  {"id":29,"slug":"ab-bank","name":"AB Bank","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":8},{"months":9,"rate":9},{"months":12,"rate":12}]},
  {"id":30,"slug":"south-bangla-agriculture-bank","name":"South Bangla Agriculture Bank","active":true,"plans":[{"months":3,"rate":6},{"months":6,"rate":8},{"months":9,"rate":9},{"months":12,"rate":12},{"months":18,"rate":15},{"months":24,"rate":18}]}];

export const activeEmiBanks = emiBanks.filter((b) => b.active);
export const emiTenures = [...new Set(activeEmiBanks.flatMap((b) => b.plans.map((p) => p.months)))].sort((a, b) => a - b);

/** Monthly instalment, rounded up. */
export const emiInstalment = (price: number, plan: EmiPlan) => Math.ceil((price * (1 + plan.rate / 100)) / plan.months);
export const emiTotal = (price: number, plan: EmiPlan) => Math.ceil(price * (1 + plan.rate / 100));

/** Lowest instalment any active bank offers for a tenure (used for "EMI from" teasers). */
export const bestEmi = (price: number, months: number) => {
  const rates = activeEmiBanks.flatMap((b) => b.plans.filter((p) => p.months === months).map((p) => p.rate));
  return Math.ceil((price * (1 + Math.min(...rates) / 100)) / months);
};

/* ---- one card swipe = one bank + one tenure, so several cart lines can share one EMI plan ---- */
export const EMI_MIN = 5000; // a cart line smaller than this is not offered EMI
export type EmiGroup = { bankId: number; months: number; lines: string[] };
export const EMI_KEY = "nit.emi";
export const lineKey = (l: { id: string; ram?: number; storage?: number }) => `${l.id}|${l.ram ?? ""}|${l.storage ?? ""}`;
export const readEmiGroup = (): EmiGroup | null => {
  try {
    const e = JSON.parse(sessionStorage.getItem(EMI_KEY) || "null");
    return e && Array.isArray(e.lines) && activeEmiBanks.some((b) => b.id === e.bankId) ? e : null;
  } catch { return null; }
};
