"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { modifierProduit } from "@/lib/admin";
import { exigerAdmin } from "@/lib/utilisateur-courant";
import { formulaireEnObjet } from "@/lib/validation/formulaire";
import { modificationProduitSchema } from "@/lib/validation/produit";

export type EtatProduit = {
  erreurs?: Record<string, string[] | undefined>;
  erreur?: string;
  message?: string;
};

// La fonction pour modifier un produit à partir dun formulaire
export async function actionModifierProduits(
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

  await modifierProduit(prisma, resultat.data); // seulement resultat.data
  revalidatePath("/admin/produits");
  revalidatePath("/catalogue"); // Les produits sont aussi modifiés pour la page client
  return { message: "Produits mis à jour." };
}
