import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Tiqbooks - Get a Quote in Ghanaian Cedis",
  description: "Contact Tiqbooks for expert accounting, tax, and RGD services in Ghana. Get a personalized quote in GHS (₵) for your business needs.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
