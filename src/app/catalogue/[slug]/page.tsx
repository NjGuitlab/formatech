import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { calculerTaxes, dollars } from "@/lib/taxes";
import { trouverProduitActif, NOMS_TYPES } from "@/lib/catalogue";
import { slugSchema } from "@/lib/validation/parametres";

// ----------------------- Page de détail d'un produit -----------------------//
// Partie fixe ; la lecture de la base est dans le <Suspense> (cacheComponents)
export default function PageProduit({ params }: PageProps<"/catalogue/[slug]">) {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <Suspense fallback={<p>Chargement…</p>}>
        <FicheProduit params={params} />
      </Suspense>
    </main>
  );
}

// ------------------- Fiche du produit (lue sur le serveur) -----------------//
async function FicheProduit({ params }: { params: PageProps<"/catalogue/[slug]">["params"] }) {
  await connection();
  const { slug } = await params;

  // Le paramètre d'URL est validé AVANT la requête : une valeur invalide donne 404, jamais 500
  const verification = slugSchema.safeParse(slug);
  if (!verification.success) notFound();

  // Brouillon, retiré ou inexistant : 404
  const p = await trouverProduitActif(prisma, verification.data);
  if (!p) notFound();

  // Prix relu en base et taxes calculées SUR LE SERVEUR
  const totaux = calculerTaxes(p.priceCents);

  return (
    <article>
      <p className="text-sm text-zinc-500">{NOMS_TYPES[p.type]}</p>
      <h1 className="text-3xl font-semibold">{p.name}</h1>
      <p className="mt-3">{p.description}</p>

      {/* ------------------- Détail du prix avec les taxes ------------------- */}
      {p.priceCents === 0 ? (
        <p className="mt-4 text-lg font-medium">Gratuit</p>
      ) : (
        <dl className="mt-4 grid w-fit grid-cols-[auto_auto] gap-x-6 gap-y-1">
          <dt>Prix avant taxes</dt>
          <dd className="text-right">{dollars(totaux.sousTotalCents)}</dd>
          <dt>TPS (5 %)</dt>
          <dd className="text-right">{dollars(totaux.tpsCents)}</dd>
          <dt>TVQ (9,975 %)</dt>
          <dd className="text-right">{dollars(totaux.tvqCents)}</dd>
          <dt className="font-semibold">Total</dt>
          <dd className="text-right font-semibold">{dollars(totaux.totalCents)}</dd>
        </dl>
      )}
    </article>
  );
}