import { useId } from "react";

/** Placeholder product artwork. Replace with real product photos from the ERP media library. */
export function LaptopArt({ hue, gaming = false, accessory = false, className = "" }: { hue: number; gaming?: boolean; accessory?: boolean; className?: string }) {
  const id = useId().replace(/:/g, "");
  const h2 = (hue + 48) % 360;
  if (accessory) {
    return (
      <svg viewBox="0 0 400 280" className={className} role="img" aria-label="Accessory">
        <defs>
          <linearGradient id={`a${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={`hsl(${hue} 55% 42%)`} />
            <stop offset="1" stopColor={`hsl(${h2} 60% 20%)`} />
          </linearGradient>
        </defs>
        <ellipse cx="200" cy="236" rx="110" ry="9" fill="#000" opacity=".1" />
        <rect x="120" y="50" width="160" height="170" rx="26" fill={`url(#a${id})`} />
        <rect x="140" y="82" width="120" height="14" rx="3" fill="#fff" opacity=".2" />
        <rect x="140" y="106" width="70" height="8" rx="3" fill="#fff" opacity=".14" />
      </svg>
    );
  }
  const lines = Array.from({ length: 7 }, (_, i) => {
    const y = 52 + i * 19;
    const a = 10 + ((hue + i * 23) % 22);
    return `M82 ${y} C 140 ${y - a}, 200 ${y + a}, 318 ${y - a / 2}`;
  });
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="Laptop">
      <defs>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={`hsl(${hue} 62% 40%)`} />
          <stop offset="1" stopColor={`hsl(${h2} 70% 14%)`} />
        </linearGradient>
        <linearGradient id={`b${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9ccd1" />
          <stop offset="1" stopColor="#8f949b" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="246" rx="165" ry="10" fill="#000" opacity=".12" />
      <rect x="64" y="26" width="272" height="176" rx="10" fill="#15181c" />
      <rect x="74" y="35" width="252" height="158" rx="3" fill={`url(#s${id})`} />
      {lines.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#fff" strokeOpacity={0.09 + (i % 3) * 0.04} strokeWidth="1.2" />
      ))}
      <circle cx="200" cy="30.5" r="1.6" fill="#3a3f45" />
      <path d="M30 206 H370 L360 226 Q358 232 350 232 H50 Q42 232 40 226 Z" fill={`url(#b${id})`} />
      <path d="M170 206 H230 L226 212 H174 Z" fill="#6c7178" />
      {gaming && <rect x="48" y="229" width="304" height="2.4" rx="1.2" fill={`hsl(${hue} 95% 62%)`} />}
    </svg>
  );
}
