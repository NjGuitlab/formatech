"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Styles d'affichage seulement : "principal" pour les liens de la barre, "admin" pour le lien Administration
const STYLES = {
  principal: {
    base: "px-2.5 py-2",
    actif: "bg-indigo-50 text-indigo-700",
    inactif: "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900",
  },
  admin: {
    base: "border px-3 py-1.5",
    actif: "border-indigo-700 bg-indigo-50 text-indigo-800",
    inactif: "border-indigo-200 text-indigo-700 hover:bg-indigo-50",
  },
} as const;

// Lien de la barre de navigation : mis en évidence quand il correspond à la page courante
export function LienNavigation({
  href,
  children,
  variante = "principal",
  prefixeActif,
}: {
  href: string;
  children: React.ReactNode;
  variante?: keyof typeof STYLES;
  // Préfixe d'adresse qui rend le lien actif (ex. "/admin"), si différent de href
  prefixeActif?: string;
}) {
  const chemin = usePathname();
  // L'accueil n'est actif que sur "/" exactement
  const actif = href === "/" ? chemin === "/" : chemin.startsWith(prefixeActif ?? href);
  const s = STYLES[variante];
  return (
    <Link
      href={href}
      aria-current={actif ? "page" : undefined}
      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-md text-sm font-medium transition-colors motion-reduce:transition-none ${s.base} ${
        actif ? s.actif : s.inactif
      }`}
    >
      {children}
    </Link>
  );
}
