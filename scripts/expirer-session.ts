// Expire une session Checkout pour tester checkout.session.expired.
//   npx tsx scripts/expirer-session.ts cs_test_...  → cette session
//   npx tsx scripts/expirer-session.ts              → la session de la plus récente commande PENDING
import "dotenv/config";
import Stripe from "stripe";
import { prisma } from "../src/lib/prisma";

// Pas d'import de src/lib/stripe.ts : il est « server-only » et refuse de s'exécuter hors de Next.js
const cle = process.env.STRIPE_SECRET_KEY;
if (!cle?.startsWith("sk_test_")) {
  console.error("STRIPE_SECRET_KEY doit être une clé de TEST (sk_test_…)");
  process.exit(1);
}
const stripe = new Stripe(cle);

async function main() {
  let sessionId = process.argv[2];

  if (!sessionId) {
    const commande = await prisma.order.findFirst({
      where: { status: "PENDING", stripeSessionId: { not: null } },
      orderBy: { createdAt: "desc" },
    });
    sessionId = commande?.stripeSessionId ?? "";
  }

  if (!sessionId.startsWith("cs_")) {
    console.error("Aucune session à expirer. Usage : npx tsx scripts/expirer-session.ts cs_test_…");
    process.exit(1);
  }

  const session = await stripe.checkout.sessions.expire(sessionId);
  console.log(`Session ${session.id} : ${session.status}`);
  console.log("Avec « stripe listen » actif, le webhook va annuler la commande et rendre les places.");
}

main()
  .catch((e) => {
    console.error(e.message);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());