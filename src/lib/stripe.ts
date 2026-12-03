import "server-only";
import Stripe from "stripe";
import { env } from "@/lib/env";

// Le seul client Stripe de l'application : tout le code passe par lui
// (session Checkout, webhooks au Sprint 2).
// server-only : ce fichier contient la clé secrète, il ne doit jamais
// être importé par un composant client.
// La clé vient de env.ts, qui refuse toute clé autre que sk_test_ (mode test seulement).
export const stripe = new Stripe(env.STRIPE_SECRET_KEY, {
  // Version fixée : toute l'équipe reçoit des objets de la même forme.
  // Prenez la valeur que l'autocomplétion de VS Code propose pour le paquet installé.
  apiVersion: "2026-11-18.endive",
});