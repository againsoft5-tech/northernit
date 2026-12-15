import type { Accessory, Product } from "./data";

/** What a buyer wants to know, by kind of accessory (general guidance, not model specs). */
export const ACC_GUIDE: Record<string, string[]> = {
  Cooler: ["Clips onto the back of a phone", "Helps keep the phone steady during long gaming sessions", "Powered from the phone or a cable, check the pack"],
  Mouse: ["Fits laptops, desktops and most tablets", "Wireless models connect by USB receiver or Bluetooth", "Easy to carry in a laptop bag"],
  Keyboard: ["Plug it in, or pair it wirelessly where supported", "Mechanical switches for a firm, clear key press", "Works with Windows laptops and desktops"],
  Headphone: ["Made for calls, games and video", "Use it with a laptop, phone or console where the plug or dongle fits", "Check the connector type before you buy"],
  Gamepad: ["Works with a PC, and with consoles where supported", "Comfortable grip for long sessions", "Wireless, with a USB receiver in the box"],
  Charger: ["Charges a laptop and a phone from one plug", "Small enough to travel with", "Check your laptop accepts USB-C charging"],
  Storage: ["Plug-in storage for backups and big files", "Pocket-size and easy to carry", "Works with laptops, phones and tablets that have USB-C or USB-A"],
};

/** An accessory in the shape of a product, so it opens in the very same product page as a laptop
    (in the admin both are uploaded as products). Laptop-only fields are left empty. */
export function accessoryProduct(a: Accessory): Product {
  return {
    id: a.id, slug: a.slug, name: a.name, brand: a.brand, series: a.type, kind: "accessory", accessoryType: a.type,
    price: a.price, oldPrice: a.oldPrice, cpu: "", gpu: "", ram: 0, storage: 0, display: "", panel: "", refresh: 0, battery: "", weight: 0, os: "",
    uses: [], rating: a.rating, reviews: a.reviews, stock: 20, warranty: "Brand warranty", hue: a.hue, year: 0,
    blurb: a.blurb, images: a.image ? [a.image] : undefined,
  };
}
