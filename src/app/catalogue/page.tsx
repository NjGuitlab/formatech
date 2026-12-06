import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { calculerTaxes, dollars } from "@/lib/taxes";
import { listerProduitsActifs, NOMS_TYPES } from "@/lib/catalogue";
import { BoutonAjout } from "./bouton-ajout";

// La page qui montre le catalogue de produits disponibles
export default function PageCatalogue() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-3xl font-semibold">Catalogue</h1>
      <p className="mt-1 text-zinc-600">
        Examens blancs, quiz, conférences et mentorat. Prix en dollars
        canadiens.
      </p>
      <Suspense fallback={<p className="mt-6">Chargement du catalogue…</p>}>
        <ListeProduits />
      </Suspense>
    </main>
  );
}

async function ListeProduits() {
  await connection();
  const produits = await listerProduitsActifs(prisma);

  if (produits.length === 0)
    return <p className="mt-6">Aucun produit pour le moment.</p>;

  return (
    <ul className="mt-6 grid gap-4 sm:grid-cols-2">
      {produits.map((p) => (
        <li key={p.id} className="rounded-lg border bg-white p-4">
          <p className="text-sm text-zinc-500">{NOMS_TYPES[p.type]}</p>
          <h2 className="text-lg font-semibold">
            <Link href={`/catalogue/${p.slug}`} className="hover:underline">
              {p.name}
            </Link>
          </h2>
          {p.priceCents === 0 ? (
            <p className="mt-2 font-medium">Gratuit</p>
          ) : (
            <p className="mt-2">
              <span className="font-medium">{dollars(p.priceCents)}</span> avant
              taxes · {dollars(calculerTaxes(p.priceCents).totalCents)} taxes
              comprises
            </p>
          )}
          {p.isPremiumIncluded && (
            <p className="text-sm text-emerald-700">Inclus dans Premium</p>
          )}
          {p.conference?.maxParticipants != null && (
            <p className="text-sm">
              {p.disponibles > 0
                ? `${p.conference.maxParticipants - p.conference.seatsTaken} places restantes`
                : "Complet"}
            </p>
          )}
          {p.mentoringSlot && (
            <p className="text-sm">
              {p.disponibles > 0 ? "Créneau disponible" : "Créneau réservé"}
            </p>
          )}
          {p.priceCents > 0 && p.disponibles > 0 && (
            <BoutonAjout productId={p.id} quantiteMax={p.disponibles} />
          )}
        </li>
      ))}
    </ul>
  );
}
