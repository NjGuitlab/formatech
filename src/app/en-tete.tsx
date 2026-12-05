import Link from "next/link";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { nombreArticles } from "@/lib/panier";
import { profilDemo, utilisateurCourant } from "@/lib/utilisateur-courant";
import { changerProfil } from "./profil-demo/actions";

// L'en tête gérérale pour notre produit de démonstration
export async function EnTete() {
  await connection();
  const utilisateur = await utilisateurCourant(); // En attendant d'implanter Clerk
  const profil = await profilDemo();
  const articles = await nombreArticles(prisma, utilisateur.id);

  return (
    <header className="flex flex-wrap items-center gap-6 border-b bg-white px-6 py-3">
      <Link href="/" className="text-lg font-bold">
        FormaTech
      </Link>
      <nav aria-label="Navigation principale" className="flex gap-4">
        <Link href="/catalogue">Catalogue</Link>
        <Link href="/tarifs">Tarifs</Link>
        <Link href="/panier">Panier ({articles})</Link>
        <Link href="/compte">Mon compte</Link>
        {utilisateur.role === "ADMIN" && (
          <Link href="/admin/commandes">Administration</Link>
        )}
      </nav>

      {/* Démonstration seulement : choisir le compte du seed (le rôle est vérifié sur le serveur) */}
      <form
        action={changerProfil}
        className="ml-auto flex items-center gap-2 text-sm"
      >
        <label htmlFor="profil">Compte de démonstration</label>
        <select
          id="profil"
          name="profil"
          defaultValue={profil}
          className="rounded border px-2 py-1"
        >
          <option value="client">Client (client@exemple.ca)</option>
          <option value="admin">Administrateur (admin@exemple.ca)</option>
        </select>
        <button type="submit" className="rounded border px-2 py-1">
          Changer
        </button>
      </form>
    </header>
  );
}
