import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resources & Tax Updates | Tiqbooks - Ghana Tax Information",
  description: "Stay updated with the latest Ghana tax regulations, GRA updates, and financial insights for businesses in Ghana.",
};

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
