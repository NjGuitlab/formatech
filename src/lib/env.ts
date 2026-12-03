import "server-only";
import { z } from "zod";

// Schéma des variables d'environnement : chacune est vérifiée au démarrage.
// - les adresses (base Neon, site) doivent être des URL valides
// - seule une clé Stripe de TEST (sk_test_) est acceptée : jamais de vrai paiement
// - le secret du webhook doit commencer par whsec_ (fourni par stripe listen au Sprint 2)
const schemaEnv = z.object({
  DATABASE_URL: z.url({ error: "DATABASE_URL manquante dans .env" }),
  NEXT_PUBLIC_APP_URL: z.url({ error: "NEXT_PUBLIC_APP_URL manquante dans .env" }),
  STRIPE_SECRET_KEY: z
    .string({ error: "STRIPE_SECRET_KEY manque dans .env" })
    .startsWith("sk_test_", {
      error: "STRIPE_SECRET_KEY doit être une clé de TEST (sk_test_…) : une clé sk_live_ est refusée",
    }),
  STRIPE_WEBHOOK_SECRET: z
    .string({ error: "STRIPE_WEBHOOK_SECRET manque dans .env" })
    .startsWith("whsec_", { error: "STRIPE_WEBHOOK_SECRET doit commencer par whsec_" }),
});

// parse (et non safeParse) : une configuration invalide est un bogue,
// l'application doit refuser de démarrer avec un message clair.
export const env = schemaEnv.parse(process.env);