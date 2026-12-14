"use client";
import { useEffect, useState } from "react";
import { Link2, ThumbsDown, ThumbsUp } from "lucide-react";
import { Icon } from "../Icon";

export function ShareBar({ title }: { title: string }) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);
  useEffect(() => setUrl(window.location.href), []);
  const q = encodeURIComponent(url);
  const btn = "h-9 w-9 rounded-full grid place-items-center text-white transition hover:scale-105";
  return (
    <div className="flex items-center gap-2" aria-label="Share this article">
      <span className="text-sm text-mute mr-1">Share</span>
      <a className={`${btn} bg-[#1877F2]`} href={`https://www.facebook.com/sharer/sharer.php?u=${q}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook"><Icon name="facebook" size={17} className="!bg-white" /></a>
      <a className={`${btn} bg-[#25D366]`} href={`https://wa.me/?text=${encodeURIComponent(title)}%20${q}`} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp"><Icon name="whatsapp" size={17} className="!bg-white" /></a>
      <button className={`${btn} bg-ink`} aria-label="Copy link" onClick={async () => { try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch {} }}><Link2 size={16} /></button>
      {copied && <span className="text-sm text-pine font-semibold">Link copied</span>}
    </div>
  );
}

export function Helpful() {
  const [v, setV] = useState<"" | "y" | "n">("");
  return (
    <div className="bg-white border border-line rounded-[6px] p-5 flex items-center justify-between gap-4 flex-wrap">
      <div><b className="font-display text-lg">Was this article helpful?</b><div className="text-sm text-mute">Your answer helps us write better guides.</div></div>
      {v ? <span className="text-pine font-semibold">Thanks for the feedback.</span> : (
        <div className="flex gap-2">
          <button onClick={() => setV("y")} className="btn btn-line btn-sm"><ThumbsUp size={15} /> Yes</button>
          <button onClick={() => setV("n")} className="btn btn-line btn-sm"><ThumbsDown size={15} /> No</button>
        </div>
      )}
    </div>
  );
}
