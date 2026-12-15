import { Suspense } from "react";
import AuthPage from "@/components/account/AuthPage";

export const metadata = { title: "Login" };
export default function Page() { return <Suspense><AuthPage mode="login" /></Suspense>; }
