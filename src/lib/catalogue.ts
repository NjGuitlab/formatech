import type { PrismaClient } from "@/app/generated/prisma/client";
import { quantiteMaximale } from "@/lib/panier";

// Couche métier du catalogue public (US-01, US-04).
// - Prix toujours relus en base (RM-02), en cents entiers (RM-01).
// - Aucune question, option de réponse ni bonne réponse n'est lue ici (RM-17).
// - Catalogue identique pour tous : les droits d'accès (RM-06, RM-15) relèvent d'un autre module.

const champsProduit = {
  id: true,
  slug: true,
  name: true,
  description: true,
  type: true,
  priceCents: true,
  isPremiumIncluded: true,
  conference: {
    select: {
      startsAt: true,
      durationMinutes: true,
      audience: true,
      maxParticipants: true,
      seatsTaken: true,
    },
  },
  mentoringSlot: {
    select: { startsAt: true, durationMinutes: true, status: true },
  },
} as const;

export async function listerProduitsActifs(prisma: PrismaClient) {
  const produits = await prisma.product.findMany({
    where: {
      status: "ACTIVE", // jamais les brouillons ni les produits retirés
      // Les quiz du pack (0 $ mais inclus dans Premium) ne se vendent pas seuls
      NOT: { priceCents: 0, isPremiumIncluded: true },
    },
    orderBy: [{ type: "asc" }, { name: "asc" }],
    select: champsProduit, // on utilise la constante déclarée plus haut pour les champs à sélectionner
  });
  return produits.map((p) => ({ ...p, disponibles: quantiteMaximale(p) }));
}

export async function trouverProduitActif(prisma: PrismaClient, slug: string) {
  const produit = await prisma.product.findFirst({
    where: { slug, status: "ACTIVE" },
    select: champsProduit,
  });
  return produit
    ? { ...produit, disponibles: quantiteMaximale(produit) }
    : null;
}

export async function listerPlansActifs(prisma: PrismaClient) {
  return prisma.plan.findMany({
    where: { active: true },
    orderBy: { position: "asc" },
  });
}

// Pour afficher les noms des types de produits proprement en frontend
export const NOMS_TYPES: Record<string, string> = {
  EXAM: "Examen blanc",
  QUIZ: "Quiz",
  QUIZ_PACK: "Pack de quiz",
  CONFERENCE: "Conférence",
  MENTORING: "Mentorat",
};
