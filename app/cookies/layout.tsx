import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy | Tiqbooks - Cookie Usage & Preferences",
  description: "Tiqbooks Cookie Policy. Learn about how we use cookies on our website and manage your cookie preferences.",
};

export default function CookiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
