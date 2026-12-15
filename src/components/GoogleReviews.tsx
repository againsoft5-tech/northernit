import { reviewsData } from "@/lib/data";
import { ScrollRail } from "./ScrollRail";

/* Demo content: names, texts and dates are placeholders until the real Google Business reviews are connected. */

export function GoogleG({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

function GStars({ value }: { value: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill={i <= value ? "#FBBC04" : "#DADCE0"}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
      ))}
    </span>
  );
}

const tint = ["#1a73e8", "#e8710a", "#188038", "#a142f4", "#d93025", "#129eaf"];
const when = ["2 weeks ago", "a month ago", "a month ago", "2 months ago", "3 months ago", "4 months ago"];

export function GoogleReviews() {
  return (
    <section id="reviews" className="wrap mt-20 scroll-mt-32">
      <div className="bg-white border border-line rounded-[10px] p-5 md:p-7">
        <div className="flex flex-col md:flex-row md:items-center gap-5 md:gap-8 pb-6 border-b border-line-2">
          <div className="flex items-center gap-4">
            <GoogleG size={44} />
            <div>
              <div className="font-display text-xl font-bold leading-tight">Google reviews</div>
              <div className="text-sm text-mute">Northern IT · Tangail</div>
            </div>
          </div>
          <div className="flex items-center gap-3 md:ml-4">
            <span className="font-display text-5xl font-bold leading-none">4.8</span>
            <div>
              <GStars value={5} />
              <div className="text-sm text-mute mt-1">Based on 335 reviews</div>
            </div>
          </div>
          <a href="https://www.google.com/maps/search/Northern+IT+Tangail" target="_blank" rel="noopener" className="md:ml-auto inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full border border-[#dadce0] text-[14px] font-semibold text-[#1a73e8] hover:bg-[#f6fafe] transition-colors">
            <GoogleG size={18} /> Review us on Google
          </a>
        </div>

        <div className="mt-6">
          <ScrollRail auto>
            {reviewsData.map((r, i) => (
              <figure key={r.name} className="snap-start shrink-0 w-[86%] sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-48px)/4)] bg-[#f8f9fa] rounded-[10px] p-5 flex flex-col">
                <div className="flex items-start gap-3">
                  <span style={{ background: tint[i % tint.length] }} className="h-11 w-11 rounded-full grid place-items-center text-white text-lg font-semibold shrink-0">{r.name.replace(/^(Md\.|Mr\.|Ms\.)\s*/, "")[0]}</span>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-[15px] leading-tight truncate">{r.name}</div>
                    <div className="text-[12.5px] text-mute mt-0.5">{when[i % when.length]}</div>
                  </div>
                  <GoogleG size={20} />
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <GStars value={r.stars} />
                  <svg width="16" height="16" viewBox="0 0 24 24" aria-label="Verified"><circle cx="12" cy="12" r="10" fill="#1a73e8" /><path d="M7.5 12.3l3 3 6-6.3" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <blockquote className="mt-3 text-[14.5px] leading-relaxed text-[#202124] flex-1 line-clamp-5">{r.text}</blockquote>
                <figcaption className="mt-4 text-[12.5px] text-mute">Bought: <span className="text-ink font-medium">{r.product}</span></figcaption>
              </figure>
            ))}
          </ScrollRail>
        </div>
      </div>
    </section>
  );
}
