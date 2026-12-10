// Simule un webhook Stripe signé, sans passer par Stripe.
// npx tsx scripts/simuler-webhook.ts                       → paiement réussi de la plus ancienne commande PENDING
// npx tsx scripts/simuler-webhook.ts --fois 3              → le MÊME événement 3 fois (idempotence)
// npx tsx scripts/simuler-webhook.ts --montant 1           → montant falsifié (anomalie)
// npx tsx scripts/simuler-webhook.ts --fausse-signature    → réponse 400
// npx tsx scripts/simuler-webhook.ts --commande <id>       → vise une commande précise
// npx tsx scripts/simuler-webhook.ts expired               → session expirée (places rendues)
import "dotenv/config";
import Stripe from "stripe";
import { prisma } from "../src/lib/prisma";

const URL_WEBHOOK = "http://localhost:3000/api/webhooks/stripe";
const SECRET = process.env.STRIPE_WEBHOOK_SECRET ?? "";
// Aucun appel à l'API Stripe : ce client sert seulement à signer
const stripe = new Stripe("sk_test_signature_locale_seulement");

const args = process.argv.slice(2);
const option = (nom: string) => {
    const i = args.indexOf(nom);
    return i === -1 ? undefined : args[i + 1];
};
const type = args[0] === "expired" ? "checkout.session.expired" : "checkout.session.completed";
const fois = Number(option("--fois") ?? 1);
const montantForce = option("--montant");
const fausseSignature = args.includes("--fausse-signature");

async function main() {
    // 1. La commande visée : --commande <id>, sinon la plus ancienne PENDING
    const id = option("--commande");
    const commande = id
        ? await prisma.order.findUniqueOrThrow({ where: { id } })
        : await prisma.order.findFirstOrThrow({ where: { status: "PENDING" }, orderBy: { createdAt: "asc" } });
    console.log(`Commande ${commande.id} : ${commande.status}, ${commande.totalCents} ¢`);

    // 2. Un événement qui ressemble à celui de Stripe
    const evenement = {
        id: `evt_simule_${Date.now()}`, // le même identifiant pour chaque envoi : test d'idempotence
        object: "event",
        type,
        created: Math.floor(Date.now() / 1000),
        livemode: false,
        data: {
            object: {
                id: commande.stripeSessionId ?? `cs_test_simule_${Date.now()}`,
                object: "checkout.session",
                currency: "cad",
                payment_status: type === "checkout.session.completed" ? "paid" : "unpaid",
                amount_total: montantForce ? Number(montantForce) : commande.totalCents,
                client_reference_id: commande.id,
                metadata: { orderId: commande.id },
            },
        },
    };
    const corps = JSON.stringify(evenement);

    // 3. La signature, calculée comme Stripe le fait (ou avec un faux secret)
    const signature = stripe.webhooks.generateTestHeaderString({
        payload: corps,
        secret: fausseSignature ? "whsec_faux_secret" : SECRET,
    });

    // 4. L'envoi, une ou plusieurs fois
    for (let i = 1; i <= fois; i++) {
        const reponse = await fetch(URL_WEBHOOK, {
            method: "POST",
            headers: { "Content-Type": "application/json", "stripe-signature": signature },
            body: corps,
        });
        console.log(`Envoi ${i} → HTTP ${reponse.status} ${await reponse.text()}`);
    }

    const apres = await prisma.order.findUniqueOrThrow({ where: { id: commande.id } });
    console.log(`Après : commande ${apres.status}`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(() => prisma.$disconnect());