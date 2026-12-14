"use client";
import { useState } from "react";
import { Icon } from "@/components/Icon";
export default function Page() {
  const [sent, setSent] = useState(false);
  return (
    <div className="wrap py-10 grid md:grid-cols-[1fr_1.1fr] gap-14">
      <div>
        <div className="eyebrow">Contact</div>
        <h1 className="font-display text-5xl md:text-6xl font-bold leading-none mt-2">Talk to a person.</h1>
        <dl className="mt-8 space-y-5 border-t-[1.5px] border-ink pt-5">
          <div><dt className="eyebrow">Showroom</dt><dd className="mt-1">Northern IT, Tangail, Bangladesh<br /><span className="text-mute text-sm">Daily 10 am to 9 pm</span></dd></div>
          <div><dt className="eyebrow">Phone</dt><dd className="mt-1 font-mono"><a href="tel:+8801718521216" className="block hover:text-signal">+880 1718-521216 · Mr. Islam</a><a href="tel:+8801716680433" className="block hover:text-signal">+880 1716-680433 · Mr. Tapos</a></dd></div>
          <div><dt className="eyebrow">Chat</dt><dd className="mt-2"><a href="https://wa.me/8801718521216" className="btn btn-sm !bg-[#25D366] !border-[#25D366] hover:!bg-[#1ebe5a]"><Icon name="whatsapp" /> WhatsApp</a></dd></div>
        </dl>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="bg-white border-[1.5px] border-ink p-7 self-start space-y-3">
        <div className="font-display text-2xl font-bold">Send a message</div>
        {sent ? <p className="text-pine">Thanks. We’ll reply within one working day.</p> : (<>
          <input required className="field" placeholder="Your name" /><input required className="field" placeholder="Phone or email" />
          <textarea required className="field" rows={5} placeholder="How can we help?" /><button className="btn">Send message</button></>)}
      </form>
    </div>
  );
}
