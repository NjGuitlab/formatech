import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { dollars } from "@/lib/taxes";
import { commandesDeUtilisateur } from "@/lib/commandes";
import { utilisateurCourant } from "@/lib/utilisateur-courant";
import { idSchema } from "@/lib/validation/parametres";

const STATUTS: Record<string, string> = {
  PENDING: "En attente de paiement",
  PAID: "Payée",
  FAILED: "Échouée",
  CANCELLED: "Annulée",
  PARTIALLY_REFUNDED: "Remboursée en partie",
  REFUNDED: "Remboursée",
};

const dateMontreal = (d: Date) =>
  d.toLocaleString("fr-CA", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Toronto" });

export default function PageCompte({ searchParams }: PageProps<"/compte">) {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-3xl font-semibold">Mon compte</h1>
      <Suspense fallback={<p className="mt-6">Chargement…</p>}>
        <MesCommandes searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function MesCommandes({ searchParams }: { searchParams: PageProps<"/compte">["searchParams"] }) {
  await connection();
  const utilisateur = await utilisateurCourant();
  const commandes = await commandesDeUtilisateur(prisma, utilisateur.id); // RM-12

  const { commande } = await searchParams;
  const nouvelle = idSchema.safeParse(commande);
  const commandeCreee = nouvelle.success ? commandes.find((c) => c.id === nouvelle.data) : undefined;

  return (
    <>
      {commandeCreee?.status === "PENDING" && commandeCreee.reservedUntil && (
        <p role="status" className="mt-4 rounded border border-amber-300 bg-amber-50 p-3">
          Commande créée. Vos places sont réservées jusqu&apos;à {dateMontreal(commandeCreee.reservedUntil)}.
        </p>
      )}

      <h2 className="mt-6 text-xl font-semibold">Mes commandes</h2>
      {commandes.length === 0 ? (
        <p className="mt-2">Vous n&apos;avez encore passé aucune commande.</p>
      ) : (
        <ul className="mt-2 space-y-3">
          {commandes.map((c) => (
            <li key={c.id} className="rounded-lg border bg-white p-4">
              <p className="font-medium">
                Commande du {dateMontreal(c.createdAt)} · {STATUTS[c.status]}
              </p>
              <ul className="ml-5 list-disc text-sm">
                {/* Nom et prix FIGÉS au moment de l'achat (RM-11) */}
                {c.items.map((i) => (
                  <li key={i.id}>
                    {i.productName} × {i.quantity} · {dollars(i.subtotalCents)}
                  </li>
                ))}
              </ul>
              <p className="mt-1 text-sm">
                Total payé ou à payer : <strong>{dollars(c.totalCents)}</strong>
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}