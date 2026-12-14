import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, ChevronDown, Clock, ListChecks, Sparkles } from "lucide-react";
import { byId, posts } from "@/lib/data";
import { blogExtra } from "@/lib/blog-extra";
import { ProductCard } from "@/components/ProductCard";
import { Helpful, ShareBar } from "@/components/blog/ShareBar";

export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const b = posts.find((x) => x.slug === slug);
  return b ? { title: `${b.title} — Northern IT`, description: b.body[0].slice(0, 155) } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = posts.find((x) => x.slug === slug);
  if (!b) notFound();
  const x = blogExtra[b.slug];
  const picks = (x?.picks ?? []).map(byId).filter((p): p is NonNullable<typeof p> => !!p);
  const more = posts.filter((p) => p.slug !== b.slug);

  return (
    <div>
      {/* header */}
      <header className="bg-white border-b border-line">
        <div className="wrap py-8 md:py-10 max-w-[1000px]">
          <nav className="text-sm text-mute"><Link href="/" className="hover:text-ink">Home</Link> / <Link href="/blog" className="hover:text-ink">Blog</Link> / <span className="text-ink">{b.tag}</span></nav>
          <span className="inline-block mt-5 bg-signal text-white text-[12.5px] font-bold px-2.5 py-1 rounded-[3px] font-mono uppercase tracking-wide">{b.tag}</span>
          <h1 className="font-display text-3xl md:text-5xl font-bold leading-[1.1] mt-3">{b.title}</h1>
          <div className="mt-5 flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3 text-sm text-ink-2 flex-wrap">
              <span className="flex items-center gap-2"><span className="w-9 h-9 rounded-full bg-ink text-white grid place-items-center font-display font-bold text-sm">N</span><b>Northern IT team</b></span>
              <span className="flex items-center gap-1.5 text-mute"><CalendarDays size={15} /> {b.date}</span>
              <span className="flex items-center gap-1.5 text-mute"><Clock size={15} /> {b.read} read</span>
            </div>
            <ShareBar title={b.title} />
          </div>
        </div>
      </header>

      <div className="wrap py-8 md:py-10">
        <div className="max-w-[1000px] mx-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {b.image && <img src={b.image} alt={b.title} className="w-full aspect-[16/8] object-cover rounded-[6px] border border-line" />}
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_320px] gap-10 mt-10 max-w-[1100px] mx-auto">
          <article className="min-w-0">
            {x && (
              <div className="bg-[#eef2fb] border-l-4 border-brand rounded-r-[6px] p-5">
                <div className="flex items-center gap-2 font-display font-bold text-lg text-brand-dk"><Sparkles size={18} /> Quick summary</div>
                <ul className="mt-3 space-y-2 text-[15.5px]">{x.takeaways.map((t) => (<li key={t} className="flex gap-2.5"><span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-brand shrink-0" />{t}</li>))}</ul>
              </div>
            )}

            <div className="mt-8">
              {(x?.sections ?? [{ id: "post", h: "", p: b.body }]).map((s) => (
                <section key={s.id} id={s.id} className="scroll-mt-[150px] mb-8">
                  {s.h && <h2 className="font-display text-2xl font-bold mb-3 pb-2 border-b-2 border-line-2 relative after:absolute after:left-0 after:-bottom-[2px] after:h-[2px] after:w-14 after:bg-signal">{s.h}</h2>}
                  <div className="space-y-4 text-[17px] leading-[1.8] text-ink-2">{s.p.map((t, i) => (<p key={i}>{t}</p>))}</div>
                </section>
              ))}
            </div>

            {picks.length > 0 && (
              <section className="mt-10">
                <h2 className="font-display text-2xl font-bold mb-4">Laptops we suggest for this</h2>
                <div className="grid sm:grid-cols-2 gap-4">{picks.map((p) => <ProductCard key={p.id} p={p} />)}</div>
              </section>
            )}

            {x && (
              <section className="mt-12">
                <h2 className="font-display text-2xl font-bold mb-4">Frequently asked questions</h2>
                <div className="bg-white border border-line rounded-[6px] divide-y divide-line-2">
                  {x.faq.map((f, i) => (
                    <details key={f.q} className="group p-4" open={i === 0}>
                      <summary className="flex items-center justify-between gap-3 font-semibold cursor-pointer list-none">{f.q}<ChevronDown size={18} className="shrink-0 transition-transform group-open:rotate-180" /></summary>
                      <p className="mt-2 text-ink-2 leading-relaxed">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <div className="mt-10"><Helpful /></div>

            <div className="mt-6 bg-white border border-line rounded-[6px] p-5 flex gap-4 items-center">
              <span className="w-14 h-14 rounded-full bg-ink text-white grid place-items-center font-display font-bold text-xl shrink-0">N</span>
              <div><div className="eyebrow">Written by</div><b className="font-display text-lg">Northern IT team</b><p className="text-sm text-mute">Laptop specialists from the Tangail showroom. We test what we sell and say so when it is not the right fit.</p></div>
            </div>
          </article>

          {/* sidebar */}
          <aside className="space-y-5 self-start lg:sticky lg:top-[150px]">
            {x && (
              <div className="bg-white border border-line rounded-[6px] p-5">
                <div className="flex items-center gap-2 font-display font-bold text-lg"><ListChecks size={18} className="text-signal" /> In this article</div>
                <ol className="mt-3 space-y-1 text-[15px]">{x.sections.map((s, i) => (<li key={s.id}><a href={`#${s.id}`} className="flex gap-2.5 py-1.5 text-ink-2 hover:text-brand"><span className="font-mono text-xs text-mute pt-1">{String(i + 1).padStart(2, "0")}</span>{s.h.replace(/^\d+\.\s*/, "")}</a></li>))}<li><a href="#" className="hidden" /></li></ol>
              </div>
            )}
            <div className="bg-brand-dk text-white rounded-[6px] p-5">
              <div className="eyebrow !text-gold">Laptop Finder</div>
              <div className="font-display text-xl font-bold mt-1 leading-snug">Still not sure which one?</div>
              <p className="text-sm text-white/75 mt-2">Tell us your budget and what you use it for. We narrow it down.</p>
              <Link href="/laptop-finder" className="btn btn-signal btn-sm mt-4">Try the finder</Link>
            </div>
            <div className="bg-white border border-line rounded-[6px] p-5">
              <div className="font-display font-bold text-lg mb-3">More to read</div>
              <ul className="space-y-4">
                {more.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="flex gap-3 group">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {p.image && <img src={p.image} alt="" className="w-20 h-14 object-cover rounded-[3px] shrink-0 border border-line-2" />}
                      <span><span className="block text-sm font-semibold leading-snug group-hover:text-brand">{p.title}</span><span className="text-xs text-mute font-mono">{p.date}</span></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
