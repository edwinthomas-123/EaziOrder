import type { Metadata } from "next";
import "./globals.css";
import { GlobalShopDock } from "@/components/GlobalShopDock";

export const metadata: Metadata = {
  title: "EaziOrder — Interactive Food Builders, 3-Pack Bundles & UI Kit",
  description: "EaziBusiness Ecosystem • Crust, Carte, Good Food, CASCON & 7 UI States",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#E3EBF0] text-[#0B5374] antialiased">{children}
        <GlobalShopDock /></body>
    </html>
  );
}
