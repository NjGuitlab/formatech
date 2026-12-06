"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { utilisateurCourant } from "@/lib/utilisateur-courant";
import { ajouterAuPanier, modifierQuantite, retirerDuPanier, PanierError } from "@/lib/panier";
import { formulaireEnObjet } from "@/lib/validation/formulaire";
import {
  ajoutPanierSchema,
  modificationPanierSchema,
  retraitPanierSchema,
} from "@/lib/validation/panier";

// ---------------------- État renvoyé aux formulaires -----------------------//
export type EtatPanier = {
  erreurs?: Record<string, string[] | undefined>; // messages sous chaque champ
  erreur?: string; // message général
  message?: string; // succès
};

// ---------------- Fonction de mise en forme des erreurs Zod ----------------//
function erreursDeValidation(erreur: z.ZodError): EtatPanier {
  const { fieldErrors, formErrors } = z.flattenError(erreur);
  return { erreurs: fieldErrors, erreur: formErrors[0] ?? "Vérifiez les champs." };
}

// ---------------------- Action d'ajout au panier ---------------------------//
// 1. valider  2. utilisateur  3. service  4. répondre
export async function actionAjouter(_etat: EtatPanier, formData: FormData): Promise<EtatPanier> {
  const resultat = ajoutPanierSchema.safeParse(formulaireEnObjet(formData));
  if (!resultat.success) return erreursDeValidation(resultat.error);

  const utilisateur = await utilisateurCourant();
  try {
    await ajouterAuPanier(prisma, utilisateur.id, resultat.data.productId, resultat.data.quantite);
  } catch (e) {
    if (e instanceof PanierError) return { erreur: e.message };
    throw e;
  }
  revalidatePath("/", "layout"); // met à jour le compteur du panier dans l'en-tête
  return { message: "Ajouté au panier." };
}

// ----------------- Action de modification de la quantité -------------------//
export async function actionModifier(_etat: EtatPanier, formData: FormData): Promise<EtatPanier> {
  const resultat = modificationPanierSchema.safeParse(formulaireEnObjet(formData));
  if (!resultat.success) return erreursDeValidation(resultat.error);

  const utilisateur = await utilisateurCourant();
  try {
    await modifierQuantite(prisma, utilisateur.id, resultat.data.productId, resultat.data.quantite);
  } catch (e) {
    if (e instanceof PanierError) return { erreur: e.message };
    throw e;
  }
  revalidatePath("/", "layout");
  return { message: "Quantité mise à jour." };
}

// ---------------------- Action de retrait du panier ------------------------//
export async function actionRetirer(_etat: EtatPanier, formData: FormData): Promise<EtatPanier> {
  const resultat = retraitPanierSchema.safeParse(formulaireEnObjet(formData));
  if (!resultat.success) return erreursDeValidation(resultat.error);

  const utilisateur = await utilisateurCourant();
  await retirerDuPanier(prisma, utilisateur.id, resultat.data.productId);
  revalidatePath("/", "layout");
  return { message: "Produit retiré." };
}