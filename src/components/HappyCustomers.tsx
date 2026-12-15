import Link from "next/link";
import { BadgeCheck, Camera } from "lucide-react";
import { ProductArt } from "./ProductArt";
import { Stars } from "./ProductCard";
import { ScrollRail } from "./ScrollRail";
import { byId } from "@/lib/data";
import { ShareStoryButton } from "./ShareStoryForm";

/* DEMO DATA. Names are placeholders and the avatars are Againsoft team members, used only so the client can see the layout.
   Replace every entry with real customers (and their permission) before launch. `photo` replaces the product picture. */
const customers: { name: string; place: string; pid: string; date: string; stars: number; photo?: string; avatar?: string }[] = [
  { name: "Al Amin", place: "Tangail Sadar", pid: "p06", date: "Dec 2026", stars: 5, photo: "/customers/al-amin-photo.jpg", avatar: "/customers/al-amin-face.jpg" },
  { name: "Maruf Hossain", place: "Mirzapur", pid: "p03", date: "Dec 2026", stars: 5, photo: "/customers/maruf-photo.jpg", avatar: "/customers/maruf-face.jpg" },
  { name: "Uzzwal Biswas", place: "Gopalpur", pid: "p04", date: "Nov 2026", stars: 5, photo: "/customers/uzzwal-photo.jpg", avatar: "/customers/uzzwal-face.jpg" },
  { name: "Full Kumar Roy", place: "Bhuapur", pid: "p13", date: "Nov 2026", stars: 5, photo: "/customers/full-kumar-roy-photo.jpg", avatar: "/customers/full-kumar-roy-face.jpg" },
  { name: "Rayhan", place: "Kalihati", pid: "p26", date: "Oct 2026", stars: 4, photo: "/customers/rayhan-photo.jpg", avatar: "/customers/rayhan-face.jpg" },
];
const tint = [212, 28, 160, 280, 350];

export function HappyCustomers() {
  return (
    <section className="wrap mt-20">
      <div className="flex items-end justify-between gap-6 flex-wrap mb-7">
        <div>
          <div className="eyebrow">Happy customers</div>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-1">Tested at the counter, handed over with a smile.</h2>
        </div>
        <ul className="flex gap-7 text-sm">
          {[["4.8", "average rating"], ["335", "verified reviews"], ["64", "districts we deliver to"]].map(([n, l]) => (
            <li key={l}><b className="block font-display text-3xl leading-none">{n}</b><span className="text-mute">{l}</span></li>
          ))}
        </ul>
      </div>

      <ScrollRail auto>
        {customers.map((c, i) => {
          const p = byId(c.pid)!;
          return (
            <figure key={c.name} className="snap-start shrink-0 w-[76%] sm:w-[calc((100%-16px)/2)] md:w-[calc((100%-32px)/3)] xl:w-[calc((100%-48px)/4)] bg-white border border-line rounded-[8px] overflow-hidden group hover:shadow-[0_10px_28px_rgba(8,22,33,.12)] transition-shadow">
              <Link href={`/product/${p.slug}`} aria-label={`View ${p.name}`} className="relative block aspect-[4/5] overflow-hidden" style={{ background: `linear-gradient(160deg, hsl(${tint[i]} 55% 96%), hsl(${tint[i]} 45% 86%))` }}>
                {c.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.photo} alt={`${c.name} with a new laptop`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                ) : (
                  <>
                    <span aria-hidden className="absolute -right-10 -bottom-12 w-56 h-56 rounded-full" style={{ background: `hsl(${tint[i]} 60% 80% / .55)` }} />
                    <div className="absolute inset-x-5 top-[24%]"><ProductArt p={p} className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.06]" /></div>
                  </>
                )}
                {c.photo && <span aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/70 to-transparent" />}
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 bg-white text-pine text-[12.5px] font-bold px-2.5 py-1 rounded-full shadow-sm"><BadgeCheck size={14} /> Delivered</span>
                <span className={`absolute left-3 bottom-3 text-[13px] font-mono ${c.photo ? "text-white" : "text-ink-2"}`}>{c.date}</span>
                <span className="absolute right-3 bottom-3 text-[12.5px] font-bold bg-white text-ink px-2.5 py-1 rounded-full opacity-0 translate-y-1 transition group-hover:opacity-100 group-hover:translate-y-0">View laptop</span>
              </Link>
              <figcaption className="p-4">
                <div className="flex items-center gap-3">
                  {c.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.avatar} alt="" className="w-12 h-12 rounded-full object-cover border-2 border-white shadow shrink-0" />
                  ) : (
                    <span className="w-12 h-12 rounded-full bg-ink text-white grid place-items-center font-display font-bold shrink-0">{c.name[0]}</span>
                  )}
                  <span className="min-w-0"><b className="block text-[16px] leading-tight truncate">{c.name}</b><span className="text-[13px] text-mute">{c.place}</span></span>
                  <span className="ml-auto self-start"><Stars value={c.stars} size={13} /></span>
                </div>
                <Link href={`/product/${p.slug}`} className="mt-3 pt-3 border-t border-line-2 block text-[14px] font-semibold text-brand leading-snug line-clamp-1 hover:underline">{p.name}</Link>
              </figcaption>
            </figure>
          );
        })}
      </ScrollRail>

      <div className="mt-5 flex items-center justify-between gap-4 flex-wrap bg-white border border-dashed border-signal rounded-[6px] p-4">
        <span className="flex items-center gap-3"><span className="w-10 h-10 rounded-full bg-[#fff1ec] text-signal grid place-items-center"><Camera size={20} /></span><span><b>Bought from us? Send your photo.</b><span className="block text-sm text-mute">Share a picture with your new laptop and we will feature it here.</span></span></span>
        <ShareStoryButton />
      </div>
    </section>
  );
}
