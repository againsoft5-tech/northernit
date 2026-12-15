"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Horizontal row with prev/next buttons.
 * `auto` makes it drift slowly and loop seamlessly (items are rendered twice). It pauses while the
 * pointer is over it or a finger is on it, and does nothing for people who prefer reduced motion.
 */
export function ScrollRail({ children, auto = false, speed = 38 }: { children: ReactNode; auto?: boolean; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const holdUntil = useRef(0);
  const hovering = useRef(false);

  const hold = (ms = 2500) => { holdUntil.current = performance.now() + ms; };
  const go = (d: number) => {
    hold(3500);
    ref.current?.scrollBy({ left: d * (ref.current.clientWidth * 0.8), behavior: "smooth" });
  };

  useEffect(() => {
    const el = ref.current;
    if (!auto || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, last = performance.now(), pos = el.scrollLeft, visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.05 });
    io.observe(el);
    const loop = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      // length of one full set of items, including its trailing gap
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
      const set = (el.scrollWidth + gap) / 2;
      if (hovering.current || now < holdUntil.current || !visible) {
        pos = el.scrollLeft; // follow manual scrolling
      } else {
        pos += (speed * dt) / 1000;
        if (pos >= set) pos -= set;
        el.scrollLeft = pos;
      }
      if (el.scrollLeft >= set) { el.scrollLeft -= set; pos = el.scrollLeft; }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [auto, speed]);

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
      <div
        ref={ref}
        onMouseEnter={() => { hovering.current = true; }}
        onMouseLeave={() => { hovering.current = false; }}
        onTouchStart={() => hold(4000)}
        onTouchEnd={() => hold(2500)}
        onWheel={() => hold(2500)}
        onFocusCapture={() => hold(6000)}
        className={`no-scrollbar flex gap-4 overflow-x-auto pb-1 -mx-1 px-1 ${auto ? "" : "snap-x snap-mandatory scroll-smooth"}`}
      >
        {children}
        {auto && <div className="contents" aria-hidden="true">{children}</div>}
      </div>
    </>
  );
}
