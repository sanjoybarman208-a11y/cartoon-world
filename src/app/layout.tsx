import type { Metadata } from "next";
import { Baloo_2, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const display = Baloo_2({ subsets: ["latin", "devanagari"], variable: "--font-display", weight: ["600", "800"] });
const body = Hind_Siliguri({ subsets: ["latin", "bengali"], variable: "--font-body", weight: ["400", "600", "700"] });

const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "Cartoon World – Bengali, Hindi & English Cartoons for Kids", template: "%s | Cartoon World" },
  description: "Watch free Bengali, Hindi and English cartoons, kids stories, moral stories and funny 2D & 3D animation on Cartoon World.",
  openGraph: { siteName: "Cartoon World", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body><Header />{children}<Footer /></body>
    </html>
  );
}
