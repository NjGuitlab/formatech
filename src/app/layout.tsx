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
      <body className="flex min-h-screen flex-col bg-zinc-50 text-zinc-900 antialiased">
        <Suspense
          fallback={
            <header className="sticky top-0 z-40 h-16 border-b border-zinc-200 bg-white/90 backdrop-blur" />
          }
        >
          <EnTete />
        </Suspense>
        <div className="flex-1">{children}</div>
        <footer className="mt-16 border-t border-zinc-200 bg-white">
          <div className="mx-auto w-full max-w-6xl px-4 py-6 text-center text-sm text-zinc-600 sm:px-6 lg:px-8">
            FormaTech · Projet étudiant · Paiements en mode test seulement
          </div>
        </footer>
      </body>
    </html>
  );
}
