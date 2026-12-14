import type { Metadata } from "next";
import { Suspense } from "react";
import { BundleCreator } from "@/components/bundles/BundleCreator";

export const metadata: Metadata = { title: "Create your own bundle — Northern IT", description: "Build a 2, 3 or 4 product bundle, save up to 8% and choose free gifts." };
export default function Page() { return <Suspense fallback={<div className="wrap py-24 text-center text-mute">Loading…</div>}><BundleCreator /></Suspense>; }
