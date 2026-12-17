import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteConfig } from "@/src/config/siteConfig";

export const metadata: Metadata = {
  title: `${siteConfig.dealershipName} | Quality Used Cars in Kigali`,
  description:
    "Browse inspected, ready-to-drive cars in Kigali. Transparent RWF pricing, financing support, and fast answers on WhatsApp.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F172A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
