import Link from "next/link";
import { posts } from "@/lib/data";
import { BlogArt } from "@/components/BlogArt";
export const metadata = { title: "Blog" };
export default function Page() {
  return (
    <div className="wrap py-8">
      <div className="pb-6 border-b-[1.5px] border-ink"><div className="eyebrow">Notes</div><h1 className="font-display text-4xl md:text-6xl font-bold leading-none mt-2">Blog</h1></div>
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {posts.map((b) => (
          <Link key={b.slug} href={`/blog/${b.slug}`} className="group">
            <BlogArt post={b} className="aspect-[16/10] rounded-[4px]" />
            <div className="eyebrow mt-3">{b.tag} · {b.date} · {b.read}</div>
            <h2 className="font-display text-2xl font-bold leading-snug mt-1 group-hover:text-signal">{b.title}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}
