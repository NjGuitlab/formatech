"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { env } from "@/lib/env";
import { creerCommande, annulerCommande, AchatError } from "@/lib/commandes";
import { parametresCheckout } from "@/lib/paiement";
import { utilisateurCourant } from "@/lib/utilisateur-courant";

export type EtatPaiement = { erreur?: string };

// useActionState exige ces deux paramètres, même si on ne les lit pas
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function passerCommande(_etat: EtatPaiement, _formData: FormData): Promise<EtatPaiement> {
  // Aucun champ n'est lu dans le formulaire : tout vient de la base (RM-02)
  const acheteur = await utilisateurCourant();

  // 1. Commande PENDING et réservation des places (transaction 1)
  let commandeId: string;
  try {
    const commande = await creerCommande(prisma, acheteur.id);
    commandeId = commande.id;
  } catch (e) {
    if (e instanceof AchatError) return { erreur: e.message }; // « Complet », panier vide…
    throw e;
  }

  // 2. Session Checkout ; si quoi que ce soit échoue : compensation
  let urlPaiement: string;
  try {
    const commande = await prisma.order.findUniqueOrThrow({
      where: { id: commandeId },
      include: { items: true },
    });

    const session = await stripe.checkout.sessions.create(
      parametresCheckout(commande, acheteur.email, env.NEXT_PUBLIC_APP_URL),
      { idempotencyKey: `checkout-${commandeId}` }, // liée à la commande, jamais aléatoire
    );

    // Le lien que la page de succès utilisera
    await prisma.order.update({ where: { id: commandeId }, data: { stripeSessionId: session.id } });

    if (!session.url) throw new Error("Stripe n'a pas renvoyé d'adresse de paiement.");
    urlPaiement = session.url;
  } catch (erreur) {
    await annulerCommande(prisma, commandeId); // places rendues, commande CANCELLED
    console.error("Création de la session Checkout impossible", erreur);
    return {
      erreur: "Le paiement est indisponible pour le moment. Vos places ont été libérées : réessayez dans quelques minutes.",
    };
  }

  revalidatePath("/", "layout");
  redirect(urlPaiement); // HORS du try/catch : redirect fonctionne en lançant une erreur
}