"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AuthError, DEMO_LOGIN, DEMO_OTP, isBdMobile, useAuth } from "@/lib/auth";

export type Mode = "login" | "register";
type Step = "phone" | "pin" | "otp";
const RESEND_SECONDS = 45;

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="block font-mono text-[11.5px] uppercase tracking-[.12em] text-mute mb-1.5">{label}</span>
      {children}
      {error && <small role="alert" className="block text-[13px] text-[#b1301b] mt-1.5">{error}</small>}
    </label>
  );
}

/** four boxes for a 4-digit PIN or code: typing moves on, backspace moves back, a pasted code fills them all */
function Digits({ value, onChange, onDone, secret = false, label }: {
  value: string; onChange: (v: string) => void; onDone?: (v: string) => void; secret?: boolean; label: string;
}) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const set = (next: string) => {
    const v = next.replace(/\D/g, "").slice(0, 4);
    onChange(v);
    refs.current[Math.min(v.length, 3)]?.focus();
    if (v.length === 4) onDone?.(v);
  };
  return (
    <div className="flex gap-3 justify-center" role="group" aria-label={label}>
      {[0, 1, 2, 3].map((i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          value={value[i] ?? ""}
          type={secret ? "password" : "text"}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          maxLength={4}
          aria-label={`${label} digit ${i + 1}`}
          autoFocus={i === 0}
          className="h-16 w-14 text-center text-3xl font-display font-bold border-0 border-b-[3px] border-ink bg-paper focus:bg-[#fff1ec] focus:border-signal outline-none transition-colors"
          onChange={(e) => set(value.slice(0, i) + e.target.value.replace(/\D/g, "") + value.slice(i + 1))}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !value[i] && i > 0) {
              e.preventDefault();
              onChange(value.slice(0, i - 1));
              refs.current[i - 1]?.focus();
            }
          }}
          onPaste={(e) => { e.preventDefault(); set(e.clipboardData.getData("text")); }}
        />
      ))}
    </div>
  );
}

/**
 * Sign in / create account with a mobile number: number → Continue → the 4-digit PIN when the customer has set
 * one, otherwise a one-time code by SMS. A new number becomes an account with the name given here.
 * The same form serves the login and register pages.
 */
