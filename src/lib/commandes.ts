import type { Prisma, PrismaClient } from "@/app/generated/prisma/client";
import { calculerTaxes } from "@/lib/taxes";

// Erreur métier prévue : son message est affiché au client (« Complet », etc.)
export class AchatError extends Error {}

export const RESERVATION_MINUTES = 30;

const code = (e: unknown) => (e as { code?: string }).code;

// ----------------------------------------------------------------------------
// Transaction 1 : panier → commande PENDING + réservation (A4)
// ----------------------------------------------------------------------------
export async function creerCommande(prisma: PrismaClient, userId: string) {
  try {
    return await prisma.$transaction(
      async (tx) => {
        // 1. Lire le panier et les produits DANS la transaction (avec tx, jamais prisma)
        const panier = await tx.cart.findUnique({
          where: { userId },
          include: {
            items: { include: { product: { include: { conference: true, mentoringSlot: true } } } },
          },
        });
        if (!panier || panier.items.length === 0) throw new AchatError("Votre panier est vide.");

        for (const item of panier.items) {
          if (item.product.status !== "ACTIVE") {
            throw new AchatError(`« ${item.product.name} » n'est plus disponible.`);
          }
        }

        // 2. Prix relus en base (RM-02) et taxes calculées sur le serveur (RM-03)
        const sousTotal = panier.items.reduce((s, i) => s + i.product.priceCents * i.quantity, 0);
        const t = calculerTaxes(sousTotal);
        if (t.totalCents === 0) throw new AchatError("Ce panier est gratuit : aucun paiement à faire.");

        const reservedUntil = new Date(Date.now() + RESERVATION_MINUTES * 60 * 1000);

        // 3. Commande PENDING et lignes figées (RM-11)
        const commande = await tx.order.create({
          data: {
            userId,
            subtotalCents: t.sousTotalCents,
            discountCents: t.rabaisCents,
            tpsCents: t.tpsCents,
            tvqCents: t.tvqCents,
            totalCents: t.totalCents,
            reservedUntil,
            items: {
              create: panier.items.map((i) => ({
                productId: i.product.id,
                productName: i.product.name,
                unitPriceCents: i.product.priceCents,
                quantity: i.quantity,
                subtotalCents: i.product.priceCents * i.quantity,
              })),
            },
          },
          include: { items: true },
        });

        // 4. Réserver, avec la CONDITION DANS LA REQUÊTE
        for (const ligne of commande.items) {
          const produit = panier.items.find((i) => i.productId === ligne.productId)!.product;

          if (produit.conference) {
            const { id, maxParticipants } = produit.conference;
            // « seatsTaken <= max - quantité » est vérifié PAR LA BASE, au moment de l'écriture :
            // deux acheteurs simultanés ne peuvent pas prendre la même dernière place.
            const reservation = await tx.conference.updateMany({
              where:
                maxParticipants === null
                  ? { id }
                  : { id, seatsTaken: { lte: maxParticipants - ligne.quantity } },
              data: { seatsTaken: { increment: ligne.quantity } },
            });
            if (reservation.count === 0) throw new AchatError(`« ${produit.name} » est complet.`);

            // Une inscription par personne et par conférence (@@unique)
            const inscription = await tx.conferenceParticipation.findUnique({
              where: { userId_conferenceId: { userId, conferenceId: id } },
            });
            if (inscription && inscription.status !== "CANCELLED") {
              throw new AchatError(`Vous êtes déjà inscrit à « ${produit.name} ».`);
            }
            if (inscription) {
              await tx.conferenceParticipation.update({
                where: { id: inscription.id },
                data: { status: "PENDING", orderItemId: ligne.id },
              });
            } else {
              await tx.conferenceParticipation.create({
                data: { userId, conferenceId: id, orderItemId: ligne.id },
              });
            }
          }

          if (produit.mentoringSlot) {
            // US-11 : le créneau passe de AVAILABLE à HELD seulement s'il est encore libre
            const blocage = await tx.mentoringSlot.updateMany({
              where: { id: produit.mentoringSlot.id, status: "AVAILABLE" },
              data: { status: "HELD" },
            });
            if (blocage.count === 0) throw new AchatError("Ce créneau de mentorat vient d'être réservé.");

            await tx.mentoringBooking.create({
              data: {
                userId,
                mentoringSlotId: produit.mentoringSlot.id,
                orderItemId: ligne.id,
                reservedUntil,
              },
            });
          }
        }

        // 5. Le panier a été transformé en commande : on le vide
        await tx.cartItem.deleteMany({ where: { cartId: panier.id } });

        return commande;
      },
      { timeout: 10_000 },
    );
  } catch (e) {
    // P2002 : violation d'unicité. Ici, c'est l'index partiel du mentorat
    // (une seule réservation active par créneau) : une deuxième barrière.
    if (code(e) === "P2002") throw new AchatError("Ce créneau ou cette inscription est déjà réservé.");
    throw e;
  }
}


// ----------------------------------------------------------------------------
// Libérer une commande non payée, DANS une transaction existante
// Utilisée par annulerCommande (compensation) et par le webhook (expiration)
// ----------------------------------------------------------------------------
export async function libererCommande(tx: Prisma.TransactionClient, orderId: string): Promise<boolean> {
  // Vérifier ET modifier en une seule requête : une commande PAID n'est jamais annulée
  const annulation = await tx.order.updateMany({
    where: { id: orderId, status: "PENDING" },
    data: { status: "CANCELLED" },
  });
  if (annulation.count === 0) return false; // déjà payée ou déjà annulée : rien à rendre

  const lignes = await tx.orderItem.findMany({
    where: { orderId },
    include: { conferenceParticipation: true, mentoringBooking: true },
  });

  for (const ligne of lignes) {
    const inscription = ligne.conferenceParticipation;
    if (inscription?.status === "PENDING") {
      await tx.conferenceParticipation.update({
        where: { id: inscription.id },
        data: { status: "CANCELLED" },
      });
      await tx.conference.update({
        where: { id: inscription.conferenceId },
        data: { seatsTaken: { decrement: ligne.quantity } },
      });
    }

    const reservation = ligne.mentoringBooking;
    if (reservation?.status === "PENDING") {
      await tx.mentoringBooking.update({
        where: { id: reservation.id },
        data: { status: "CANCELLED" },
      });
      await tx.mentoringSlot.updateMany({
        where: { id: reservation.mentoringSlotId, status: "HELD" },
        data: { status: "AVAILABLE" },
      });
    }
  }

  return true;
}

// Compensation : la même chose, dans sa propre transaction
export async function annulerCommande(prisma: PrismaClient, orderId: string): Promise<boolean> {
  return prisma.$transaction((tx) => libererCommande(tx, orderId));
}


// ----------------------------------------------------------------------------
// Lectures
// ----------------------------------------------------------------------------
export async function commandesDeUtilisateur(prisma: PrismaClient, userId: string) {
  // RM-12 : seulement les commandes de CET utilisateur
  return prisma.order.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });
}