import { Suspense } from "react";
import { Finder } from "@/components/Finder";
export const metadata = { title: "Laptop Finder" };
export default function Page() { return <Suspense><Finder /></Suspense>; }
