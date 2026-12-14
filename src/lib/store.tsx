"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CartLine = { id: string; qty: number; ram?: number; storage?: number; unit: number };

type Ctx = {
  ready: boolean;
  cart: CartLine[];
  wishlist: string[];
  compare: string[];
  addToCart: (l: Omit<CartLine, "qty"> & { qty?: number }) => void;
  setQty: (id: string, qty: number, ram?: number, storage?: number) => void;
  removeLine: (id: string, ram?: number, storage?: number) => void;
  clearCart: () => void;
  toggleWish: (id: string) => void;
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  toast: string | null;
  say: (m: string) => void;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
};

const C = createContext<Ctx | null>(null);
export const useStore = () => {
  const v = useContext(C);
  if (!v) throw new Error("StoreProvider missing");
  return v;
};

const same = (a: CartLine, id: string, ram?: number, storage?: number) => a.id === id && a.ram === ram && a.storage === storage;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem("nit.cart") || "[]"));
      setWishlist(JSON.parse(localStorage.getItem("nit.wish") || "[]"));
      setCompare(JSON.parse(localStorage.getItem("nit.cmp") || "[]"));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("nit.cart", JSON.stringify(cart)); }, [cart, ready]);
  useEffect(() => { if (ready) localStorage.setItem("nit.wish", JSON.stringify(wishlist)); }, [wishlist, ready]);
  useEffect(() => { if (ready) localStorage.setItem("nit.cmp", JSON.stringify(compare)); }, [compare, ready]);

  const say = useCallback((m: string) => {
    setToast(m);
    window.clearTimeout((say as unknown as { t?: number }).t);
    (say as unknown as { t?: number }).t = window.setTimeout(() => setToast(null), 2400);
  }, []);

  const value = useMemo<Ctx>(() => ({
    ready, cart, wishlist, compare, toast, say, cartOpen, setCartOpen,
    addToCart: (l) => {
      setCart((c) => {
        const i = c.findIndex((x) => same(x, l.id, l.ram, l.storage));
        if (i >= 0) return c.map((x, k) => (k === i ? { ...x, qty: x.qty + (l.qty ?? 1) } : x));
        return [...c, { ...l, qty: l.qty ?? 1 }];
      });
    },
    setQty: (id, qty, ram, storage) => setCart((c) => c.map((x) => (same(x, id, ram, storage) ? { ...x, qty: Math.max(1, qty) } : x))),
    removeLine: (id, ram, storage) => setCart((c) => c.filter((x) => !same(x, id, ram, storage))),
    clearCart: () => setCart([]),
    toggleWish: (id) => setWishlist((w) => {
      if (w.includes(id)) { say("Removed from wishlist"); return w.filter((x) => x !== id); }
      say("Saved to wishlist"); return [...w, id];
    }),
    toggleCompare: (id) => setCompare((c) => {
      if (c.includes(id)) { say("Removed from compare"); return c.filter((x) => x !== id); }
      if (c.length >= 4) { say("You can compare up to 4 laptops"); return c; }
      say("Added to compare"); return [...c, id];
    }),
    clearCompare: () => setCompare([]),
  }), [ready, cart, wishlist, compare, toast, say, cartOpen]);

  return <C.Provider value={value}>{children}</C.Provider>;
}
