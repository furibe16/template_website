import "./globals.css";
import type { Metadata } from "next";
import CookieConsent from "@/components/layout/CookieConsent";

export const metadata: Metadata = {
  title: "Next.js Template",
  description: "Minimal Next.js template with Tailwind and i18n",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
