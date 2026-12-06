import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { dollars } from "@/lib/taxes";
import { listerCommandes } from "@/lib/admin";
import { exigerAdmin } from "@/lib/utilisateur-courant";
import { pageSchema } from "@/lib/validation/parametres";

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
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-3xl font-semibold">Administration · Commandes</h1>
      <nav aria-label="Administration" className="mt-2 flex gap-4">
        <Link href="/admin/commandes" className="underline">
          Commandes
        </Link>
        <Link href="/admin/produits" className="underline">
          Produits
        </Link>
      </nav>
      <Suspense fallback={<p className="mt-6">Chargement…</p>}>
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

  if (commandes.length === 0) return <p className="mt-6">Aucune commande.</p>;

  return (
    <>
      <table className="mt-6 w-full border bg-white text-sm">
        <caption className="sr-only">Liste des commandes</caption>
        <thead className="bg-zinc-100 text-left">
          <tr>
            <th className="p-2">Date</th>
            <th>Client</th>
            <th>Lignes</th>
            <th className="text-right">Total</th>
            <th className="p-2">Statut de paiement</th>
          </tr>
        </thead>
        <tbody>
          {commandes.map((c) => (
            <tr key={c.id} className="border-t">
              <td className="p-2">{dateMontreal(c.createdAt)}</td>
              <td>{c.user.email}</td>
              <td>{c._count.items}</td>
              <td className="text-right">{dollars(c.totalCents)}</td>
              <td className="p-2 font-medium">{c.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-sm">
        Page {page} sur {pages}
      </p>
    </>
  );
}
