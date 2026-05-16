import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import StickyFooter from "@/components/StickyFooter";

const inter = Inter({ 
  subsets: ["latin"],
  display: "swap",
  fallback: ["system-ui", "arial"],
});

export const metadata: Metadata = {
  title: "Tiqbooks | Expert Accounting, Tax & RGD Services in Ghana",
  description: "Tiqbooks provides tech-driven accounting, tax, and RGD secretarial services for SMEs across Ghana. Expert bookkeeping, GRA compliance, and financial reporting.",
  icons: {
    icon: '/favicon.ico',
  },
  keywords: ["accounting Ghana", "tax services Ghana", "RGD compliance", "GRA filing", "bookkeeping Ghana", "payroll Ghana", "ICAG", "Draftworx", "QuickBooks Ghana"],
  openGraph: {
    title: "Tiqbooks | Expert Accounting, Tax & RGD Services in Ghana",
    description: "Tech-driven accounting, tax, and RGD secretarial services for SMEs across Ghana",
    type: "website",
    locale: "en_GH",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} pb-16 sm:pb-20`}>
        <Navbar />
        {children}
        <Footer />
        <CookieBanner />
        <StickyFooter />
      </body>
    </html>
  );
}
