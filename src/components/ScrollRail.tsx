"use client";
import { useRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Horizontal snap-scroll row with prev/next buttons. */
export function ScrollRail({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) => ref.current?.scrollBy({ left: d * (ref.current.clientWidth * 0.8), behavior: "smooth" });
  const btn = "w-10 h-10 grid place-items-center border-[1.5px] border-line bg-white hover:border-ink rounded-full transition-colors";
  const arrows = (
    <div className="flex gap-2">
      <button className={btn} onClick={() => go(-1)} aria-label="Previous"><ChevronLeft size={18} /></button>
      <button className={btn} onClick={() => go(1)} aria-label="Next"><ChevronRight size={18} /></button>
    </div>
  );
  return (
    <>
      <div className="hidden md:flex justify-end -mt-1 mb-3">{arrows}</div>
      <div ref={ref} className="no-scrollbar flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 -mx-1 px-1">{children}</div>
    </>
  );
}
