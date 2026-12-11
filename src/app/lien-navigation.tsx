"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Lien de la barre de navigation : mis en évidence quand il correspond à la page courante
export function LienNavigation({ href, children }: { href: string; children: React.ReactNode }) {
  const chemin = usePathname();
  // L'accueil n'est actif que sur "/" exactement
  const actif = href === "/" ? chemin === "/" : chemin.startsWith(href);
  return (
    <Link
      href={href}
      aria-current={actif ? "page" : undefined}
      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors motion-reduce:transition-none ${
        actif ? "bg-indigo-50 text-indigo-700" : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
      }`}
    >
      {children}
    </Link>
  );
}
