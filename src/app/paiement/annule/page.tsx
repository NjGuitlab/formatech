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
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-semibold">Paiement non finalisé</h1>
      <Suspense fallback={<p className="mt-6">Chargement…</p>}>
        <Reservation searchParams={searchParams} />
      </Suspense>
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
      <p role="alert" className="mt-6">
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
      <p role="alert" className="mt-6">
        Commande introuvable.
      </p>
    );

  // Trois situations possibles
  if (commande.status === "PAID") {
    return (
      <p className="mt-6">
        Cette commande est déjà payée.{" "}
        <Link href="/compte" className="underline">
          Voir mes commandes
        </Link>
      </p>
    );
  }

  if (commande.status !== "PENDING") {
    return (
      <p className="mt-6">
        Cette réservation n’est plus active : les places ont été libérées.{" "}
        <Link href="/catalogue" className="underline">
          Retour au catalogue
        </Link>
      </p>
    );
  }
  // PENDING : la session Stripe est-elle encore ouverte ? Si oui, on peut reprendre le paiement
  const session = commande.stripeSessionId
    ? await stripe.checkout.sessions.retrieve(commande.stripeSessionId)
    : null;

  return (
    <section className="mt-6 space-y-3">
      <p>Votre paiement n’a pas été finalisé. Aucun montant n’a été prélevé.</p>
      {commande.reservedUntil && (
        <p>
          Vos places restent réservées jusqu’à{" "}
          <strong>{heureMontreal(commande.reservedUntil)}</strong>. Passé ce
          délai, elles seront libérées.
        </p>
      )}
      {session?.status === "open" && session.url && (
        <a
          href={session.url}
          className="inline-block rounded bg-zinc-900 px-4 py-2 text-white"
        >
          Reprendre le paiement
        </a>
      )}
      <p>
        <Link href="/compte" className="underline">
          Voir mes commandes
        </Link>
      </p>
    </section>
  );
}
