import type { Metadata } from "next";
import { BundlesView } from "@/components/bundles/BundlesView";

export const metadata: Metadata = { title: "Combo deals & bundles — Northern IT", description: "Laptops bundled with the accessories you need, at a lower price. Or build your own bundle." };
export default function Page() { return <BundlesView />; }
