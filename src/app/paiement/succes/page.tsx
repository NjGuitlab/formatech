import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { dollars } from "@/lib/taxes";
import { utilisateurCourant } from "@/lib/utilisateur-courant";
import { sessionIdSchema } from "@/lib/validation/parametres";

// ----------------------- Page de retour après paiement ---------------------//
export default function PageSucces({ searchParams }: PageProps<"/paiement/succes">) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-xl">
        <h1 className="text-center text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Merci pour votre achat
        </h1>
        <Suspense
          fallback={<p className="mt-8 text-center text-zinc-500">Vérification de votre paiement…</p>}
        >
          <Confirmation searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

// --------------------- État de la commande (serveur) -----------------------//
async function Confirmation({ searchParams }: { searchParams: PageProps<"/paiement/succes">["searchParams"] }) {
  await connection();

  // 1. Le session_id de l'adresse est validé (cs_...)
  const { session_id } = await searchParams;
  const verification = sessionIdSchema.safeParse(session_id);
  if (!verification.success) return <p role="alert" className="mt-8 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">Lien de confirmation invalide.</p>;

  // 2. La commande, seulement si elle appartient à l'utilisateur courant
  const utilisateur = await utilisateurCourant();
  const commande = await prisma.order.findFirst({
    where: { stripeSessionId: verification.data, userId: utilisateur.id },
    include: { items: true },
  });
  if (!commande) return <p role="alert" className="mt-8 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">Commande introuvable.</p>;

  // 3. Ce que Stripe sait du paiement (lecture seulement)
  const session = await stripe.checkout.sessions.retrieve(verification.data);
  const confirmee = commande.status === "PAID";

  return (
    <section className="mt-8 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
      {/* Bande d'état : verte si confirmée, orange si en attente (lecture seulement) */}
      <div
        className={`flex items-start gap-3 border-b px-6 py-5 ${
          confirmee ? "border-emerald-200 bg-emerald-50" : "border-amber-200 bg-amber-50"
        }`}
      >
        <span
          aria-hidden="true"
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg ${
            confirmee ? "bg-emerald-600 text-white" : "bg-amber-100"
          }`}
        >
          {confirmee ? "✓" : "⏳"}
        </span>
        <div>
          <p
            role="status"
            className={`font-semibold ${confirmee ? "text-emerald-900" : "text-amber-900"}`}
          >
            Votre commande : {confirmee ? "confirmée ✅" : "en attente de confirmation"}
          </p>
          {!confirmee && (
            <p className="text-sm text-amber-800">La confirmation arrive en quelques secondes.</p>
          )}
          <p className="mt-1 text-xs text-zinc-600">
            Paiement chez Stripe : {session.payment_status === "paid" ? "reçu" : "en attente"}
          </p>
        </div>
      </div>

      <div className="px-6 py-6">
        <ul className="divide-y divide-zinc-200">
          {commande.items.map((ligne) => (
            <li key={ligne.id} className="flex justify-between gap-4 py-3 text-sm">
              <span className="font-medium text-zinc-900">{ligne.productName}</span>
              <span className="shrink-0 text-zinc-600 tabular-nums">× {ligne.quantity}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 flex items-baseline justify-between border-t border-zinc-200 pt-4">
          <span className="font-medium text-zinc-900">Total</span>
          <strong className="text-xl font-bold text-zinc-900 tabular-nums">
            {dollars(commande.totalCents)}
          </strong>
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {!confirmee && (
            <Link
              href={`/paiement/succes?session_id=${verification.data}`}
              className="inline-flex flex-1 items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm font-semibold text-zinc-900 shadow-sm transition-colors hover:bg-zinc-50 motion-reduce:transition-none"
            >
              Actualiser
            </Link>
          )}
          <Link
            href="/compte"
            className="inline-flex flex-1 items-center justify-center rounded-lg bg-indigo-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-800 motion-reduce:transition-none"
          >
            Voir mes commandes
          </Link>
        </div>
      </div>
    </section>
  );
}