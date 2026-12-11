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
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Mon panier
        </h1>
      </header>
      <Suspense
        fallback={
          <p className="mt-10 text-sm text-zinc-600">Chargement du panier…</p>
        }
      >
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
      <div className="mt-8 rounded-xl border border-zinc-200 bg-white p-6 py-12 text-center shadow-sm">
        <p className="text-zinc-600">Votre panier est vide.</p>
        <Link
          href="/catalogue"
          className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 shadow-sm transition-colors hover:bg-zinc-50 motion-reduce:transition-none"
        >
          Voir le catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_22rem]">
      <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
        <ul className="divide-y divide-zinc-200">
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
      </div>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
        <h2 className="text-lg font-semibold text-zinc-900">Résumé</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex items-baseline justify-between gap-4 border-t border-zinc-200 pt-3">
            <dt className="text-base font-medium text-zinc-900">Sous-total</dt>
            <dd className="text-xl font-bold text-zinc-900 tabular-nums">
              {dollars(totaux.sousTotalCents)}
            </dd>
          </div>
        </dl>
        <p className="mt-2 text-xs text-zinc-500">
          TPS et TVQ calculées à l’étape suivante.
        </p>

        {toutDisponible ? (
          <Link
            href="/recapitulatif"
            className="mt-6 flex w-full items-center justify-center rounded-lg bg-indigo-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-800 motion-reduce:transition-none"
          >
            Voir le récapitulatif
          </Link>
        ) : (
          <p
            role="alert"
            className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            Retirez les produits indisponibles pour continuer.
          </p>
        )}
        <Link
          href="/catalogue"
          className="mt-3 block text-center text-sm font-medium text-indigo-700 underline-offset-4 hover:underline"
        >
          Continuer mes achats
        </Link>
      </section>
    </div>
  );
}