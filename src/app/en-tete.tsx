import Link from "next/link";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { nombreArticles } from "@/lib/panier";
import { profilDemo, utilisateurCourant } from "@/lib/utilisateur-courant";
import { changerProfil } from "./profil-demo/actions";
import { LienNavigation } from "./lien-navigation";

// L'en tête gérérale pour notre produit de démonstration
export async function EnTete() {
  await connection();
  const utilisateur = await utilisateurCourant(); // En attendant d'implanter Clerk
  const profil = await profilDemo();
  const articles = await nombreArticles(prisma, utilisateur.id);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 px-4 sm:px-6 lg:px-8">
        {/* Ligne 1 sur mobile : logo à gauche, compte de démonstration à droite */}
        <div className="order-1 flex h-16 items-center">
          <Link
            href="/"
            className="rounded-md text-lg font-bold text-indigo-700 transition-colors hover:text-indigo-800 motion-reduce:transition-none"
          >
            FormaTech
          </Link>
        </div>

        {/* Ligne 2 sur mobile (défilable) ; au centre sur grand écran */}
        <nav
          aria-label="Navigation principale"
          className="order-3 -mx-1 flex w-full flex-nowrap items-center gap-1 overflow-x-auto px-1 pb-3 lg:order-2 lg:mx-0 lg:w-auto lg:flex-1 lg:px-0 lg:pb-0"
        >
          <LienNavigation href="/catalogue">Catalogue</LienNavigation>
          <LienNavigation href="/tarifs">Tarifs</LienNavigation>
          <LienNavigation href="/panier">
            Panier
            <span className="ml-1.5 inline-flex min-w-5 items-center justify-center rounded-full bg-indigo-700 px-1.5 py-0.5 text-xs font-semibold text-white tabular-nums">
              {articles}
            </span>
          </LienNavigation>
          <LienNavigation href="/compte">Mon compte</LienNavigation>
          {utilisateur.role === "ADMIN" && (
            <LienNavigation href="/admin/commandes">Administration</LienNavigation>
          )}
        </nav>

        {/* Démonstration seulement : choisir le compte du seed (le rôle est vérifié sur le serveur) */}
        <form
          action={changerProfil}
          className="order-2 flex items-center gap-2 text-sm lg:order-3"
        >
          <label
            htmlFor="profil"
            className="sr-only text-sm font-medium text-zinc-800 xl:not-sr-only"
          >
            Compte de démonstration
          </label>
          <select
            id="profil"
            name="profil"
            defaultValue={profil}
            className="block w-32 rounded-lg border border-zinc-300 bg-white px-2 py-1.5 text-sm text-zinc-900 shadow-sm focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/30 sm:w-auto"
          >
            <option value="client">Client (client@exemple.ca)</option>
            <option value="admin">Administrateur (admin@exemple.ca)</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-semibold text-zinc-900 shadow-sm transition-colors hover:bg-zinc-50 motion-reduce:transition-none"
          >
            Changer
          </button>
        </form>
      </div>
    </header>
  );
}
