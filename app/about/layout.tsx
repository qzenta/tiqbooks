import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Tiqbooks - Precision Accounting for Ghana",
  description: "Learn about Tiqbooks' commitment to Ghana's business growth. Expert accounting services powered by Draftworx, QuickBooks, and Sage.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
