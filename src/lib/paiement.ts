import type Stripe from "stripe";
import type { Order, OrderItem } from "@/app/generated/prisma/client";

// Ce dont la fonction a besoin (permet de la tester sans base de données)
export type CommandePourCheckout = Pick<Order, "id" | "tpsCents" | "tvqCents" | "totalCents" | "discountCents"> & {
  items: Pick<OrderItem, "productName" | "unitPriceCents" | "quantity">[];
};

// La réservation dure 30 min ; Stripe exige au moins 30 min avant expiration
export const EXPIRATION_SECONDES = 31 * 60;

export function parametresCheckout(
  commande: CommandePourCheckout,
  courriel: string,
  urlApp: string,
  maintenant: number = Date.now(),
): Stripe.Checkout.SessionCreateParams {
  if (commande.totalCents <= 0) throw new Error("Commande gratuite : aucun paiement à faire.");
  if (commande.discountCents > 0) throw new Error("Les rabais ne sont pas encore pris en charge par le paiement.");

  // 1. Une ligne par produit : nom et prix FIGÉS dans la commande, jamais lus dans le navigateur
  const lignesProduits = commande.items.map((ligne) => ({
    quantity: ligne.quantity,
    price_data: {
      currency: "cad",
      unit_amount: ligne.unitPriceCents,
      product_data: { name: ligne.productName },
    },
  }));

  // 2. Les taxes en deux lignes visibles par le client
  const lignesTaxes = [
    { nom: "TPS (5 %)", montant: commande.tpsCents },
    { nom: "TVQ (9,975 %)", montant: commande.tvqCents },
  ]
    .filter((taxe) => taxe.montant > 0)
    .map((taxe) => ({
      quantity: 1,
      price_data: { currency: "cad", unit_amount: taxe.montant, product_data: { name: taxe.nom } },
    }));

  const lignes = [...lignesProduits, ...lignesTaxes];

  // 3. La somme envoyée à Stripe doit être EXACTEMENT le total enregistré
  const somme = lignes.reduce((total, l) => total + l.price_data.unit_amount * l.quantity, 0);
  if (somme !== commande.totalCents) {
    throw new Error(`Montants incohérents : lignes ${somme} ¢, commande ${commande.totalCents} ¢`);
  }

  return {
    mode: "payment",
    line_items: lignes,
    locale: "fr-CA",
    customer_email: courriel,
    client_reference_id: commande.id, // relie la session à NOTRE commande
    metadata: { orderId: commande.id }, // relu par le webhook
    payment_intent_data: { metadata: { orderId: commande.id } },
    expires_at: Math.floor(maintenant / 1000) + EXPIRATION_SECONDES, // en SECONDES
    success_url: `${urlApp}/paiement/succes?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${urlApp}/paiement/annule?commande=${commande.id}`,
  };
}