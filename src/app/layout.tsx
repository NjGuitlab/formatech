import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { EnTete } from "./en-tete";

export const metadata: Metadata = {
  title: "FormaTech",
  description: "Préparation aux certifications en développment logiciel",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr-CA">
      <body className="min-h-screen bg-zinc-50 text-zinc-900">
        <Suspense fallback={<header className="h-14 border-b bg-white" />}>
          <EnTete />
        </Suspense>
        {children}
        <footer className="mt-16 border-t p-6 text-center text-sm text-zinc-500">
          FormaTech · Projet étudiant · Paiements en mode test seulement
        </footer>
      </body>
    </html>
  );
}
