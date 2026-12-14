import { LaptopArt } from "./LaptopArt";

export function AccessoryArt({ a, className = "" }: { a: { name: string; hue: number; image?: string }; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  if (a.image) return <img src={a.image} alt={a.name} loading="lazy" className={`${className} object-contain`} />;
  return <LaptopArt hue={a.hue} accessory className={className} />;
}
