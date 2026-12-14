"use client";
import { Backpack, Gamepad2, Headphones, Keyboard, Mouse, RectangleHorizontal, Shirt, Usb } from "lucide-react";
import { ProductArt } from "../ProductArt";
import { AccessoryArt } from "../Bundle";
import type { CItem, Gift } from "@/lib/bundles";

export function ItemArt({ i, className = "" }: { i: Pick<CItem, "p" | "a" | "name">; className?: string }) {
  if (i.p) return <ProductArt p={i.p} className={`${className} w-full h-auto`} />;
  return <AccessoryArt a={i.a ?? { name: i.name, hue: 0 }} className={`${className} w-full h-full`} />;
}

const icons = { shirt: Shirt, pad: RectangleHorizontal, hub: Usb, bag: Backpack, head: Headphones, mouse: Mouse, pad2: Gamepad2, kb: Keyboard };
export function GiftIcon({ g, size = 22 }: { g: Gift; size?: number }) {
  const I = icons[g.icon];
  return <I size={size} strokeWidth={1.7} />;
}

export const Plus = ({ className = "" }: { className?: string }) => (
  <span aria-hidden className={`shrink-0 w-6 h-6 rounded-full bg-signal text-white grid place-items-center text-base font-bold leading-none ${className}`}>+</span>
);
