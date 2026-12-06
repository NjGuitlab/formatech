import { z } from "zod";
import "./messages";
import { idSchema } from "./parametres";

const quantite = z.coerce
  .number({ error: "La quantité doit être un nombre" })
  .int({ error: "La quantité doit être un nombre entier" })
  .min(1, { error: "Au moins 1" })
  .max(10, { error: "10 au maximum" });

// strictObject : un champ en trop (par exemple « price ») est refusé.
// Aucun prix ici : le serveur relit toujours le prix en base.
export const ajoutPanierSchema = z.strictObject({
  productId: idSchema,
  quantite: quantite.default(1),
});

export const modificationPanierSchema = z.strictObject({
  productId: idSchema,
  quantite,
});

export const retraitPanierSchema = z.strictObject({
  productId: idSchema,
});
