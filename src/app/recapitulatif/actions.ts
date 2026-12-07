"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { creerCommande, AchatError } from "@/lib/commandes";
import { utilisateurCourant } from "@/lib/utilisateur-courant";

export type EtatPaiement = { erreur?: string };

// useActionState exige ces deux paramètres, même si on ne les lit pas
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function passerCommande(_etat: EtatPaiement, _formData: FormData): Promise<EtatPaiement> {
  // Aucun champ n'est lu dans le formulaire : tout vient de la base (RM-02)
  const acheteur = await utilisateurCourant();

  let commandeId: string;
  try {
    const commande = await creerCommande(prisma, acheteur.id);
    commandeId = commande.id;
  } catch (e) {
    if (e instanceof AchatError) return { erreur: e.message }; // « Complet », panier vide…
    throw e;
  }

  // Sprint 2 : créer ici la session Checkout (parametresCheckout, idempotencyKey,
  // compensation avec annulerCommande) puis rediriger vers session.url.
  revalidatePath("/", "layout");
  redirect(`/compte?commande=${commandeId}`); // HORS du try/catch
}