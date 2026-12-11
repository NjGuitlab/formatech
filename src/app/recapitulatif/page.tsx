import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { dollars } from "@/lib/taxes";
import { lirePanier } from "@/lib/panier";
import { utilisateurCourant } from "@/lib/utilisateur-courant";
import { BoutonPayer } from "./bouton-payer";

export default function PageRecapitulatif() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Récapitulatif de la commande
        </h1>
      </header>
      <Suspense
        fallback={<p className="mt-8 text-sm text-zinc-600">Calcul du total…</p>}
      >
        <Recapitulatif />
      </Suspense>
    </main>
  );
}

async function Recapitulatif() {
  await connection();
  const utilisateur = await utilisateurCourant();

  // Prix relus en base et taxes calculées SUR LE SERVEUR (A5, A6)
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
      {/* Articles de la commande */}
      <section
        aria-labelledby="titre-produits"
        className="rounded-xl border border-zinc-200 bg-white shadow-sm"
      >
        <h2 id="titre-produits" className="sr-only">
          Produits de la commande
        </h2>
        <ul className="divide-y divide-zinc-200">
          {lignes.map((l) => (
            <li key={l.productId} className="flex items-center gap-4 p-4 sm:p-5">
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-zinc-900 sm:whitespace-normal">
                  {l.nom}
                </p>
                <p className="mt-0.5 text-sm text-zinc-600 tabular-nums">
                  {dollars(l.prixUnitaireCents)} × {l.quantite}
                </p>
              </div>
              <p className="shrink-0 text-right font-semibold text-zinc-900 tabular-nums">
                {dollars(l.sousTotalCents)}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Résumé et paiement */}
      <section
        aria-label="Détail du montant"
        className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm lg:sticky lg:top-24"
      >
        <h2 className="text-lg font-semibold text-zinc-900">Total à payer</h2>
        <dl className="mt-4 space-y-2 text-sm text-zinc-600 tabular-nums">
          <div className="flex justify-between gap-4">
            <dt>Sous-total</dt>
            <dd>{dollars(totaux.sousTotalCents)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>TPS (5 %)</dt>
            <dd>{dollars(totaux.tpsCents)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>TVQ (9,975 %)</dt>
            <dd>{dollars(totaux.tvqCents)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-t border-zinc-200 pt-3">
            <dt className="text-base font-semibold text-zinc-900">Total</dt>
            <dd className="text-2xl font-bold text-zinc-900">
              {dollars(totaux.totalCents)}
            </dd>
          </div>
        </dl>

        {toutDisponible
          ? <BoutonPayer />
          : (
            <p
              role="alert"
              className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              Un produit n’est plus disponible : retournez au panier.
            </p>
          )}
        <p className="mt-3 text-center text-xs text-zinc-500">
          Paiement sécurisé par Stripe. Vos places sont réservées 30 minutes.
        </p>
        <p className="mt-1 text-center text-xs text-zinc-500">
          Aucuns frais supplémentaires ne seront ajoutés au paiement.
        </p>
        <p className="mt-4 text-center">
          <Link
            href="/panier"
            className="text-sm font-medium text-indigo-700 underline-offset-4 hover:underline"
          >
            <span aria-hidden="true">← </span>Modifier mon panier
          </Link>
        </p>
      </section>
    </div>
  );
}