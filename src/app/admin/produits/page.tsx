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
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-3xl font-semibold">Administration · Produits</h1>
      <nav aria-label="Administration" className="mt-2 flex gap-4">
        <Link href="/admin/commandes" className="underline">
          Commandes
        </Link>
        <Link href="/admin/produits" className="underline">
          Produits
        </Link>
      </nav>
      <Suspense fallback={<p className="mt-6">Chargement…</p>}>
        <ListeProduitsAdmin />
      </Suspense>
    </main>
  );
}

async function ListeProduitsAdmin() {
  await connection();
  await exigerAdmin();
  const produits = await listerProduits(prisma);
  if (produits.length === 0) return <p className="mt-6">Aucun produit.</p>;

  return (
    <div className="mt-6 rounded-lg border bg-white px-4">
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
