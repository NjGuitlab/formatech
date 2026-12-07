import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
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

  return (
    <article>
      <p className="text-sm text-zinc-500">{NOMS_TYPES[p.type]}</p>
      <h1 className="text-3xl font-semibold">{p.name}</h1>
      <p className="mt-3">{p.description}</p>
    </article>
  );
}