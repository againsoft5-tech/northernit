import { LaptopArt } from "./LaptopArt";
import type { Product } from "@/lib/data";

/** Real photo when the product has one, otherwise the placeholder artwork. */
export function ProductArt({ p, idx = 0, className = "" }: { p: Pick<Product, "hue" | "uses" | "images" | "name"> & { kind?: Product["kind"] }; idx?: number; className?: string }) {
  const src = p.images?.[idx] ?? p.images?.[0];
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={p.name} loading="lazy" style={{ transform: "scale(1.22)" }} className={`${className} aspect-[400/280] object-contain mix-blend-multiply`} />;
  }
  return <LaptopArt hue={p.hue + idx * 24} gaming={p.uses.includes("gaming")} accessory={p.kind === "accessory"} className={className} />;
}
