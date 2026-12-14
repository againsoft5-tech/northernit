import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

export const runtime = "nodejs";

// Questions are saved under data/questions (gitignored). Answer them there until an admin screen exists.
const DIR = path.join(process.cwd(), "data", "questions");
const hits = new Map<string, number[]>();
const clean = (v: FormDataEntryValue | null, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3600_000);
  if (recent.length >= 8) return Response.json({ error: "Too many questions. Please try again later." }, { status: 429 });

  let form: FormData;
  try { form = await req.formData(); } catch { return Response.json({ error: "Invalid form." }, { status: 400 }); }
  if (clean(form.get("website"), 50)) return Response.json({ ok: true }); // honeypot

  const slug = clean(form.get("slug"), 120);
  const product = clean(form.get("product"), 160);
  const name = clean(form.get("name"), 60);
  const contact = clean(form.get("contact"), 80);
  const question = clean(form.get("question"), 500);
  if (!slug || !name || question.length < 8) return Response.json({ error: "Please enter your name and a question (at least 8 characters)." }, { status: 400 });

  const id = `${new Date().toISOString().slice(0, 10)}-${randomUUID().slice(0, 8)}`;
  await mkdir(DIR, { recursive: true });
  await writeFile(path.join(DIR, `${id}.json`), JSON.stringify({ id, status: "pending", submittedAt: new Date().toISOString(), slug, product, name, contact, question }, null, 2));
  hits.set(ip, [...recent, now]);
  return Response.json({ ok: true });
}
