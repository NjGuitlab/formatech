// Preuve qu'il n'y a aucune survente : 20 acheteurs simultanés pour 3 places.
// Lancer avec : npx tsx scripts/essai-concurrence.ts
import "dotenv/config";
import { prisma } from "../src/lib/prisma";
import { creerCommande } from "../src/lib/commandes";

const TENTATIVES = 20;
const PLACES = 3;
const PREFIXE = "essai-concurrence";

async function nettoyer() {
  const produits = await prisma.product.findMany({
    where: { slug: { startsWith: PREFIXE } },
    select: { id: true },
  });
  const ids = produits.map((p) => p.id);
  await prisma.conferenceParticipation.deleteMany({ where: { conference: { productId: { in: ids } } } });
  await prisma.order.deleteMany({ where: { items: { some: { productId: { in: ids } } } } });
  await prisma.product.deleteMany({ where: { id: { in: ids } } });
  await prisma.user.deleteMany({ where: { email: { startsWith: PREFIXE } } });
}

async function main() {
  await nettoyer();

  const formateur = await prisma.user.findUniqueOrThrow({ where: { email: "formateur@exemple.ca" } });

  // Une conférence de 3 places
  const produit = await prisma.product.create({
    data: {
      slug: `${PREFIXE}-conference`,
      name: "Essai : conférence de 3 places",
      description: "Produit d'essai",
      type: "CONFERENCE",
      priceCents: 2_500,
      status: "ACTIVE",
      conference: {
        create: {
          instructorId: formateur.id,
          audience: "STUDENT",
          startsAt: new Date(Date.now() + 7 * 864e5),
          durationMinutes: 60,
          maxParticipants: PLACES,
        },
      },
    },
    include: { conference: true },
  });

  // 20 acheteurs différents, chacun avec cette conférence dans son panier
  const acheteurs = [];
  for (let i = 1; i <= TENTATIVES; i++) {
    acheteurs.push(
      await prisma.user.create({
        data: {
          clerkId: `${PREFIXE}-${i}`,
          email: `${PREFIXE}-${i}@exemple.ca`,
          firstName: "Essai",
          lastName: `${i}`,
          cart: { create: { items: { create: { productId: produit.id, quantity: 1 } } } },
        },
      }),
    );
  }

  console.log(`${TENTATIVES} tentatives simultanées pour ${PLACES} places...`);

  // Toutes les transactions partent EN MÊME TEMPS
  const resultats = await Promise.allSettled(acheteurs.map((a) => creerCommande(prisma, a.id)));

  const reussies = resultats.filter((r) => r.status === "fulfilled").length;
  const raisons = resultats
    .filter((r): r is PromiseRejectedResult => r.status === "rejected")
    .map((r) => (r.reason as Error).message);

  const conference = await prisma.conference.findUniqueOrThrow({ where: { id: produit.conference!.id } });
  const commandes = await prisma.order.count({ where: { items: { some: { productId: produit.id } } } });

  console.log(`Ventes réussies : ${reussies}`);
  console.log(`Refusées : ${raisons.length} (${[...new Set(raisons)].join(" | ")})`);
  console.log(`Places : ${conference.seatsTaken} sur ${conference.maxParticipants}`);
  console.log(`Commandes en base : ${commandes}`);
  console.log(conference.seatsTaken <= PLACES && commandes === reussies ? "✅ Aucune survente" : "❌ SURVENTE");

  await nettoyer();
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());