export default function AuthForm({ mode, onSwitch, onDone }: { mode: Mode; onSwitch: (m: Mode) => void; onDone: () => void }) {
  const { method, requestOtp, verifyOtp, loginPin } = useAuth();
  const reg = mode === "register";
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [masked, setMasked] = useState("");
  const [isNew, setIsNew] = useState(reg);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(0);

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const sendCode = async () => {
    setErr(""); setBusy(true);
    try {
      const r = await requestOtp(phone);
      setMasked(r.masked); setCode(""); setStep("otp"); setWait(RESEND_SECONDS);
    } catch (e) {
      setErr(e instanceof AuthError ? e.message : "Couldn't send the code");
    } finally { setBusy(false); }
  };

  const onContinue = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!isBdMobile(phone)) return setErr("Enter your mobile number, e.g. 01712345678");
    if (reg && name.trim().length < 2) return setErr("Enter your name");
    setErr(""); setBusy(true);
    try {
      const m = await method(phone);
      setMasked(m.masked); setIsNew(m.isNew);
      if (m.method === "pin") { setCode(""); setStep("pin"); setBusy(false); return; }
    } catch (e) {
      setErr(e instanceof AuthError ? e.message : "Something went wrong");
      setBusy(false);
      return;
    }
    await sendCode();
  };

  const submitCode = async (value = code) => {
    if (value.length !== 4 || busy) return;
    if (step === "otp" && isNew && name.trim().length < 2) return setErr("Enter your name to create the account");
    setErr(""); setBusy(true);
    try {
      if (step === "pin") await loginPin(phone, value); else await verifyOtp(phone, value, name.trim() || undefined);
      onDone();
    } catch (e) {
      setErr(e instanceof AuthError ? e.message : "Couldn't sign in");
      setCode(""); setBusy(false);
    }
  };

  const back = () => { setStep("phone"); setErr(""); setCode(""); };
  const submit = "btn w-full justify-center mt-5 !rounded-none h-12 text-[15px]";

  return (
    <form className="space-y-4" onSubmit={step === "phone" ? onContinue : (e) => { e.preventDefault(); void submitCode(); }} noValidate>
      <div>
        <p className="font-mono text-[11.5px] uppercase tracking-[.14em] text-mute flex items-center gap-2">
          <span className="text-signal">{reg ? "Create account" : "Sign in"}</span><span aria-hidden>/</span>
          {[["phone", "Number"], ["pin", "PIN"], ["otp", "Code"]].filter(([k]) => k === "phone" || k === step).map(([k, n], i) => <span key={k} className={k === step ? "text-ink font-bold" : ""}>{String(i + 1).padStart(2, "0")} {n}</span>)}
        </p>
        <h1 className="font-display text-[34px] md:text-[40px] font-bold leading-[1.02] mt-4">{step === "phone" ? (reg ? "Let’s get you set up." : "Hello again.") : step === "pin" ? "Enter your PIN." : "Check your phone."}</h1>
        <p className="text-mute mt-2 text-[15px]">{step === "phone" ? (reg ? "Your mobile number is your login. No password to remember." : "Use the mobile number you shop with.") : <>For <b className="text-ink font-mono">{masked}</b></>}</p>
      </div>

      {step === "phone" && (
        <>
                    {reg && (
            <Field label="Your name"><input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rakib Hasan" autoComplete="name" /></Field>
          )}
          <Field label="Mobile number" error={err}>
            <input className="field" value={phone} onChange={(e) => { setPhone(e.target.value.replace(/[^\d+]/g, "").slice(0, 14)); setErr(""); }} placeholder="01XXXXXXXXX" inputMode="tel" autoComplete="tel" autoFocus />
          </Field>
          <button className={submit} disabled={busy}>{busy ? "Please wait…" : "Continue"}</button>
          <button type="button" onClick={() => setPhone(DEMO_LOGIN.phone)} className="w-full text-left text-[13px] bg-paper border border-dashed border-line p-3 hover:border-ink">
            <b className="block">Demo account, click to fill</b>
            <span className="text-mute font-mono">{DEMO_LOGIN.phone} · PIN {DEMO_LOGIN.pin} · any new number: code {DEMO_OTP}</span>
          </button>
        </>
      )}

      {step === "pin" && (
        <>
          <Digits value={code} onChange={(v) => { setCode(v); setErr(""); }} onDone={(v) => void submitCode(v)} secret label="PIN" />
          {err && <small className="block text-center text-[13px] text-[#b1301b]" role="alert">{err}</small>}
          <button className={submit} disabled={busy || code.length !== 4}>{busy ? "Please wait…" : "Sign in"}</button>
          <div className="flex justify-between gap-3 text-[13.5px]">
            <button type="button" className="text-brand hover:underline" onClick={back}>← Change number</button>
            <button type="button" className="text-brand hover:underline" onClick={() => void sendCode()} disabled={busy}>Forgot PIN? Get a code by SMS</button>
          </div>
        </>
      )}

      {step === "otp" && (
        <>
          {isNew && !reg && (
            <Field label="Your name (new account)"><input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rakib Hasan" autoComplete="name" /></Field>
          )}
          <Digits value={code} onChange={(v) => { setCode(v); setErr(""); }} onDone={(v) => void submitCode(v)} label="Code" />
          <p className="text-center text-[13px] bg-[#fff4d6] text-[#8a5a00] p-2">Demo mode (no SMS): use code <b>{DEMO_OTP}</b></p>
          {err && <small className="block text-center text-[13px] text-[#b1301b]" role="alert">{err}</small>}
          <button className={submit} disabled={busy || code.length !== 4}>{busy ? "Please wait…" : isNew ? "Create account" : "Verify & sign in"}</button>
          <div className="flex justify-between gap-3 text-[13.5px]">
            <button type="button" className="text-brand hover:underline" onClick={back}>← Change number</button>
            <button type="button" className="text-brand hover:underline disabled:text-mute disabled:no-underline" onClick={() => void sendCode()} disabled={busy || wait > 0}>{wait > 0 ? `Resend code in ${wait}s` : "Resend code"}</button>
          </div>
        </>
      )}

      <p className="text-[14px] text-center pt-2">
        {reg ? "Already have an account?" : "New here?"}{" "}
        <button type="button" className="font-semibold text-brand hover:underline" onClick={() => onSwitch(reg ? "login" : "register")}>{reg ? "Sign in" : "Create an account"}</button>
      </p>
      <p className="text-[12.5px] text-mute text-center">
        By continuing you agree to our <Link href="/page/terms" target="_blank" className="underline">Terms</Link> and <Link href="/page/privacy" target="_blank" className="underline">Privacy Policy</Link>.
      </p>
    </form>
  );
}
