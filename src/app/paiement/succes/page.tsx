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
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-semibold">Merci pour votre achat</h1>
      <Suspense fallback={<p className="mt-6">Vérification de votre paiement…</p>}>
        <Confirmation searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

// --------------------- État de la commande (serveur) -----------------------//
async function Confirmation({ searchParams }: { searchParams: PageProps<"/paiement/succes">["searchParams"] }) {
  await connection();

  // 1. Le session_id de l'adresse est validé (cs_...)
  const { session_id } = await searchParams;
  const verification = sessionIdSchema.safeParse(session_id);
  if (!verification.success) return <p role="alert" className="mt-6">Lien de confirmation invalide.</p>;

  // 2. La commande, seulement si elle appartient à l'utilisateur courant
  const utilisateur = await utilisateurCourant();
  const commande = await prisma.order.findFirst({
    where: { stripeSessionId: verification.data, userId: utilisateur.id },
    include: { items: true },
  });
  if (!commande) return <p role="alert" className="mt-6">Commande introuvable.</p>;

  // 3. Ce que Stripe sait du paiement (lecture seulement)
  const session = await stripe.checkout.sessions.retrieve(verification.data);
  const confirmee = commande.status === "PAID";

  return (
    <section className="mt-6 rounded-lg border bg-white p-6">
      <ul className="list-disc pl-5">
        {commande.items.map((ligne) => (
          <li key={ligne.id}>
            {ligne.productName} × {ligne.quantity}
          </li>
        ))}
      </ul>
      <p className="mt-3">
        Total : <strong>{dollars(commande.totalCents)}</strong>
      </p>
      <p className="mt-3">Paiement chez Stripe : {session.payment_status === "paid" ? "reçu" : "en attente"}</p>
      <p role="status" className="mt-1 font-medium">
        Votre commande : {confirmee ? "confirmée ✅" : "en attente de confirmation"}
      </p>
      {!confirmee && (
        <p className="mt-2 text-sm text-zinc-600">
          La confirmation arrive en quelques secondes.{" "}
          <Link href={`/paiement/succes?session_id=${verification.data}`} className="underline">
            Actualiser
          </Link>
        </p>
      )}
      <Link href="/compte" className="mt-4 inline-block underline">
        Voir mes commandes
      </Link>
    </section>
  );
}