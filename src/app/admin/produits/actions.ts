"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { AdminError, modifierProduit } from "@/lib/admin";
import { exigerAdmin } from "@/lib/utilisateur-courant";
import { formulaireEnObjet } from "@/lib/validation/formulaire";
import { modificationProduitSchema } from "@/lib/validation/produit";

export type EtatProduit = {
  erreurs?: Record<string, string[] | undefined>;
  erreur?: string;
  message?: string;
};

// La fonction pour modifier un produit à partir d'un formulaire
export async function actionModifierProduit(
  _etat: EtatProduit,
  formData: FormData,
): Promise<EtatProduit> {
  await exigerAdmin(); // l'ACTION est protégée aussi, pas seulement la page (A7)

  const resultat = modificationProduitSchema.safeParse(
    formulaireEnObjet(formData),
  );
  if (!resultat.success) {
    const { fieldErrors, formErrors } = z.flattenError(resultat.error);
    return { erreurs: fieldErrors, erreur: formErrors[0] };
  }

  try {
    await modifierProduit(prisma, resultat.data); // seulement resultat.data
  } catch (e) {
    if (e instanceof AdminError) return { erreur: e.message }; // Produit introuvable
    throw e;
  }
  revalidatePath("/admin/produits");
  revalidatePath("/catalogue"); // Le produit est aussi modifié pour la page client
  return { message: "Produit mis à jour." };
}
