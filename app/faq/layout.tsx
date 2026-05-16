import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Tiqbooks - Ghana Accounting Services",
  description: "Common questions about Tiqbooks accounting services, GRA compliance, RGD filings, SSNIT, and tax services in Ghana.",
};

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
