import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { AuthProvider } from "@/lib/auth";
import { Header } from "@/components/Header";
import { ScrollToTop } from "@/components/ScrollToTop";
import { MobileNav } from "@/components/MobileNav";
import { CartDrawer, CompareBar, Footer, Toast } from "@/components/Chrome";

export const metadata: Metadata = {
  title: { default: "Northern IT — Laptops & accessories in Tangail", template: "%s · Northern IT" },
  description: "Genuine laptops with official warranty, EMI and nationwide delivery from Northern IT, Tangail.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
        <AuthProvider>
          <ScrollToTop />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <MobileNav />
          <CartDrawer />
          <CompareBar />
          <Toast />
        </AuthProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
