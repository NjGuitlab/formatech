import type Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { env } from "@/lib/env";
import { traiterEvenement } from "@/lib/webhooks";

// POST /api/webhooks/stripe : appelé par Stripe, jamais par le navigateur
export async function POST(request: Request) {
  // 1. Le corps BRUT : la signature porte sur les octets exacts reçus.
  //    Surtout pas request.json() : relire puis réécrire le JSON changerait les octets.
  const corps = await request.text();

  // 2. La signature envoyée par Stripe 
  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return Response.json({ erreur: "En-tête stripe-signature manquant" }, { status: 400 });
  }

  // 3. Vérifier : corps brut + signature + notre secret whsec_...
  let evenement: Stripe.Event;
  try {
    evenement = stripe.webhooks.constructEvent(corps, signature, env.STRIPE_WEBHOOK_SECRET);
  } catch {
    // Fausse signature, corps modifié ou secret différent : rien n'est modifié en base
    return Response.json({ erreur: "Signature invalide" }, { status: 400 });
  }

  // 4. Traiter (transaction + idempotence), puis répondre
  try {
    const resultat = await traiterEvenement(prisma, evenement);
    console.log(`Webhook ${evenement.type} ${evenement.id} : ${resultat}`);
    return Response.json({ recu: true, resultat }); // 200 : Stripe considère l'envoi réussi
  } catch (erreur) {
    console.error(`Webhook ${evenement.id} : erreur`, erreur);
    return Response.json({ erreur: "Erreur temporaire" }, { status: 500 }); // Stripe réessaiera
  }
}