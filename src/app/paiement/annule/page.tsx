import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { utilisateurCourant } from "@/lib/utilisateur-courant";
import { idSchema } from "@/lib/validation/parametres";

// ------------------ Heure limite, à l'heure de Montréal --------------------//
const heureMontreal = (d: Date) =>
  d.toLocaleTimeString("fr-CA", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Toronto",
  });

// ---------------------- Page de retour après abandon -----------------------//
export default function PageAnnule({
  searchParams,
}: PageProps<"/paiement/annule">) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-xl">
        <h1 className="text-center text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Paiement non finalisé
        </h1>
        <Suspense fallback={<p className="mt-8 text-center text-zinc-500">Chargement…</p>}>
          <Reservation searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

// ------------------- État de la réservation (serveur) ----------------------//
async function Reservation({
  searchParams,
}: {
  searchParams: PageProps<"/paiement/annule">["searchParams"];
}) {
  await connection();

  // Le paramètre est validé (idSchema, pas z.cuid() qui est déprécié)
  const { commande: id } = await searchParams;
  const verification = idSchema.safeParse(id);
  if (!verification.success)
    return (
      <p role="alert" className="mt-8 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
        Lien invalide.
      </p>
    );

  // Seulement une commande de l'utilisateur courant
  const utilisateur = await utilisateurCourant();
  const commande = await prisma.order.findFirst({
    where: { id: verification.data, userId: utilisateur.id },
  });
  if (!commande)
    return (
      <p role="alert" className="mt-8 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
        Commande introuvable.
      </p>
    );

  // Trois situations possibles
  if (commande.status === "PAID") {
    return (
      <section className="mt-8 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="flex items-start gap-3 border-b border-emerald-200 bg-emerald-50 px-6 py-5">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-lg text-white"
          >
            ✓
          </span>
          <p className="self-center text-sm font-medium text-emerald-900">
            Cette commande est déjà payée.
          </p>
        </div>
        <div className="flex flex-col gap-3 px-6 py-6 sm:flex-row">
          <Link href="/compte" className="inline-flex flex-1 items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm font-semibold text-zinc-900 shadow-sm transition-colors hover:bg-zinc-50 motion-reduce:transition-none">
            Voir mes commandes
          </Link>
        </div>
      </section>
    );
  }

  if (commande.status !== "PENDING") {
    return (
      <section className="mt-8 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="flex items-start gap-3 border-b border-zinc-200 bg-zinc-50 px-6 py-5">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-200 text-lg"
          >
            ⌛
          </span>
          <p className="self-center text-sm font-medium text-zinc-800">
            Cette réservation n’est plus active : les places ont été libérées.
          </p>
        </div>
        <div className="flex flex-col gap-3 px-6 py-6 sm:flex-row">
          <Link href="/catalogue" className="inline-flex flex-1 items-center justify-center rounded-lg bg-indigo-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-800 motion-reduce:transition-none">
            Retour au catalogue
          </Link>
        </div>
      </section>
    );
  }
  // PENDING : la session Stripe est-elle encore ouverte ? Si oui, on peut reprendre le paiement
  const session = commande.stripeSessionId
    ? await stripe.checkout.sessions.retrieve(commande.stripeSessionId)
    : null;

  return (
    <section className="mt-8 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
      {/* Bande orange : paiement en attente */}
      <div className="flex items-start gap-3 border-b border-amber-200 bg-amber-50 px-6 py-5">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-100 text-lg"
        >
          ⏳
        </span>
        <p className="self-center text-sm font-medium text-amber-900">
          Votre paiement n’a pas été finalisé. Aucun montant n’a été prélevé.
        </p>
      </div>

      <div className="space-y-6 px-6 py-6">
        {commande.reservedUntil && (
          <p className="leading-relaxed text-zinc-700">
            Vos places restent réservées jusqu’à{" "}
            <strong className="inline-flex items-center rounded-md bg-amber-100 px-2 py-0.5 font-semibold text-amber-900 tabular-nums">
              {heureMontreal(commande.reservedUntil)}
            </strong>
            . Passé ce délai, elles seront libérées.
          </p>
        )}
        <div className="flex flex-col gap-3 sm:flex-row">
          {session?.status === "open" && session.url && (
            <a href={session.url} className="inline-flex flex-1 items-center justify-center rounded-lg bg-indigo-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-800 motion-reduce:transition-none">
              Reprendre le paiement
            </a>
          )}
          <Link href="/compte" className="inline-flex flex-1 items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm font-semibold text-zinc-900 shadow-sm transition-colors hover:bg-zinc-50 motion-reduce:transition-none">
            Voir mes commandes
          </Link>
        </div>
      </div>
    </section>
  );
}
