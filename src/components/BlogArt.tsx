export function BlogArt({ post, className = "" }: { post: { title: string; hue: number; tag: string; image?: string }; className?: string }) {
  if (post.image) {
    return (
      <div className={`relative overflow-hidden bg-line-2 ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.image} alt={post.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
        <span className="absolute left-3 top-3 bg-white/90 text-ink text-[12.5px] font-bold px-2.5 py-1 rounded-[3px] font-mono uppercase tracking-wide">{post.tag}</span>
      </div>
    );
  }
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: `linear-gradient(135deg, hsl(${post.hue} 55% 95%), hsl(${post.hue} 45% 86%))` }}>
      <span className="absolute left-3 top-3 bg-white/90 text-ink text-[12.5px] font-bold px-2.5 py-1 rounded-[3px] font-mono uppercase tracking-wide">{post.tag}</span>
    </div>
  );
}
