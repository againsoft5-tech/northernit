"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Opens every new page at the top. Next keeps the old scroll position when the first element of the new page is
 * already on screen, and `scroll-behavior: smooth` on <html> turns the reset into a long visible scroll.
 * Back/forward keep the browser's own restored position, and #anchor links are left alone.
 */
export function ScrollToTop() {
  const path = usePathname();
  const popped = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    const onPop = () => { popped.current = true; };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (popped.current) { popped.current = false; return; }
    if (window.location.hash) return;
    const html = document.documentElement;
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto"; // jump, do not glide
    window.scrollTo(0, 0);
    html.style.scrollBehavior = prev;
  }, [path]);

  return null;
}
