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
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-semibold">Récapitulatif de la commande</h1>
      <Suspense fallback={<p className="mt-6">Calcul du total…</p>}>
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
      <p className="mt-6">
        Votre panier est vide. <Link href="/catalogue" className="underline">Voir le catalogue</Link>
      </p>
    );
  }

  return (
    <section aria-label="Détail du montant" className="mt-6 rounded-lg border bg-white p-6">
      <table className="w-full">
        <caption className="sr-only">Produits de la commande</caption>
        <thead>
          <tr className="border-b text-left">
            <th>Produit</th>
            <th className="text-right">Qté</th>
            <th className="text-right">Montant</th>
          </tr>
        </thead>
        <tbody>
          {lignes.map((l) => (
            <tr key={l.productId} className="border-b">
              <td className="py-2">{l.nom}</td>
              <td className="text-right">{l.quantite}</td>
              <td className="text-right">{dollars(l.sousTotalCents)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={2} className="pt-3">Sous-total</td>
            <td className="pt-3 text-right">{dollars(totaux.sousTotalCents)}</td>
          </tr>
          <tr>
            <td colSpan={2}>TPS (5 %)</td>
            <td className="text-right">{dollars(totaux.tpsCents)}</td>
          </tr>
          <tr>
            <td colSpan={2}>TVQ (9,975 %)</td>
            <td className="text-right">{dollars(totaux.tvqCents)}</td>
          </tr>
          <tr className="text-lg font-semibold">
            <td colSpan={2} className="pt-2">Total</td>
            <td className="pt-2 text-right">{dollars(totaux.totalCents)}</td>
          </tr>
        </tfoot>
      </table>

      {toutDisponible
        ? <BoutonPayer />
        : <p role="alert" className="mt-4 text-red-700">Un produit n&apos;est plus disponible : retournez au panier.</p>}
      <p className="mt-3 text-sm text-zinc-500">Aucuns frais supplémentaires ne seront ajoutés au paiement.</p>
    </section>
  );
}