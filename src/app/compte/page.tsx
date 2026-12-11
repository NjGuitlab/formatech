import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { dollars } from "@/lib/taxes";
import { commandesDeUtilisateur } from "@/lib/commandes";
import { utilisateurCourant } from "@/lib/utilisateur-courant";
import { idSchema } from "@/lib/validation/parametres";
import { BadgeStatut } from "../badge-statut";

const dateMontreal = (d: Date) =>
  d.toLocaleString("fr-CA", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Toronto" });

export default function PageCompte({ searchParams }: PageProps<"/compte">) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
        Mon compte
      </h1>
      <Suspense
        fallback={<p className="mt-10 text-sm text-zinc-600">Chargement…</p>}
      >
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
    <div className="mt-8 max-w-3xl space-y-8">
      {commandeCreee?.status === "PENDING" && commandeCreee.reservedUntil && (
        <p
          role="status"
          className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
        >
          Commande créée. Vos places sont réservées jusqu’à {dateMontreal(commandeCreee.reservedUntil)}.
        </p>
      )}

      <section>
        <h2 className="text-xl font-semibold text-zinc-900">Mes commandes</h2>
        {commandes.length === 0 ? (
          <div className="mt-4 rounded-xl border border-zinc-200 bg-white p-6 py-12 text-center shadow-sm">
            <p className="text-zinc-600">Vous n’avez encore passé aucune commande.</p>
          </div>
        ) : (
          <ul className="mt-4 space-y-4">
            {commandes.map((c) => (
              <li
                key={c.id}
                className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-zinc-900">
                    Commande du {dateMontreal(c.createdAt)}
                  </h3>
                  <BadgeStatut statut={c.status} />
                </div>
                <ul className="mt-4 divide-y divide-zinc-100 text-sm">
                  {/* Nom et prix FIGÉS au moment de l'achat (RM-11) */}
                  {c.items.map((i) => (
                    <li key={i.id} className="flex items-start justify-between gap-4 py-2">
                      <span className="text-zinc-700">
                        {i.productName} × {i.quantity}
                      </span>
                      <span className="shrink-0 text-right text-zinc-900 tabular-nums">
                        {dollars(i.subtotalCents)}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 flex items-baseline justify-between gap-4 border-t border-zinc-200 pt-3 text-sm text-zinc-600">
                  <span>Total payé ou à payer :</span>
                  <strong className="text-base font-bold text-zinc-900 tabular-nums">
                    {dollars(c.totalCents)}
                  </strong>
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}