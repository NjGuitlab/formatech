import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { listerProduits } from "@/lib/admin";
import { exigerAdmin } from "@/lib/utilisateur-courant";
import { FormulaireProduit } from "./formulaire-produit";

// 4599 -> "45,99" pour le champ du formulaire
const centsEnTexte = (cents: number) =>
  `${Math.floor(cents / 100)},${String(cents % 100).padStart(2, "0")}`;

export default function PageAdminProduits() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
        Administration · Produits
      </h1>
      <nav
        aria-label="Administration"
        className="mt-6 flex gap-6 overflow-x-auto border-b border-zinc-200"
      >
        <Link
          href="/admin/commandes"
          className="-mb-px whitespace-nowrap border-b-2 border-transparent px-1 pb-3 text-sm font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 motion-reduce:transition-none"
        >
          Commandes
        </Link>
        <Link
          href="/admin/produits"
          aria-current="page"
          className="-mb-px whitespace-nowrap border-b-2 border-indigo-700 px-1 pb-3 text-sm font-semibold text-indigo-700"
        >
          Produits
        </Link>
      </nav>
      <Suspense
        fallback={<p className="mt-8 text-sm text-zinc-600">Chargement…</p>}
      >
        <ListeProduitsAdmin />
      </Suspense>
    </main>
  );
}

async function ListeProduitsAdmin() {
  await connection();
  await exigerAdmin();
  const produits = await listerProduits(prisma);
  if (produits.length === 0)
    return (
      <div className="mt-8 rounded-xl border border-zinc-200 bg-white p-6 py-12 text-center shadow-sm">
        <p className="text-zinc-600">Aucun produit.</p>
      </div>
    );

  return (
    <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
      {produits.map((p) => (
        <FormulaireProduit
          key={p.id}
          produit={{
            id: p.id,
            nom: `${p.name} (${p.type})`,
            prix: centsEnTexte(p.priceCents),
            statut: p.status,
          }}
        />
      ))}
    </div>
  );
}
