"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Logo({ light = false, className = "h-12" }: { light?: boolean; className?: string }) {
  const path = usePathname();
  return (
    <Link
      href="/"
      className="flex items-center shrink-0"
      aria-label="Northern IT home"
      // already on the home page: a normal link does nothing, so glide back to the top instead
      onClick={(e) => { if (path === "/") { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); } }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={light ? "/logo-light.png" : "/logo.png"} alt="Northern IT — Laptop Store, Tangail" className={`${className} w-auto`} />
    </Link>
  );
}
