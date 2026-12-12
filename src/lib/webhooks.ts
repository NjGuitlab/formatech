import type Stripe from 'stripe';
import type { Prisma, PrismaClient } from '@/app/generated/prisma/client';
import { libererCommande } from '@/lib/commandes';

type Tx = Prisma.TransactionClient;

// ------------------- Fonction principale : traiter un événement ------------//
// Renvoie un petit texte qui décrit ce qui a été fait (affiché dans les journaux)

export async function traiterEvenement(prisma: PrismaClient, evenement: Stripe.Event): Promise<string> {
    try {
        return await prisma.$transaction(async (tx) => {
            // 1. Idempotence : l'identifiant evt_... est la clé primaire.
            // Si l'événement est déjà là, create() échoue avec P2002 (voir le catch).
            await tx.webhookEvent.create({
                data: { id: evenement.id, type: evenement.type, status: "PROCESSED", processedAt: new Date() },
            });
            // 2. Selon le type d'événement
            switch (evenement.type) {
                case "checkout.session.completed":
                case "checkout.session.async_payment_succeeded":
                    return confirmerPaiement(tx, evenement.data.object);
                case "checkout.session.expired":
                case "checkout.session.async_payment_failed": // paiement différé refusé : on rend les places
                    return expirerSession(tx, evenement.data.object);
                default:
                    return `ignoré (${evenement.type})`; // un type non traité reçoit quand même 200
            }
        });
    } catch (erreur) {
        // P2002 : clé unique déjà utilisée → événement déjà traité → on répond 200
        if ((erreur as { code?: string }).code === "P2002") return "déjà traité";
        throw erreur; // vraie erreur (base injoignable…) → la route répondra 500 → Stripe réessaiera
    }
}

// ------------------ Fonction : retrouver notre commande --------------------//
function idDeLaCommande(session: Stripe.Checkout.Session): string | null {
    return session.metadata?.orderId ?? session.client_reference_id ?? null;
}


// --------------- Fonction : le montant reçu est-il le bon ? ----------------//
// Renvoie null si tout va bien, sinon la description de l'anomalie
export function anomalieMontant(
    // Seulement les champs nécessaires pour la vérification
    session: Pick<Stripe.Checkout.Session, "currency" | "amount_total">,
    totalCents: number,
): string | null {
    if (session.currency !== "cad") return `devise ${session.currency} reçue, cad attendue`;
    if (session.amount_total !== totalCents) return `${session.amount_total} ¢ reçus, ${totalCents} ¢ attendus`;
    return null;
}

// ------------------- Fonction : paiement réussi ----------------------------//
async function confirmerPaiement(tx: Tx, session: Stripe.Checkout.Session): Promise<string> {
    // a) Quelle commande ?
    const orderId = idDeLaCommande(session);
    if (!orderId) return "ignoré : session sans commande FormaTech";
    const commande = await tx.order.findUnique({ where: { id: orderId } });
    if (!commande) return "ignoré : commande inconnue";

    // b) L'argent est-il vraiment encaissé ? (certains paiements sont confirmés plus tard)
    if (session.payment_status !== "paid") return "en attente : paiement pas encore encaissé";

    // c) Le montant et la devise correspondent-ils à la commande ?
    const anomalie = anomalieMontant(session, commande.totalCents);
    if (anomalie) {
        console.error(`ANOMALIE commande ${orderId} : ${anomalie}`);
        return `ANOMALIE : ${anomalie} (commande laissée en attente)`;
    }

    // d) PENDING → PAID, avec la condition DANS la requête
    const payee = await tx.order.updateMany({
        where: { id: orderId, status: "PENDING" },
        data: { status: "PAID", paidAt: new Date() },
    });
    if (payee.count === 0) {
        // La commande n'était plus PENDING : déjà payée, ou annulée (expirée) entre-temps
        if (commande.status === "CANCELLED") {
            console.error(`ANOMALIE commande ${orderId} : paiement reçu pour une commande annulée`);
            return "ANOMALIE : paiement reçu pour une commande annulée, remboursement à prévoir";
        }
        return `rien à faire (statut ${commande.status})`;
    }

    // e) Confirmer les places et donner l'accès aux contenus achetés
    await confirmerReservations(tx, orderId);
    await donnerAcces(tx, commande.userId, orderId);
    return "commande payée";
}

// --------- Fonction : confirmer les conférences et le mentorat -------------//
async function confirmerReservations(tx: Tx, orderId: string) {
    const lignes = await tx.orderItem.findMany({ where: { orderId }, select: { id: true } });
    const idsLignes = lignes.map((l) => l.id);

    // Conférences : inscription PENDING → CONFIRMED (la place est déjà comptée)
    await tx.conferenceParticipation.updateMany({
        where: { orderItemId: { in: idsLignes }, status: "PENDING" },
        data: { status: "CONFIRMED" },
    });

    // Mentorat : réservation PENDING → CONFIRMED, et créneau HELD → BOOKED
    const reservations = await tx.mentoringBooking.findMany({
        where: { orderItemId: { in: idsLignes }, status: "PENDING" },
        select: { id: true, mentoringSlotId: true },
    });
    for (const reservation of reservations) {
        await tx.mentoringBooking.update({
            where: { id: reservation.id },
            data: { status: "CONFIRMED", confirmedAt: new Date() },
        });
        await tx.mentoringSlot.updateMany({
            where: { id: reservation.mentoringSlotId, status: "HELD" },
            data: { status: "BOOKED" },
        });
    }
}

// ------ Fonction : donner l'accès aux examens, quiz et packs achetés -------//
async function donnerAcces(tx: Tx, userId: string, orderId: string) {
    const lignes = await tx.orderItem.findMany({
        where: { orderId, product: { type: { in: ["EXAM", "QUIZ", "QUIZ_PACK"] } } },
        select: { productId: true },
    });
    for (const ligne of lignes) {
        await tx.accessGrant.create({
            data: { userId, productId: ligne.productId, sourceType: "PURCHASE", sourceId: orderId },
        });
    }
}

// -------- Fonction : session expirée ou paiement différé refusé ------------//
async function expirerSession(tx: Tx, session: Stripe.Checkout.Session): Promise<string> {
    const orderId = idDeLaCommande(session);
    if (!orderId) return "ignoré : session sans commande FormaTech";

    // Même fonction que la compensation (annulerCommande), mais DANS notre transaction    
    const liberee = await libererCommande(tx, orderId);
    return liberee ? "commande annulée, places rendues" : "rien à faire (déjà payée ou annulée)";
}