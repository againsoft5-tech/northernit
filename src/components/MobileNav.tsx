"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, WaBadge } from "./Icon";
import { useStore } from "@/lib/store";

const SIDE = "!w-[22px] !h-[22px]";

/** Bottom tab bar, phones and small tablets only. Laptop Finder is the raised centre action. */
export function MobileNav() {
  const path = usePathname();
  const { compare } = useStore();
  const tab = "flex-1 flex flex-col items-center justify-center gap-1 text-[12px] font-semibold relative transition-colors";
  const color = (href: string) => (path === href ? "text-signal" : "text-[#4d4d4d]");
  const dot = (href: string) => path === href && <span className="absolute bottom-1 h-1 w-1 rounded-full bg-signal" />;
  const finderActive = path === "/laptop-finder";
  return (
    <nav aria-label="Quick links" className="mobile-nav lg:hidden fixed bottom-0 inset-x-0 z-[50] pb-[env(safe-area-inset-bottom)] pointer-events-none">
      <div className="relative mx-2 mb-2 h-[62px] pointer-events-auto">
        {/* bar body with a round notch cut out of the top centre; the shadow lives on the wrapper so the mask does not clip it */}
        <div aria-hidden className="absolute inset-0 [filter:drop-shadow(0_4px_14px_rgba(8,22,33,.16))]">
          <div
            className="h-full bg-white rounded-[20px]"
            style={{ WebkitMaskImage: "radial-gradient(circle 37px at 50% 0, transparent 36px, #000 37px)", maskImage: "radial-gradient(circle 37px at 50% 0, transparent 36px, #000 37px)" }}
          />
        </div>
        <div className="relative h-full flex items-stretch">
        <Link href="/offers" aria-current={path === "/offers" ? "page" : undefined} className={`${tab} text-ink`}>
          <span className={path === "/offers" ? "flex" : "flex offer-blink offer-blink-dark"}><Icon name="fire" className={SIDE} /></span>Offers{dot("/offers")}
        </Link>
        <Link href="/emi" aria-current={path === "/emi" ? "page" : undefined} className={`${tab} ${color("/emi")}`}>
          <Icon name="emi" className="!w-[24px] !h-[24px]" />EMI{dot("/emi")}
        </Link>

        <Link href="/laptop-finder" aria-label="Laptop Finder" aria-current={finderActive ? "page" : undefined} className="flex-1 relative flex flex-col items-center justify-end pb-[9px] text-[12px] font-semibold">
          <span className={`absolute -top-[27px] h-[58px] w-[58px] rounded-full grid place-items-center text-white shadow-[0_6px_14px_rgba(239,74,35,.4)] bg-signal`}>
            <Icon name="laptop-search" className="!w-[30px] !h-[22px]" />
          </span>
          <span className="text-signal">Finder</span>
        </Link>

        <Link href="/compare" aria-current={path === "/compare" ? "page" : undefined} className={`${tab} ${color("/compare")}`}>
          <span className="relative flex">
            <Icon name="compare" className={SIDE} />
            {compare.length > 0 && <span className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 grid place-items-center rounded-full bg-signal text-white text-[11px] font-bold font-mono">{compare.length}</span>}
          </span>
          Compare{dot("/compare")}
        </Link>
        <a href="https://wa.me/8801716680433" className={`${tab} text-[#4d4d4d]`}><WaBadge size={22} />Chat</a>
        </div>
      </div>
    </nav>
  );
}
