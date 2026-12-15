"use client";
import { useState } from "react";
import { MessageCircleQuestion } from "lucide-react";
import { storageLabel, variantsFor, type Product } from "@/lib/data";
import { customerQA } from "@/lib/qa";

/** Answers built only from the product's own data, so nothing is made up. */
function faqFor(p: Product): { q: string; a: string }[] {
  if (p.kind === "accessory") return [
    { q: "Is this genuine, with warranty?", a: `Yes. It comes with ${p.warranty.toLowerCase()}, and the details are on your invoice.` },
    { q: "Will it work with my laptop or phone?", a: "Most accessories work with any laptop that has the right port or Bluetooth. If you are unsure, message us your laptop model and we will confirm before you order." },
    { q: "How long does delivery take?", a: "Tangail town: same day. Other districts: 1 to 3 working days. Please open the parcel on delivery and check it before you pay." },
    { q: "Can I see it before I buy?", a: "Yes. Visit our Tangail showroom (open daily, 10 am to 9 pm) and try it at the counter." },
  ];
  const v = variantsFor(p);
  const ramUp = v.ram.filter((o) => o.delta > 0).map((o) => `${o.gb} GB`);
  const stUp = v.storage.filter((o) => o.delta > 0).map((o) => storageLabel(o.gb));
  const list = [
    { q: "Is this laptop genuine, with official warranty?", a: `Yes. It comes with ${p.warranty.toLowerCase()}. The serial number is recorded on your invoice, and claims go to the brand's authorised service centre.` },
    { q: "Which operating system does it come with?", a: `${p.os} is included.` },
    { q: "Can I pay by EMI?", a: "Yes, on selected bank cards for 3 to 36 months depending on the bank. Pick your bank on the EMI page to see the exact monthly figure." },
    { q: "How long does delivery take?", a: "Tangail town: same day. Other districts: 1 to 3 working days. Please open the parcel on delivery and record a short video." },
    { q: "Can I check the laptop before I pay?", a: "Yes. Visit our Tangail showroom (open daily, 10 am to 9 pm) and test it at the counter." },
  ];
  if (ramUp.length || stUp.length) list.splice(2, 0, { q: "Can I get more RAM or storage?", a: `Yes. You can choose ${[ramUp.length ? `${ramUp.join(" or ")} RAM` : "", stUp.length ? `${stUp.join(" or ")} storage` : ""].filter(Boolean).join(" and ")} on this page. The price updates when you select it.` });
  return list;
}

export function ProductQA({ p }: { p: Product }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const faq = faqFor(p);
  const asked = customerQA[p.slug] ?? [];
  const field = "mt-1 w-full h-11 border-[1.5px] border-line px-3 text-[15px] bg-white focus:border-ink outline-none";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError(""); setState("sending");
    const fd = new FormData(e.currentTarget);
    fd.set("slug", p.slug); fd.set("product", p.name);
    try {
      const r = await fetch("/api/product-question", { method: "POST", body: fd });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { setError(j.error || "Something went wrong. Please try again."); setState("idle"); return; }
      setState("done");
    } catch { setError("Network error. Please try again."); setState("idle"); }
  }

  return (
    <div className="mt-8 grid lg:grid-cols-[1fr_380px] gap-10 max-w-[1100px]">
      <div>
        {asked.length > 0 && (
          <section className="mb-10">
            <h3 className="font-display text-2xl font-bold">Customer questions <span className="font-mono text-base text-mute">({asked.length})</span></h3>
            <ul className="mt-4 space-y-4">
              {asked.map((c) => (
                <li key={c.q} className="bg-white border border-line p-5">
                  <div className="flex gap-3">
                    <span aria-hidden className="h-8 w-8 shrink-0 grid place-items-center rounded-full bg-brand/10 text-brand font-display font-bold">Q</span>
                    <div className="min-w-0">
                      <p className="font-semibold text-[16px] leading-snug">{c.q}</p>
                      <p className="mt-1 text-[13.5px] text-mute">{c.name} · {c.place} · {c.date}</p>
                    </div>
                  </div>
                  {c.a ? (
                    <div className="mt-4 ml-11 border-l-[3px] border-pine bg-[#f3faf6] p-4">
                      <div className="flex items-center gap-2 text-[13.5px]"><span className="font-bold text-pine">Northern IT</span><span className="text-mute">answered · {c.answeredOn}</span></div>
                      <p className="mt-1.5 text-ink-2 leading-relaxed">{c.a}</p>
                    </div>
                  ) : (
                    <p className="mt-4 ml-11 text-[14px] text-mute italic">Waiting for an answer from Northern IT.</p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
        <h3 className="font-display text-2xl font-bold">Common questions</h3>
        <div className="mt-4 border-t-[1.5px] border-ink">
          {faq.map((f) => (
            <details key={f.q} className="group border-b border-line py-4">
              <summary className="font-semibold cursor-pointer list-none flex justify-between gap-4 text-[16px]">{f.q}<span className="group-open:rotate-45 transition text-xl leading-none shrink-0">+</span></summary>
              <p className="mt-2 text-ink-2 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <div className="bg-white border border-line p-6 self-start lg:sticky lg:top-[176px]">
        <div className="flex items-center gap-2.5"><MessageCircleQuestion className="text-signal" size={22} /><h3 className="font-display text-xl font-bold">Ask a question</h3></div>
        <p className="mt-1 text-sm text-ink-2">Ask about {p.name}. We reply by phone or message.</p>
        {state === "done" ? (
          <p className="mt-5 text-pine font-semibold">Thank you! We received your question and will get back to you soon.</p>
        ) : (
          <form onSubmit={submit} className="mt-4">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <label className="block text-[13.5px] font-semibold">Your name<input name="name" required maxLength={60} className={field} /></label>
            <label className="mt-3 block text-[13.5px] font-semibold">Mobile or email <span className="font-normal text-mute">(private)</span><input name="contact" required maxLength={80} className={field} /></label>
            <label className="mt-3 block text-[13.5px] font-semibold">Your question<textarea name="question" required minLength={8} maxLength={500} rows={4} className="mt-1 w-full border-[1.5px] border-line p-3 text-[15px] focus:border-ink outline-none" /></label>
            {error && <p role="alert" className="mt-3 text-sm text-signal-dk">{error}</p>}
            <button type="submit" disabled={state === "sending"} className="btn mt-4 w-full disabled:opacity-60">{state === "sending" ? "Sending…" : "Send question"}</button>
          </form>
        )}
      </div>
    </div>
  );
}
