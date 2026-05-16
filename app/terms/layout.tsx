import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Tiqbooks - Service Terms & Conditions",
  description: "Tiqbooks Terms of Service. Read our terms and conditions for accounting, tax, and compliance services in Ghana.",
};

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
