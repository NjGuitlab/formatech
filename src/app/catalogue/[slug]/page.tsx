import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { calculerTaxes, dollars } from "@/lib/taxes";
import { trouverProduitActif, NOMS_TYPES } from "@/lib/catalogue";
import { slugSchema } from "@/lib/validation/parametres";
import { BoutonAjout } from "../bouton-ajout";

// ------------------ Fonction d'affichage d'une date à Montréal -------------//
const dateMontreal = (d: Date) =>
  d.toLocaleString("fr-CA", { dateStyle: "long", timeStyle: "short", timeZone: "America/Toronto" });

// ----------------------- Page de détail d'un produit -----------------------//
// Partie fixe ; la lecture de la base est dans le <Suspense> (cacheComponents)
export default function PageProduit({ params }: PageProps<"/catalogue/[slug]">) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Link
        href="/catalogue"
        className="text-sm font-medium text-indigo-700 underline-offset-4 hover:underline"
      >
        <span aria-hidden="true">← </span>Retour au catalogue
      </Link>
      <Suspense fallback={<p className="mt-6 text-sm text-zinc-600">Chargement…</p>}>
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

  // ---------- Morceaux d'affichage communs aux deux mises en page ----------//
  const pastilleType = (
    <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-800 ring-1 ring-indigo-200 ring-inset">
      {NOMS_TYPES[p.type]}
    </span>
  );

  const titreEtDescription = (
    <>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
        {p.name}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-zinc-700">{p.description}</p>
    </>
  );

  const pastillePremium = (
    <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-800 ring-1 ring-indigo-200 ring-inset">
      Inclus dans l’abonnement Premium.
    </span>
  );

  const informations = (
    <>
      {/* ------------------------ Infos de la conférence --------------------- */}
      {p.conference && (
        <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-zinc-500">Date</dt>
            <dd className="font-medium text-zinc-900">{dateMontreal(p.conference.startsAt)}</dd>
          </div>
          <div>
            <dt className="text-zinc-500">Durée</dt>
            <dd className="font-medium text-zinc-900">{p.conference.durationMinutes} minutes</dd>
          </div>
          <div>
            <dt className="text-zinc-500">Public</dt>
            <dd className="font-medium text-zinc-900 first-letter:uppercase">
              {p.conference.audience === "ENTERPRISE" ? "pour les entreprises" : "pour les apprenants"}
            </dd>
          </div>
          {p.conference.maxParticipants !== null && (
            <div>
              <dt className="text-zinc-500">Disponibilité</dt>
              <dd className="font-medium text-zinc-900 tabular-nums">
                {`${Math.max(0, p.conference.maxParticipants - p.conference.seatsTaken)} places restantes`}
              </dd>
            </div>
          )}
        </dl>
      )}

      {/* ------------------------ Infos du mentorat -------------------------- */}
      {p.mentoringSlot && (
        <>
          <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-zinc-500">Date</dt>
              <dd className="font-medium text-zinc-900">{dateMontreal(p.mentoringSlot.startsAt)}</dd>
            </div>
            <div>
              <dt className="text-zinc-500">Durée de la séance</dt>
              <dd className="font-medium text-zinc-900">{p.mentoringSlot.durationMinutes} minutes</dd>
            </div>
          </dl>
          <p className="mt-4 text-sm text-zinc-600">
            Le mentorat reste payant pour les abonnés Premium.
          </p>
        </>
      )}
    </>
  );

  // La condition « gratuit » existante choisit la mise en page
  return p.priceCents === 0 ? (
    // ------------------ Produit gratuit : une seule colonne ------------------ //
    <article className="mt-6 max-w-3xl overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
      <div className="p-6 sm:p-8">
        <p className="flex flex-wrap items-center gap-2">
          {pastilleType}
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800 ring-1 ring-emerald-200 ring-inset">
            Gratuit
          </span>
          {/* --------------------------- Mention Premium ------------------------- */}
          {p.isPremiumIncluded && pastillePremium}
        </p>
        {titreEtDescription}
        {informations}
      </div>

      {/* Bande du bas : gratuit, aucun paiement */}
      <div className="flex flex-col gap-4 border-t border-emerald-100 bg-emerald-50 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm text-white"
          >
            ✓
          </span>
          <div>
            <p className="font-semibold text-emerald-900">Gratuit</p>
            <p className="text-sm text-emerald-800">Aucun paiement requis.</p>
          </div>
        </div>
        <Link
          href="/catalogue"
          className="inline-flex w-full items-center justify-center rounded-lg border border-emerald-300 bg-white px-4 py-2.5 text-sm font-semibold text-emerald-900 shadow-sm transition-colors hover:bg-emerald-100 motion-reduce:transition-none sm:w-auto"
        >
          Parcourir le catalogue
        </Link>
      </div>
    </article>
  ) : (
    // ------------- Produit payant : présentation + carte d'achat ------------- //
    <article className="mt-6 grid items-start gap-8 lg:grid-cols-[1fr_22rem] lg:items-stretch">
      {/* ------------------- Colonne de gauche : présentation ------------------ */}
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="p-6 sm:p-8">
          <p>{pastilleType}</p>
          {titreEtDescription}
          {informations}
        </div>

        {/* ------------- Mention Premium : bande collée en bas de la carte ------------- */}
        {p.isPremiumIncluded && (
          <div className="mt-auto flex flex-col gap-3 border-t border-indigo-100 bg-indigo-50 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm text-white"
              >
                ★
              </span>
              <p className="text-sm font-medium text-indigo-900">
                Inclus dans l’abonnement Premium.
              </p>
            </div>
            <Link
              href="/tarifs"
              className="text-sm font-semibold text-indigo-700 underline-offset-4 hover:underline"
            >
              Voir les tarifs
            </Link>
          </div>
        )}
      </div>

      {/* --------------------- Colonne de droite : carte d'achat -------------------- */}
      <aside className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        {/* ------------------- Détail du prix avec les taxes ------------------- */}
        <p className="text-3xl font-bold text-zinc-900 tabular-nums">
          {dollars(totaux.sousTotalCents)}{" "}
          <span className="ml-1 text-sm font-normal text-zinc-500">avant taxes</span>
        </p>
        <dl className="mt-4 space-y-2 text-sm text-zinc-600">
          <div className="flex justify-between gap-4 tabular-nums">
            <dt>TPS (5 %)</dt>
            <dd>{dollars(totaux.tpsCents)}</dd>
          </div>
          <div className="flex justify-between gap-4 tabular-nums">
            <dt>TVQ (9,975 %)</dt>
            <dd>{dollars(totaux.tvqCents)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-t border-zinc-200 pt-3 text-lg font-bold text-zinc-900 tabular-nums">
            <dt>Total</dt>
            <dd>{dollars(totaux.totalCents)}</dd>
          </div>
        </dl>
        <p className="mt-1 text-right text-xs text-zinc-500">taxes incluses</p>

        {/* ---------------- Bouton d'ajout au panier ou « Complet » ------------ */}
        {/* Le bouton partagé avec la liste est élargi ici par le conteneur seulement */}
        {p.priceCents > 0 &&
          (p.disponibles > 0 ? (
            <div className="mt-6 [&_form]:mt-0 [&_button]:w-full [&_button]:py-3 [&_button]:text-base [&_button]:disabled:opacity-60">
              <BoutonAjout productId={p.id} quantiteMax={p.disponibles} />
            </div>
          ) : (
            <p className="mt-6">
              <span className="inline-flex items-center rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-800 ring-1 ring-red-200 ring-inset">
                Complet
              </span>
            </p>
          ))}
      </aside>
    </article>
  );
}