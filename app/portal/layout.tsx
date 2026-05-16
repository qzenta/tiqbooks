import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Portal | Tiqbooks - Secure Access",
  description: "Secure client portal access to your financial documents and reports. Coming soon.",
};

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
