"use client";
import { useState } from "react";
import { Clock, MapPin, Phone, Navigation, Send } from "lucide-react";
import { Icon } from "@/components/Icon";

// Update these two when the exact shop address / Google Maps place is known.
const MAP_QUERY = "Northern IT, Tangail, Bangladesh";
const MAP_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=15&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;

const phones = [
  { name: "Mr. Islam", role: "Sales & orders", num: "+880 1718-521216", tel: "+8801718521216" },
  { name: "Mr. Tapos", role: "Support & service", num: "+880 1716-680433", tel: "+8801716680433" },
];

export default function Page() {
  const [sent, setSent] = useState(false);
  return (
    <div className="wrap py-10">
      <div className="max-w-[640px]">
        <div className="eyebrow">Contact</div>
        <h1 className="font-display text-5xl md:text-6xl font-bold leading-none mt-2">Talk to a person.</h1>
        <p className="mt-4 text-mute leading-relaxed">Call, chat on WhatsApp or drop by the Tangail showroom. We answer the phone even after you’ve paid.</p>
      </div>

      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-line p-5">
          <span className="grid place-items-center w-10 h-10 bg-ink text-white"><MapPin size={20} /></span>
          <div className="eyebrow mt-4">Showroom</div>
          <div className="mt-1 font-semibold">Northern IT, Tangail</div>
          <div className="text-sm text-mute">Bangladesh</div>
        </div>
        <div className="bg-white border border-line p-5">
          <span className="grid place-items-center w-10 h-10 bg-ink text-white"><Clock size={20} /></span>
          <div className="eyebrow mt-4">Opening hours</div>
          <div className="mt-1 font-semibold">Every day</div>
          <div className="text-sm text-mute">10 am to 9 pm</div>
        </div>
        {phones.map((p) => (
          <a key={p.tel} href={`tel:${p.tel}`} className="bg-white border border-line p-5 hover:border-ink transition-colors group">
            <span className="grid place-items-center w-10 h-10 bg-signal text-white"><Phone size={20} /></span>
            <div className="eyebrow mt-4">{p.role}</div>
            <div className="mt-1 font-semibold font-mono group-hover:text-signal">{p.num}</div>
            <div className="text-sm text-mute">{p.name}</div>
          </a>
        ))}
      </div>

      <div className="mt-6 grid lg:grid-cols-[1.35fr_1fr] gap-6 items-start">
        <div className="min-w-0 overflow-hidden bg-white border-[1.5px] border-ink">
          <div className="aspect-[16/11] sm:aspect-[16/9] lg:aspect-auto lg:h-[460px]">
            <iframe title="Northern IT location on Google Maps" src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="block w-full h-full border-0" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 border-t-[1.5px] border-ink">
            <div className="text-sm"><b>Northern IT</b> · Tangail, Bangladesh</div>
            <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-sm"><Navigation size={16} /> Get directions</a>
          </div>
        </div>

        <div className="min-w-0 space-y-6">
          <a href="https://wa.me/8801718521216" className="flex items-center gap-4 bg-[#25D366] text-white p-5 hover:bg-[#1ebe5a] transition-colors">
            <Icon name="whatsapp" className="!w-8 !h-8" />
            <span><span className="block font-display text-xl font-bold leading-tight">Chat on WhatsApp</span><span className="text-white/90 text-sm">Fastest way to get a price or stock check</span></span>
          </a>
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="bg-white border-[1.5px] border-ink p-6 space-y-3">
            <div className="font-display text-2xl font-bold">Send a message</div>
            {sent ? <p className="text-pine">Thanks. We’ll reply within one working day.</p> : (<>
              <input required className="field" placeholder="Your name" autoComplete="name" />
              <input required className="field" placeholder="Phone or email" />
              <textarea required className="field" rows={5} placeholder="How can we help?" />
              <button className="btn w-full"><Send size={16} /> Send message</button></>)}
          </form>
        </div>
      </div>
    </div>
  );
}
