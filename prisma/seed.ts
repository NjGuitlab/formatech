import "dotenv/config";
import { prisma } from "../src/lib/prisma";
import { calculerTaxes } from "../src/lib/taxes";

const JOUR = 24 * 60 * 60 * 1000;
const dans = (jours: number, heure = 18) => {
  const d = new Date(Date.now() + jours * JOUR);
  d.setHours(heure, 0, 0, 0);
  return d;
};

async function vider() {
  // TRUNCATE ... CASCADE vide aussi toutes les tables qui en dépendent.
  // À n'utiliser QUE dans le seed, sur une base de développement.
  await prisma.$executeRawUnsafe(`
TRUNCATE "User", "Product", "Certification", "Topic", "Plan", "WebhookEvent"
RESTART IDENTITY CASCADE
`);
}

async function main() {
  await vider();
  // --- Utilisateurs : un par rôle (adresses fictives @exemple.ca uniquement) ---
  const admin = await prisma.user.create({
    data: {
      clerkId: "seed_admin",
      email: "admin@exemple.ca",
      firstName: "Amina",
      lastName: "Gagnon",
      role: "ADMIN",
    },
  });
  const client = await prisma.user.create({
    data: {
      clerkId: "seed_client",
      email: "client@exemple.ca",
      firstName: "Yoann",
      lastName: "Tremblay",
      role: "USER",
    },
  });
  const formateur = await prisma.user.create({
    data: {
      clerkId: "seed_formateur",
      email: "formateur@exemple.ca",
      firstName: "Karim",
      lastName: "Roy",
      role: "INSTRUCTOR",
    },
  });

  // --- Référentiels (certification) ---
  const istqb = await prisma.certification.create({
    data: { code: "ISTQB-CTFL", name: "ISTQB Foundation Level (exemple)" },
  });

  // --- Topics ---
  const [tests, jsTs, react, sql, git] = await Promise.all(
    [
      "Techniques de test",
      "JavaScript et TypeScript",
      "React",
      "SQL et bases de données relationnelles",
      "Git et contrôle de version",
    ].map((name) => prisma.topic.create({ data: { name } })),
  );

  // --- Produits (prix de la grille tarifaire, en cents) ---
  const examen = await prisma.product.create({
    data: {
      slug: "examen-blanc-istqb-1",
      name: "Examen blanc ISTQB n° 1",
      description: "40 questions d'exemple, 60 minutes, correction détaillée.",
      type: "EXAM",
      priceCents: 400,
      status: "ACTIVE",
      isPremiumIncluded: true,
      exam: {
        create: {
          certificationId: istqb.id,
          durationMinutes: 60,
          passingScore: 65,
          totalQuestions: 40,
          active: true,
        },
      },
    },
  });

  // --- Fonction utilitaire : crée un Product QUIZ et sa fiche Quiz ---
  const creerQuiz = (q: {
    slug: string;
    name: string;
    description: string;
    topicId: string;
    priceCents: number;
    isPremiumIncluded: boolean;
  }) =>
    prisma.product.create({
      data: {
        slug: q.slug,
        name: q.name,
        description: q.description,
        type: "QUIZ",
        priceCents: q.priceCents,
        status: "ACTIVE",
        isPremiumIncluded: q.isPremiumIncluded,
        quiz: {
          create: {
            topicId: q.topicId,
            description: q.description,
            totalQuestions: 10,
            active: true,
          },
        },
      },
      include: { quiz: true }, // donne directement accès à la fiche Quiz
    });

  // --- 5 quiz gratuits (§3.3 et §13.3) ---
  await creerQuiz({
    slug: "quiz-gratuit-typescript-types",
    name: "Quiz gratuit : types TypeScript",
    description: "Exemple : types de base et inférence.",
    topicId: jsTs.id,
    priceCents: 0,
    isPremiumIncluded: false,
  });
  await creerQuiz({
    slug: "quiz-gratuit-async-await",
    name: "Quiz gratuit : async/await",
    description: "Exemple : promesses et asynchrone.",
    topicId: jsTs.id,
    priceCents: 0,
    isPremiumIncluded: false,
  });
  await creerQuiz({
    slug: "quiz-gratuit-react-hooks",
    name: "Quiz gratuit : hooks React",
    description: "Exemple : useState et useEffect.",
    topicId: react.id,
    priceCents: 0,
    isPremiumIncluded: false,
  });
  await creerQuiz({
    slug: "quiz-gratuit-sql-jointures",
    name: "Quiz gratuit : jointures SQL",
    description: "Exemple : INNER et LEFT JOIN.",
    topicId: sql.id,
    priceCents: 0,
    isPremiumIncluded: false,
  });
  await creerQuiz({
    slug: "quiz-gratuit-git-branches",
    name: "Quiz gratuit : branches Git",
    description: "Exemple : branches et merge.",
    topicId: git.id,
    priceCents: 0,
    isPremiumIncluded: false,
  });

  // Les quiz du pack ne sont pas vendus seuls (§3.2 : aucun prix unitaire).
  // priceCents = 0 ici ne veut PAS dire gratuit : l'accès passe par le pack ou Premium.
  const PRIX_QUIZ_PACK = 0;
  const quizDuPack = await Promise.all([
    creerQuiz({
      slug: "quiz-techniques-de-test",
      name: "Quiz : techniques de test",
      description: "Exemple : techniques boîte noire.",
      topicId: tests.id,
      priceCents: PRIX_QUIZ_PACK,
      isPremiumIncluded: true,
    }),
    creerQuiz({
      slug: "quiz-tests-unitaires",
      name: "Quiz : tests unitaires",
      description: "Exemple : tests unitaires.",
      topicId: tests.id,
      priceCents: PRIX_QUIZ_PACK,
      isPremiumIncluded: true,
    }),
    creerQuiz({
      slug: "quiz-vitest",
      name: "Quiz : Vitest",
      description: "Exemple : Vitest.",
      topicId: tests.id,
      priceCents: PRIX_QUIZ_PACK,
      isPremiumIncluded: true,
    }),
    creerQuiz({
      slug: "quiz-junit",
      name: "Quiz : JUnit",
      description: "Exemple : JUnit.",
      topicId: tests.id,
      priceCents: PRIX_QUIZ_PACK,
      isPremiumIncluded: true,
    }),
    creerQuiz({
      slug: "quiz-tests-loi-25",
      name: "Quiz : tests et Loi 25",
      description: "Exemple : tester la protection des données.",
      topicId: tests.id,
      priceCents: PRIX_QUIZ_PACK,
      isPremiumIncluded: true,
    }),
  ]);

  // --- Le pack (§3.2 : 10 $) ---
  const pack = await prisma.product.create({
    data: {
      slug: "pack-5-quiz-techniques-de-test",
      name: "Pack de cinq quiz : techniques de test",
      description: "Cinq quiz d'exemple pour réviser les techniques de test.",
      type: "QUIZ_PACK",
      priceCents: 1_000,
      status: "ACTIVE",
      isPremiumIncluded: true,
    },
  });

  const fichePack = await prisma.quizPack.create({
    data: { productId: pack.id, description: "Quiz regroupés par thème" },
  });

  await prisma.quizPackItem.createMany({
    data: quizDuPack.map((produit, index) => ({
      quizPackId: fichePack.id,
      quizId: produit.quiz!.id, // id de la fiche Quiz, pas du Product
      position: index + 1,
    })),
  });

  // Conférence avec PEU de places : sert au script de concurrence (T-08)
  // Prix à ajuster selon la grille tarifaire du cahier.
  await prisma.product.create({
    data: {
      slug: "conference-reussir-istqb",
      name: "Conférence : réussir l'ISTQB du premier coup",
      description: "Conférence en ligne de 90 minutes, places limitées.",
      type: "CONFERENCE",
      priceCents: 2_500,
      status: "ACTIVE",
      isPremiumIncluded: true,
      conference: {
        create: {
          instructorId: formateur.id,
          audience: "STUDENT",
          startsAt: dans(14),
          durationMinutes: 90,
          maxParticipants: 3,
          location: "En ligne",
        },
      },
    },
  });

  await prisma.product.create({
    data: {
      slug: "conference-entreprise",
      name: "Conférence entreprise (2 heures)",
      description:
        "Conférence privée de deux heures pour une équipe, jusqu'à 30 participants.",
      type: "CONFERENCE",
      priceCents: 500_000,
      status: "ACTIVE",
      conference: {
        create: {
          instructorId: formateur.id,
          audience: "ENTERPRISE",
          startsAt: dans(30, 13),
          durationMinutes: 120,
          maxParticipants: 30,
          location: "Chez le client",
        },
      },
    },
  });

  // Deux créneaux de mentorat (un produit = un créneau)
  for (const [i, jours] of [
    [1, 3],
    [2, 4],
  ] as const) {
    await prisma.product.create({
      data: {
        slug: `mentorat-creneau-${i}`,
        name: `Mentorat individuel — créneau ${i}`,
        description: "Séance individuelle de 60 minutes avec un formateur.",
        type: "MENTORING",
        priceCents: 15_000,
        status: "ACTIVE",
        mentoringSlot: {
          create: {
            mentorId: formateur.id,
            startsAt: dans(jours, 10),
            durationMinutes: 60,
          },
        },
      },
    });
  }
  // Un produit en brouillon : ne doit PAS apparaître dans le catalogue
  await prisma.product.create({
    data: {
      slug: "examen-blanc-istqb-2",
      name: "Examen blanc ISTQB n° 2 (brouillon)",
      description: "En préparation.",
      type: "EXAM",
      priceCents: 400,
      status: "DRAFT",
      exam: {
        create: {
          certificationId: istqb.id,
          durationMinutes: 60,
          passingScore: 65,
          totalQuestions: 40,
        },
      },
    },
  });
  // --- Plans (page de tarifs) ---
  await prisma.plan.create({
    data: {
      slug: "premium",
      name: "Premium",
      position: 1,
      monthlyPriceCents: 3_000,
      description: "Tout le contenu d'apprentissage, sans limite.",
      features: [
        "Tous les examens blancs",
        "Tous les packs de quiz",
        "Les conférences individuelles",
        "Le mentorat reste payant à la séance",
      ],
    },
  });

  // --- Une commande payée (avec ses lignes figées) et le droit d'accès ---
  const t = calculerTaxes(examen.priceCents);
  const commande = await prisma.order.create({
    data: {
      userId: client.id,
      status: "PAID",
      paidAt: new Date(),
      subtotalCents: t.sousTotalCents,
      discountCents: 0,
      tpsCents: t.tpsCents,
      tvqCents: t.tvqCents,
      totalCents: t.totalCents,
      items: {
        create: {
          productId: examen.id,
          productName: examen.name,
          unitPriceCents: examen.priceCents,
          quantity: 1,
          subtotalCents: examen.priceCents,
        },
      },
    },
  });
  await prisma.accessGrant.create({
    data: {
      userId: client.id,
      productId: examen.id,
      sourceType: "PURCHASE",
      sourceId: commande.id,
    },
  });
  console.log(`Seed terminé : 3 utilisateurs (admin ${admin.email}, client ${client.email}), 17 produits,
1 plan, 1 commande.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
