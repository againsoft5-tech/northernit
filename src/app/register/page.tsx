import { Suspense } from "react";
import AuthPage from "@/components/account/AuthPage";

export const metadata = { title: "Create an account" };
export default function Page() { return <Suspense><AuthPage mode="register" /></Suspense>; }
