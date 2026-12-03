import type { Metadata } from "next";
import "./globals.css";
import NavigationTabs from "@/components/NavigationTabs";

export const metadata: Metadata = {
  title: "CleanBNB Intelligence — Pilotage Conciergerie",
  description: "Veille réglementaire et simulateur de rentabilité Hauts-de-France",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-[#FAF7F2] text-[#2B2218] antialiased">
        <NavigationTabs />
        <main className="mx-auto max-w-7xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
