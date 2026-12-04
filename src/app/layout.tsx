import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";


const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "Cartoon World â€“ Bengali, Hindi & English Cartoons for Kids", template: "%s | Cartoon World" },
  description: "Watch free Bengali, Hindi and English cartoons, kids stories, moral stories and funny 2D & 3D animation on Cartoon World.",
  openGraph: { siteName: "Cartoon World", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body><Header />{children}<Footer /></body>
    </html>
  );
}
