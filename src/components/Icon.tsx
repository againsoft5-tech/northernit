import type { CSSProperties } from "react";

export type IconName =
  | "cart" | "account" | "search" | "compare" | "message" | "phone" | "gift" | "fire" | "track" | "pc"
  | "facebook" | "instagram" | "whatsapp" | "youtube" | "tiktok" | "linkedin" | "email"
  | "laptop-search" | "emi" | "left-arrow" | "right-arrow" | "heart" | "heart-fill" | "share";

export function Icon({ name, className = "", size }: { name: IconName; className?: string; size?: number }) {
  const style = { "--src": `url(/icons/${name}.svg)`, ...(size ? { width: size, height: size } : {}) } as CSSProperties;
  return <span aria-hidden className={`ico ${className}`} style={style} />;
}

/** WhatsApp glyph on its brand-green disc, so it reads clearly on any background. */
export function WaBadge({ size = 22 }: { size?: number }) {
  return (
    <span aria-hidden className="inline-flex items-center justify-center rounded-full bg-[#25D366] text-white shrink-0" style={{ width: size, height: size }}>
      <Icon name="whatsapp" size={Math.round(size * 0.62)} />
    </span>
  );
}
