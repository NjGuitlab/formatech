import { describe, expect, it } from "vitest";
import { EXPIRATION_SECONDES, parametresCheckout, type CommandePourCheckout } from "./paiement";

// ----------------------- Commande d'exemple : examen à 4 $ -----------------//
const examen: CommandePourCheckout = {
  id: "cm4commandeexemple000001",
  tpsCents: 20,
  tvqCents: 40,
  totalCents: 460,
  discountCents: 0,
  items: [{ productName: "Examen blanc ISTQB n° 1", unitPriceCents: 400, quantity: 1 }],
};
const MAINTENANT = Date.UTC(2026, 11, 10, 15, 0, 0);

describe("parametresCheckout", () => {
  // --------------------- Test des lignes envoyées à Stripe -----------------//
  it("une ligne par produit, puis TPS et TVQ, en cents", () => {
    const p = parametresCheckout(examen, "client@exemple.ca", "http://localhost:3000", MAINTENANT);
    expect(p.line_items?.map((l) => l.price_data?.unit_amount)).toEqual([400, 20, 40]);
    expect(p.line_items?.every((l) => l.price_data?.currency === "cad")).toBe(true);
  });

  // ------------------- Test du lien entre la session et la commande --------//
  it("relie la session à la commande", () => {
    const p = parametresCheckout(examen, "client@exemple.ca", "http://localhost:3000", MAINTENANT);
    expect(p.client_reference_id).toBe(examen.id);
    expect(p.metadata?.orderId).toBe(examen.id);
    expect(p.payment_intent_data?.metadata?.orderId).toBe(examen.id);
    expect(p.success_url).toContain("{CHECKOUT_SESSION_ID}");
    expect(p.cancel_url).toContain(`commande=${examen.id}`);
  });

  // ------------------------ Test de l'expiration ---------------------------//
  it("expire 31 minutes plus tard, en secondes", () => {
    const p = parametresCheckout(examen, "client@exemple.ca", "http://localhost:3000", MAINTENANT);
    expect(p.expires_at).toBe(MAINTENANT / 1000 + EXPIRATION_SECONDES);
  });

  // --------------------- Test des montants incohérents ---------------------//
  it("refuse une commande dont les lignes ne donnent pas le total", () => {
    expect(() => parametresCheckout({ ...examen, totalCents: 999 }, "c@exemple.ca", "http://x")).toThrow(/incohérents/);
  });

  // ------------------------ Test d'une commande gratuite -------------------//
  it("refuse une commande à 0 $", () => {
    expect(() => parametresCheckout({ ...examen, totalCents: 0 }, "c@exemple.ca", "http://x")).toThrow(/gratuite/);
  });
});