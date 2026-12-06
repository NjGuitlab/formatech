import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { dollars } from "@/lib/taxes";
import { lirePanier } from "@/lib/panier";
import { utilisateurCourant } from "@/lib/utilisateur-courant";
import { LignePanier } from "./ligne-panier";

// ------------------------- Page du panier ----------------------------------//
// Partie fixe ; la lecture de la base est dans le <Suspense> (cacheComponents)
export default function PagePanier() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-3xl font-semibold">Mon panier</h1>
      <Suspense fallback={<p className="mt-6">Chargement du panier…</p>}>
        <ContenuPanier />
      </Suspense>
    </main>
  );
}

// ---------------------- Contenu du panier (serveur) ------------------------//
async function ContenuPanier() {
  await connection();
  const utilisateur = await utilisateurCourant();
  const { lignes, totaux, toutDisponible } = await lirePanier(prisma, utilisateur.id);

  if (lignes.length === 0) {
    return (
      <p className="mt-6">
        Votre panier est vide.{" "}
        <Link href="/catalogue" className="underline">
          Voir le catalogue
        </Link>
      </p>
    );
  }

  return (
    <>
      <ul className="mt-6 space-y-3">
        {lignes.map((l) => (
          <LignePanier
            key={l.productId}
            ligne={{
              productId: l.productId,
              nom: l.nom,
              quantite: l.quantite,
              quantiteMax: l.quantiteMax,
              prixUnitaire: dollars(l.prixUnitaireCents), // formaté SUR LE SERVEUR
              sousTotal: dollars(l.sousTotalCents),
              disponible: l.disponible,
            }}
          />
        ))}
      </ul>

      <p className="mt-6 text-right text-lg">
        Sous-total : <strong>{dollars(totaux.sousTotalCents)}</strong>
      </p>

      {toutDisponible ? (
        <Link
          href="/recapitulatif"
          className="mt-4 block rounded bg-zinc-900 px-4 py-2 text-center text-white"
        >
          Voir le récapitulatif
        </Link>
      ) : (
        <p role="alert" className="mt-4 text-red-700">
          Retirez les produits indisponibles pour continuer.
        </p>
      )}
    </>
  );
}