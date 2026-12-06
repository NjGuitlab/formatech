import { z } from "zod";
import "./messages";
import { idSchema } from "./parametres";

// « 45,99 » ou « 45.99 » → 4599 cents, sans passer par un nombre à virgule
const FORMAT_MONTANT = /^\d{1,6}([.,]\d{1,2})?$/;

export function texteEnCents(texte: string): number {
  const [dollars, cents = ""] = texte.replace(",", ".").split(".");
  return Number(dollars) * 100 + Number(cents.padEnd(2, "0"));
}

const montantEnCents = z
  .string()
  .trim()
  .regex(FORMAT_MONTANT, { error: "Montant invalide : écrivez par exemple 45,99" })
  .transform(texteEnCents);

export const modificationProduitSchema = z.strictObject({
  productId: idSchema,
  prix: montantEnCents,
  statut: z.enum(["DRAFT", "ACTIVE", "INACTIVE"], { error: "Statut invalide" }),
});
