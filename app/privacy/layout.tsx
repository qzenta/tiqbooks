import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Tiqbooks - Data Protection & Privacy",
  description: "Tiqbooks Privacy Policy. Learn how we protect your data in compliance with the Ghana Data Protection Act and ICAG standards.",
};

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
