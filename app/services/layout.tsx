import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Tiqbooks - Accounting, Tax & RGD Services in Ghana",
  description: "Comprehensive accounting services including bookkeeping, tax compliance, RGD filings, payroll management, and financial advisory for Ghanaian businesses.",
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
