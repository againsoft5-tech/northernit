"use client";
import { useState } from "react";
import { Camera, X, Star } from "lucide-react";

export function ShareStoryButton() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [rating, setRating] = useState(5);
  const [fileName, setFileName] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(""); setState("sending");
    const fd = new FormData(e.currentTarget);
    fd.set("rating", String(rating));
    try {
      const r = await fetch("/api/happy-customer", { method: "POST", body: fd });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { setError(j.error || "Something went wrong. Please try again."); setState("idle"); return; }
      setState("done");
    } catch { setError("Network error. Please try again."); setState("idle"); }
  }
  const close = () => { setOpen(false); if (state === "done") { setState("idle"); setFileName(""); setRating(5); } };
  const field = "mt-1 w-full h-11 border-[1.5px] border-line px-3 text-sm bg-white focus:border-ink outline-none";

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn btn-sm !bg-signal !border-signal hover:!bg-signal-dk"><Camera size={16} /> Share your photo</button>
      {open && (
        <div className="fixed inset-0 z-[100] bg-ink/60 grid place-items-center p-4 overflow-y-auto" onClick={close}>
          <div role="dialog" aria-modal="true" aria-label="Share your photo" className="bg-white w-full max-w-[520px] p-6 md:p-7 relative my-auto" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={close} aria-label="Close" className="absolute right-3 top-3 h-9 w-9 grid place-items-center hover:bg-paper"><X size={18} /></button>
            {state === "done" ? (
              <div className="py-8 text-center">
                <div className="mx-auto h-14 w-14 rounded-full bg-[#e8f6ee] text-pine grid place-items-center text-2xl">✓</div>
                <h3 className="mt-4 font-display text-2xl font-bold">Thank you!</h3>
                <p className="mt-2 text-sm text-ink-2">We received your photo. After a quick check it will appear on this page.</p>
                <button type="button" onClick={close} className="btn btn-sm mt-5">Close</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <h3 className="font-display text-2xl font-bold">Share your new laptop photo</h3>
                <p className="mt-1 text-sm text-ink-2">We will feature it on this page after a quick check.</p>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
                <div className="mt-5 grid sm:grid-cols-2 gap-3">
                  <label className="text-[13px] font-semibold">Your name<input name="name" required maxLength={60} className={field} /></label>
                  <label className="text-[13px] font-semibold">District<input name="district" required maxLength={60} placeholder="e.g. Tangail" className={field} /></label>
                </div>
                <label className="mt-3 block text-[13px] font-semibold">Laptop you bought<input name="laptop" required maxLength={100} placeholder="e.g. Dell Inspiron 15 3530" className={field} /></label>
                <label className="mt-3 block text-[13px] font-semibold">Mobile number <span className="font-normal text-mute">(private, not shown on the site)</span><input name="phone" type="tel" required inputMode="tel" placeholder="01XXXXXXXXX" className={field} /></label>
                <div className="mt-3 text-[13px] font-semibold">Rating
                  <div className="mt-1 flex gap-1">{[1, 2, 3, 4, 5].map((n) => (<button type="button" key={n} onClick={() => setRating(n)} aria-label={`${n} star`} className="p-1"><Star size={24} className={n <= rating ? "fill-gold text-gold" : "text-line"} /></button>))}</div>
                </div>
                <label className="mt-3 block text-[13px] font-semibold">Short review <span className="font-normal text-mute">(optional)</span><textarea name="message" maxLength={400} rows={3} className="mt-1 w-full border-[1.5px] border-line p-3 text-sm focus:border-ink outline-none" /></label>
                <label className="mt-3 flex items-center gap-3 border-[1.5px] border-dashed border-line p-3 cursor-pointer hover:border-ink">
                  <Camera size={20} className="text-signal shrink-0" /><span className="text-sm min-w-0 truncate">{fileName || "Choose your photo (JPG, PNG or WebP, up to 5 MB)"}</span>
                  <input name="photo" type="file" accept="image/jpeg,image/png,image/webp" required className="sr-only" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")} />
                </label>
                {error && <p role="alert" className="mt-3 text-sm text-signal-dk">{error}</p>}
                <button type="submit" disabled={state === "sending"} className="btn mt-5 w-full disabled:opacity-60">{state === "sending" ? "Sending…" : "Submit"}</button>
                <p className="mt-2 text-xs text-mute">By submitting you allow us to show your name, district and photo on our website.</p>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
