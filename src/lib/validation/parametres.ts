import { z } from "zod";

// Identifiants Prisma @default(cuid()) : « c » suivi de lettres minuscules et de chiffres.
// (z.cuid() est déprécié dans Zod 4 : on écrit le format nous-mêmes, une seule fois.)
export const idSchema = z
  .string()
  .regex(/^c[a-z0-9]{8,32}$/, { error: "Identifiant invalide" });

// /catalogue/examen-istqb-foundation
export const slugSchema = z
  .string()
  .trim()
  .min(1)
  .max(100)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, { error: "Adresse invalide" });

// ?session_id=cs_test_... (page de succès du paiement)
export const sessionIdSchema = z.string().startsWith("cs_", { error: "Lien de confirmation invalide" });

// ?page=2 (listes de l'administration) ; une valeur invalide revient à 1
export const pageSchema = z.coerce.number().int().min(1).max(1_000).catch(1);