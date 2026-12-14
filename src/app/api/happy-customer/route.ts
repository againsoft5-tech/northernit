import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

export const runtime = "nodejs";

// Submissions are saved under data/submissions (gitignored): one .json plus the photo. Review them there until an admin screen exists.
const DIR = path.join(process.cwd(), "data", "submissions");
const MAX_PHOTO = 5 * 1024 * 1024;
const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const hits = new Map<string, number[]>();

const clean = (v: FormDataEntryValue | null, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3600_000);
  if (recent.length >= 5) return Response.json({ error: "Too many submissions. Please try again later." }, { status: 429 });

  let form: FormData;
  try { form = await req.formData(); } catch { return Response.json({ error: "Invalid form." }, { status: 400 }); }

  if (clean(form.get("website"), 50)) return Response.json({ ok: true }); // honeypot: pretend success

  const name = clean(form.get("name"), 60);
  const district = clean(form.get("district"), 60);
  const laptop = clean(form.get("laptop"), 100);
  const phone = clean(form.get("phone"), 20).replace(/[^\d+]/g, "");
  const message = clean(form.get("message"), 400);
  const rating = Number(form.get("rating"));
  const photo = form.get("photo");

  if (!name || !district || !laptop) return Response.json({ error: "Please fill in your name, district and laptop." }, { status: 400 });
  if (!/^(\+?88)?01\d{9}$/.test(phone)) return Response.json({ error: "Please enter a valid mobile number." }, { status: 400 });
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return Response.json({ error: "Please choose a rating." }, { status: 400 });
  if (!(photo instanceof File) || photo.size === 0) return Response.json({ error: "Please attach your photo." }, { status: 400 });
  const ext = TYPES[photo.type];
  if (!ext) return Response.json({ error: "Photo must be JPG, PNG or WebP." }, { status: 400 });
  if (photo.size > MAX_PHOTO) return Response.json({ error: "Photo must be under 5 MB." }, { status: 400 });

  const id = `${new Date().toISOString().slice(0, 10)}-${randomUUID().slice(0, 8)}`;
  await mkdir(DIR, { recursive: true });
  await writeFile(path.join(DIR, `${id}.${ext}`), Buffer.from(await photo.arrayBuffer()));
  await writeFile(path.join(DIR, `${id}.json`), JSON.stringify({ id, status: "pending", submittedAt: new Date().toISOString(), name, district, laptop, phone, rating, message, photo: `${id}.${ext}` }, null, 2));

  hits.set(ip, [...recent, now]);
  return Response.json({ ok: true });
}
