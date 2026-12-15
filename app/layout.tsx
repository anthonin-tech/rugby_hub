import { Suspense } from "react";
import type { Metadata } from "next";
import { Barlow_Condensed, DM_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-barlow",
});

export const metadata: Metadata = {
  title: "Rugby Hub",
  description: "L'actualité, les scores et le classement du rugby, saison par saison.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${dmSans.variable} ${barlow.variable}`}>
      <body className="min-h-screen antialiased">
        {/* Suspense : la navbar lit l'URL courante, connue seulement à la requête sur les routes dynamiques */}
        <Suspense fallback={<header className="h-[75px] bg-navy" />}>
          <Navbar />
        </Suspense>
        <main>{children}</main>
      </body>
    </html>
  );
}
