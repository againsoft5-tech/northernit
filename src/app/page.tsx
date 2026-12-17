import Link from "next/link";
import { Icon } from "@/components/Icon";
import { EmiBand, FinderTeaser, HeroSlider, ProductTabs } from "@/components/HomeParts";
import { BundleCard } from "@/components/bundles/BundleCard";
import { bundles } from "@/lib/bundles";
import { BrandMarquee } from "@/components/BrandMarquee";
import { sideBanners } from "@/lib/banners";
import { BlogArt } from "@/components/BlogArt";
import { GoogleReviews } from "@/components/GoogleReviews";
import { HappyCustomers } from "@/components/HappyCustomers";
import { brands, posts, products, useCases } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="wrap pt-6">
        <div className="grid lg:grid-cols-[1fr_340px] gap-4">
          <HeroSlider />
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4">
            {sideBanners.map((b) => (
              <Link key={b.href} href={b.href} className="block border border-line overflow-hidden aspect-[340/200]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.image} alt={b.alt} className="h-full w-full object-cover" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap mt-10"><BrandMarquee /></section>

      <section className="wrap mt-20">
        <div className="grid lg:grid-cols-[320px_1fr] gap-10">
          <div>
            <div className="eyebrow">Shop by need</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold leading-[1.02]">What will you use it for?</h2>
            <p className="mt-4 text-ink-2 max-w-[34ch]">Pick the job, not the spec sheet. Each page is filtered by what that job needs.</p>
          </div>
          <ul className="border-t-[1.5px] border-ink">
            {useCases.map((u, i) => (
              <li key={u.key} className="border-b border-line">
                <Link href={`/${u.slug}`} className="group grid grid-cols-[44px_1fr_auto] md:grid-cols-[60px_1.1fr_1.4fr_auto] items-center gap-4 py-5 hover:bg-white hover:px-4 -mx-0 transition-all">
                  <span className="font-mono text-sm text-mute">0{i + 1}</span>
                  <span className="font-display text-2xl md:text-[clamp(1.375rem,_1.2283rem_+_0.652vw,_1.75rem)] font-bold group-hover:text-signal">{u.label}</span>
                  <span className="hidden md:block text-ink-2 text-sm"><span className="block">{u.line}</span><span className="text-mute">{u.detail}</span></span>
                  <span className="flex items-center gap-3 font-mono text-xs text-mute">{products.filter((p) => p.uses.includes(u.key)).length} models <Icon name="right-arrow" className="text-ink" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap mt-20"><ProductTabs /></section>

      <section className="mt-20 bg-ink">
        <div className="wrap py-14"><FinderTeaser /></div>
      </section>

      <section className="wrap mt-20">
        <div className="flex items-end justify-between mb-6 gap-4">
          <div><div className="eyebrow">Bundle &amp; save</div><h2 className="font-display text-3xl md:text-4xl font-bold mt-1">Combo deals</h2><p className="text-mute mt-1">Buy together, pay less.</p></div>
          <div className="flex items-center gap-5"><Link href="/bundles/create" className="hidden sm:block text-sm font-semibold text-signal hover:underline">Create your own</Link><Link href="/bundles" className="text-sm font-semibold hover:text-signal flex items-center gap-1.5">All bundles <Icon name="right-arrow" /></Link></div>
        </div>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">{bundles.slice(0, 3).map((b) => <BundleCard key={b.slug} b={b} />)}</div>
      </section>

      <section className="wrap mt-20"><EmiBand /></section>

      <section className="wrap mt-20">
        <div className="grid lg:grid-cols-[320px_1fr] gap-10">
          <div>
            <div className="eyebrow">Why buy here</div>
            <h2 className="mt-3 font-display text-4xl font-bold leading-[1.05]">A shop you can walk back into.</h2>
          </div>
          <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-7">
            {[
              ["Genuine stock", "Every unit carries the brand’s warranty card. The serial number is written on your invoice."],
              ["Test before you pay", "Open the box at the showroom. Check the screen, keys and ports with us."],
              ["Honest EMI", "The figure on the site is the figure we quote in the shop. No fee surprises."],
              ["Delivery everywhere", "Same day in Tangail town. 1 to 3 days across Bangladesh by Pathao, SteadFast, RedX."],
            ].map(([t, d]) => (
              <div key={t} className="border-t-[1.5px] border-ink pt-4"><dt className="font-display text-xl font-bold">{t}</dt><dd className="mt-2 text-ink-2 text-[14.5px]">{d}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <GoogleReviews />

      <HappyCustomers />

      <section className="wrap mt-20">
        <div className="flex items-end justify-between mb-6"><h2 className="font-display text-3xl md:text-4xl font-bold">From the blog</h2><Link href="/blog" className="text-sm font-semibold hover:text-signal flex items-center gap-1.5">All posts <Icon name="right-arrow" /></Link></div>
        <div className="grid md:grid-cols-3 gap-5">
          {posts.map((b) => (
            <Link key={b.slug} href={`/blog/${b.slug}`} className="group">
              <BlogArt post={b} className="aspect-[16/9] rounded-[4px]" />
              <div className="eyebrow mt-3">{b.tag} · {b.read}</div>
              <h3 className="mt-1.5 font-display text-xl font-bold leading-snug group-hover:text-signal">{b.title}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap mt-20">
        <div className="bg-signal text-white p-8 md:p-12 flex flex-wrap items-center justify-between gap-6">
          <div><div className="font-display text-3xl md:text-4xl font-bold leading-tight">Need help choosing? Talk to a person.</div><p className="mt-2 text-white/85">Call or message us. We’ll answer in plain language.</p></div>
          <div className="flex gap-3 flex-wrap">
            <a href="https://wa.me/8801716680433" className="btn !bg-[#25D366] !text-white !border-[#25D366] hover:!bg-[#1ebe5a] !h-12 !px-6 !text-[15px] shadow-lg shadow-black/15"><Icon name="whatsapp" size={22} /> Chat on WhatsApp</a>
            <a href="tel:+8801716680433" className="btn btn-line !text-white !border-white !h-12 !px-6 !text-[15px] hover:!bg-white hover:!text-signal"><Icon name="phone" size={20} /> Call 01716-680433</a>
          </div>
        </div>
      </section>
    </>
  );
}
