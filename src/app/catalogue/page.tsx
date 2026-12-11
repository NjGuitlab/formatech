import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { calculerTaxes, dollars } from "@/lib/taxes";
import { listerProduitsActifs, NOMS_TYPES } from "@/lib/catalogue";
import { BoutonAjout } from "./bouton-ajout";

// Date et heure de Montréal, pour les conférences et les créneaux de mentorat (affichage seulement)
const dateMontreal = (d: Date) =>
  d.toLocaleString("fr-CA", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "America/Toronto",
  });

// La page qui montre le catalogue de produits disponibles
export default function PageCatalogue() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700">
          Préparez votre certification
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Catalogue
        </h1>
        <p className="mt-2 text-base leading-relaxed text-zinc-600 sm:text-lg">
          Examens blancs, quiz thématiques, conférences et mentorat individuel,
          à acheter à l’unité. Tous les prix sont en dollars canadiens ; le
          montant taxes comprises (TPS et TVQ) est indiqué sur chaque carte.
        </p>
      </header>

      <div className="mt-6 flex flex-col gap-3 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm text-indigo-900 sm:flex-row sm:items-center sm:justify-between">
        <p>
          Les produits marqués <strong>Inclus dans Premium</strong> sont
          accessibles avec l’abonnement mensuel.
        </p>
        <Link
          href="/tarifs"
          className="shrink-0 font-semibold text-indigo-700 underline-offset-4 hover:underline"
        >
          Voir les tarifs <span aria-hidden="true">→</span>
        </Link>
      </div>
      <Suspense
        fallback={
          <p className="mt-10 text-sm text-zinc-600">
            Chargement du catalogue…
          </p>
        }
      >
        <ListeProduits />
      </Suspense>
    </main>
  );
}

async function ListeProduits() {
  await connection();
  const produits = await listerProduitsActifs(prisma);

  if (produits.length === 0)
    return (
      <div className="mt-10 rounded-xl border border-zinc-200 bg-white p-6 py-12 text-center shadow-sm">
        <p className="text-zinc-600">Aucun produit pour le moment.</p>
      </div>
    );

  return (
    <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {produits.map((p) => (
        <li
          key={p.id}
          className="flex h-full flex-col rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-zinc-300 hover:shadow-md motion-reduce:transition-none"
        >
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
              {NOMS_TYPES[p.type]}
            </p>
            <h2 className="text-lg font-semibold text-zinc-900">
              <Link
                href={`/catalogue/${p.slug}`}
                className="underline-offset-4 hover:text-indigo-700 hover:underline"
              >
                {p.name}
              </Link>
            </h2>
            {p.description && (
              <p className="line-clamp-3 text-sm leading-relaxed text-zinc-600">
                {p.description}
              </p>
            )}
          </div>

          <div className="mt-4 space-y-3">
            {p.priceCents === 0 ? (
              <p>
                <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800 ring-1 ring-emerald-200 ring-inset">
                  Gratuit
                </span>
              </p>
            ) : (
              <div>
                <p className="text-zinc-600">
                  <span className="text-2xl font-bold text-zinc-900 tabular-nums">
                    {dollars(p.priceCents)}
                  </span>{" "}
                  <span className="text-sm">avant taxes</span>
                </p>
                <p className="text-sm text-zinc-600 tabular-nums">
                  {dollars(calculerTaxes(p.priceCents).totalCents)} taxes
                  comprises
                </p>
              </div>
            )}
            {p.isPremiumIncluded && (
              <p>
                <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-800 ring-1 ring-indigo-200 ring-inset">
                  Inclus dans Premium
                </span>
              </p>
            )}
            {p.conference?.maxParticipants != null && (
              <p className="text-sm text-zinc-600">
                {p.disponibles > 0 ? (
                  `${p.conference.maxParticipants - p.conference.seatsTaken} places restantes`
                ) : (
                  <span className="inline-flex items-center rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-800 ring-1 ring-red-200 ring-inset">
                    Complet
                  </span>
                )}
              </p>
            )}
            {p.mentoringSlot && (
              <p className="text-sm text-zinc-600">
                {p.disponibles > 0 ? "Créneau disponible" : "Créneau réservé"}
              </p>
            )}
            {p.conference && (
              <p className="text-sm text-zinc-600">
                {dateMontreal(p.conference.startsAt)} ·{" "}
                {p.conference.durationMinutes} min
              </p>
            )}
            {p.mentoringSlot && (
              <p className="text-sm text-zinc-600">
                {dateMontreal(p.mentoringSlot.startsAt)} ·{" "}
                {p.mentoringSlot.durationMinutes} min
              </p>
            )}
          </div>

          <div className="mt-auto space-y-3 pt-4">
            {p.priceCents > 0 && p.disponibles > 0 && (
              <BoutonAjout productId={p.id} quantiteMax={p.disponibles} />
            )}
            <div className="border-t border-zinc-200 pt-3">
              <Link
                href={`/catalogue/${p.slug}`}
                className="text-sm font-medium text-indigo-700 underline-offset-4 hover:underline"
              >
                Voir le détail <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
