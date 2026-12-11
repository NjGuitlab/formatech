import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { dollars } from "@/lib/taxes";
import { listerCommandes } from "@/lib/admin";
import { exigerAdmin } from "@/lib/utilisateur-courant";
import { pageSchema } from "@/lib/validation/parametres";
import { BadgeStatut } from "../../badge-statut";

const dateMontreal = (d: Date) =>
  d.toLocaleString("fr-CA", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "America/Toronto",
  });

export default function PageAdminCommandes({
  searchParams,
}: PageProps<"/admin/commandes">) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
        Administration · Commandes
      </h1>
      <nav
        aria-label="Administration"
        className="mt-6 flex gap-6 overflow-x-auto border-b border-zinc-200"
      >
        <Link
          href="/admin/commandes"
          aria-current="page"
          className="-mb-px whitespace-nowrap border-b-2 border-indigo-700 px-1 pb-3 text-sm font-semibold text-indigo-700"
        >
          Commandes
        </Link>
        <Link
          href="/admin/produits"
          className="-mb-px whitespace-nowrap border-b-2 border-transparent px-1 pb-3 text-sm font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 motion-reduce:transition-none"
        >
          Produits
        </Link>
      </nav>
      <Suspense
        fallback={<p className="mt-8 text-sm text-zinc-600">Chargement…</p>}
      >
        <TableauCommandes searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function TableauCommandes({
  searchParams,
}: {
  searchParams: PageProps<"/admin/commandes">["searchParams"];
}) {
  await connection();
  await exigerAdmin(); // contrôle SUR LE SERVEUR : un client est redirigé vers /acces-refuse

  const page = pageSchema.parse((await searchParams).page); // ?page= validé (1 par défaut)
  const { commandes, pages } = await listerCommandes(prisma, page);

  if (commandes.length === 0)
    return (
      <div className="mt-8 rounded-xl border border-zinc-200 bg-white p-6 py-12 text-center shadow-sm">
        <p className="text-zinc-600">Aucune commande.</p>
      </div>
    );

  return (
    <div className="mt-8 space-y-4">
      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm">
        <table className="min-w-full text-sm">
          <caption className="sr-only">Liste des commandes</caption>
          <thead className="bg-zinc-50 text-left text-xs font-semibold uppercase tracking-wide text-zinc-600">
            <tr>
              <th scope="col" className="whitespace-nowrap px-4 py-3">Date</th>
              <th scope="col" className="whitespace-nowrap px-4 py-3">Client</th>
              <th scope="col" className="whitespace-nowrap px-4 py-3 text-right">Lignes</th>
              <th scope="col" className="whitespace-nowrap px-4 py-3 text-right">Total</th>
              <th scope="col" className="whitespace-nowrap px-4 py-3">Statut de paiement</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200">
            {commandes.map((c) => (
              <tr key={c.id} className="even:bg-zinc-50">
                <td className="whitespace-nowrap px-4 py-3 text-zinc-700 tabular-nums">
                  {dateMontreal(c.createdAt)}
                </td>
                <td className="px-4 py-3 text-zinc-900">{c.user.email}</td>
                <td className="px-4 py-3 text-right text-zinc-700 tabular-nums">
                  {c._count.items}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right font-medium text-zinc-900 tabular-nums">
                  {dollars(c.totalCents)}
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  <BadgeStatut statut={c.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <nav
        aria-label="Pages"
        className="grid grid-cols-3 items-center gap-3 text-sm"
      >
        <div>
          {page > 1 && (
            <Link
              href={`/admin/commandes?page=${page - 1}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 shadow-sm transition-colors hover:bg-zinc-50 motion-reduce:transition-none"
            >
              Précédente
            </Link>
          )}
        </div>
        <span className="text-center text-zinc-600 tabular-nums">
          Page {page} sur {pages}
        </span>
        <div className="text-right">
          {page < pages && (
            <Link
              href={`/admin/commandes?page=${page + 1}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 shadow-sm transition-colors hover:bg-zinc-50 motion-reduce:transition-none"
            >
              Suivante
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
