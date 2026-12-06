import type { PrismaClient } from "@/app/generated/prisma/client";

const PAR_PAGE = 20; // Le nombre de commandes affichées par page

// Erreur PRÉVUE, dont le message peut être montré à l'admin
export class AdminError extends Error {}

// La fonction pour obtenir toutes les commandes
export async function listerCommandes(prisma: PrismaClient, page: number) {
  const [commandes, total] = await prisma.$transaction([
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAR_PAGE, // On skip les commandes des pages précédentes
      take: PAR_PAGE,
      select: {
        id: true,
        status: true,
        totalCents: true,
        createdAt: true,
        paidAt: true,
        stripeSessionId: true,
        user: { select: { email: true } },
        _count: { select: { items: true } }, // Nombre de lignes dans la commande
      },
    }),
    prisma.order.count(),
  ]);
  return { commandes, pages: Math.max(1, Math.ceil(total / PAR_PAGE)) };
}

// Fonction pour une liste paginée de produits
export async function listerProduits(prisma: PrismaClient) {
  return prisma.product.findMany({
    orderBy: [{ type: "asc" }, { name: "asc" }],
    select: {
      id: true,
      name: true,
      type: true,
      priceCents: true,
      status: true,
    },
  });
}

// Seuls les champs autorisés sont écrits : pas d'assignation de masse
export async function modifierProduit(
  prisma: PrismaClient,
  donnees: {
    productId: string;
    prix: number;
    statut: "DRAFT" | "ACTIVE" | "INACTIVE";
  },
) {
  const resultat = await prisma.product.updateMany({
    where: { id: donnees.productId },
    data: { priceCents: donnees.prix, status: donnees.statut },
  });
  // Les commandes déjà passées gardent leur prix figé (RM-11)

  if (resultat.count === 0) throw new AdminError("Produit introuvable.");
  // Les commandes déjà passées gardent leur prix figé (RM-11)
}
