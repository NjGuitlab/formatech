import type { PrismaClient } from "@/app/generated/prisma/client";
import { calculerTaxes } from "@/lib/taxes";

// ------------------------- Erreur métier du panier -------------------------//
// Erreur PRÉVUE, dont le message peut être montré au client
export class PanierError extends Error {}

export const QUANTITE_MAX = 10;

type ProduitPourPanier = {
  conference: { maxParticipants: number | null; seatsTaken: number } | null;
  mentoringSlot: { status: string } | null;
};

// ------------- Fonction de calcul de la quantité maximale ------------------//
// Combien d'unités de ce produit peut-on mettre dans un panier ?
// - conférence : les places restantes (10 au maximum)
// - mentorat : 1 si le créneau est libre, sinon 0
// - contenu numérique (examen, quiz, pack) : 1
export function quantiteMaximale(produit: ProduitPourPanier): number {
  if (produit.conference) {
    const { maxParticipants, seatsTaken } = produit.conference;
    if (maxParticipants === null) return QUANTITE_MAX;
    return Math.max(0, Math.min(QUANTITE_MAX, maxParticipants - seatsTaken));
  }
  if (produit.mentoringSlot) return produit.mentoringSlot.status === "AVAILABLE" ? 1 : 0;
  return 1;
}

// ------------------ Champs du produit lus pour le panier -------------------//
// Jamais de questions ni de réponses
const produitInclus = {
  select: {
    id: true,
    slug: true,
    name: true,
    type: true,
    priceCents: true,
    status: true,
    conference: { select: { maxParticipants: true, seatsTaken: true, startsAt: true } },
    mentoringSlot: { select: { status: true, startsAt: true } },
  },
} as const;

// --------------------- Fonction de lecture du panier -----------------------//
// Les prix sont RELUS dans la base à chaque affichage
export async function lirePanier(prisma: PrismaClient, userId: string) {
  const panier = await prisma.cart.findUnique({
    where: { userId },
    include: { items: { orderBy: { addedAt: "asc" }, include: { product: produitInclus } } },
  });

  const lignes = (panier?.items ?? []).map((item) => {
    const max = quantiteMaximale(item.product);
    return {
      productId: item.product.id,
      slug: item.product.slug,
      nom: item.product.name,
      type: item.product.type,
      quantite: item.quantity,
      quantiteMax: max,
      prixUnitaireCents: item.product.priceCents,
      sousTotalCents: item.product.priceCents * item.quantity,
      disponible: item.product.status === "ACTIVE" && max >= item.quantity,
    };
  });

  const sousTotal = lignes.reduce((total, l) => total + l.sousTotalCents, 0);
  return {
    lignes,
    totaux: calculerTaxes(sousTotal),
    toutDisponible: lignes.every((l) => l.disponible),
  };
}

// --------------- Fonction de chargement d'un produit en vente --------------//
// Refuse un produit inexistant, en brouillon ou retiré de la vente
async function chargerProduitActif(prisma: PrismaClient, productId: string) {
  const produit = await prisma.product.findUnique({ where: { id: productId }, ...produitInclus });
  if (!produit || produit.status !== "ACTIVE") {
    throw new PanierError("Ce produit n'est pas disponible.");
  }
  return produit;
}

// ----------------- Fonction de vérification de la quantité -----------------//
// Message clair si le produit est complet ou si la quantité dépasse le maximum
function verifierQuantite(quantite: number, max: number) {
  if (max === 0) throw new PanierError("Ce produit est complet.");
  if (quantite > max) {
    throw new PanierError(
      max === 1 ? "Ce produit ne peut être acheté qu'une fois." : `Quantité maximale : ${max}.`,
    );
  }
}

// ----------------------- Fonction d'ajout au panier ------------------------//
// Crée le panier au premier ajout, additionne si le produit y est déjà
export async function ajouterAuPanier(
  prisma: PrismaClient,
  userId: string,
  productId: string,
  quantite: number,
) {
  const produit = await chargerProduitActif(prisma, productId);
  // Un panier par utilisateur (userId @unique) : créé au premier ajout
  const panier = await prisma.cart.upsert({ where: { userId }, update: {}, create: { userId } });

  const existant = await prisma.cartItem.findUnique({
    where: { cartId_productId: { cartId: panier.id, productId } },
  });
  const nouvelleQuantite = (existant?.quantity ?? 0) + quantite;
  verifierQuantite(nouvelleQuantite, quantiteMaximale(produit));

  await prisma.cartItem.upsert({
    where: { cartId_productId: { cartId: panier.id, productId } },
    update: { quantity: nouvelleQuantite },
    create: { cartId: panier.id, productId, quantity: nouvelleQuantite },
  });
}

// ------------------ Fonction de modification de la quantité ----------------//
export async function modifierQuantite(
  prisma: PrismaClient,
  userId: string,
  productId: string,
  quantite: number,
) {
  const produit = await chargerProduitActif(prisma, productId);
  verifierQuantite(quantite, quantiteMaximale(produit));

  // updateMany : on ne modifie que la ligne du panier DE CET UTILISATEUR
  const resultat = await prisma.cartItem.updateMany({
    where: { productId, cart: { userId } },
    data: { quantity: quantite },
  });
  if (resultat.count === 0) throw new PanierError("Ce produit n'est plus dans votre panier.");
}

// --------------------- Fonction de retrait du panier -----------------------//
export async function retirerDuPanier(prisma: PrismaClient, userId: string, productId: string) {
  // deleteMany avec le userId : impossible de retirer un article du panier de quelqu'un d'autre
  await prisma.cartItem.deleteMany({ where: { productId, cart: { userId } } });
}

// -------------- Fonction de comptage des articles du panier ----------------//
// Pour le compteur « Panier (3) » de l'en-tête
export async function nombreArticles(prisma: PrismaClient, userId: string): Promise<number> {
  const resultat = await prisma.cartItem.aggregate({
    where: { cart: { userId } },
    _sum: { quantity: true },
  });
  return resultat._sum.quantity ?? 0;
}