import { EmiBand } from "@/components/HomeParts";
import { faq } from "@/lib/data";
import { BankLogo } from "@/components/BankLogo";
import { activeEmiBanks } from "@/lib/emi";
import { itemOf } from "@/lib/bundles";
export const metadata = { title: "EMI" };
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const q = await searchParams;
  const it = q.p ? itemOf(q.p) : null;
  const unit = Number(q.unit);
  const item = it && unit > 0 ? { id: it.id, unit, ram: Number(q.ram) || undefined, storage: Number(q.storage) || undefined } : null;
  return (
    <div className="wrap py-8">
      <div className="pb-6 border-b-[1.5px] border-ink"><div className="eyebrow">Pay over time</div><h1 className="font-display text-4xl md:text-6xl font-bold leading-none mt-2">EMI</h1><p className="mt-3 text-ink-2 max-w-[60ch]">Spread the cost of a laptop over 3 to 36 months on a credit card from a partner bank.</p></div>
      <div id="plan" className="mt-10 scroll-mt-40"><EmiBand item={item} /></div>
      <h2 className="font-display text-3xl font-bold mt-16">How it works</h2>
      <ol className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {["Choose your laptop and check the monthly estimate.", "At checkout pick Card EMI and your tenure.", "Swipe your card on delivery or at the showroom. The bank converts it to instalments.", "Pay the bank each month. Nothing more to pay us."].map((t, i) => (
          <li key={t} className="border border-line bg-white p-5"><span className="font-mono text-signal text-lg">0{i + 1}</span><p className="mt-2 text-sm text-ink-2">{t}</p></li>
        ))}
      </ol>

      <div className="mt-16 flex flex-wrap items-end justify-between gap-2">
        <h2 className="font-display text-3xl font-bold">Partner banks &amp; charges</h2>
        <p className="text-sm text-ink-2">Big number = total charge added to the laptop price. Monthly = price × (1 + charge) ÷ months.</p>
      </div>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {activeEmiBanks.map((b) => (
          <div key={b.id} className="border border-line bg-white p-5">
            <div className="flex items-center gap-4"><BankLogo slug={b.slug} name={b.name} /><div className="font-display text-[17px] font-bold leading-tight">{b.name}</div></div>
            <div className="mt-5 grid grid-cols-4 gap-2">
              {b.plans.map((pl) => (
                <div key={pl.months} className="border border-line bg-paper px-1 py-2.5 text-center">
                  <div className="font-display text-[clamp(1.0313rem,_0.9701rem_+_0.272vw,_1.1875rem)] font-bold leading-none text-ink">{pl.rate}%</div>
                  <div className="mt-1.5 font-mono text-[13px] text-ink-2">{pl.months} mo</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-mute mt-3">Availability depends on your card. Confirm with your bank.</p>

      <h2 className="font-display text-3xl font-bold mt-16 mb-4">Questions</h2>
      <div className="max-w-[820px] border-t-[1.5px] border-ink">
        {faq.map((f) => (<details key={f.q} className="border-b border-line py-4 group"><summary className="font-semibold cursor-pointer list-none flex justify-between">{f.q}<span className="group-open:rotate-45 transition text-xl leading-none">+</span></summary><p className="mt-2 text-ink-2">{f.a}</p></details>))}
      </div>
    </div>
  );
}
