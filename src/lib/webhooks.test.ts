import { describe, expect, it } from "vitest";
import { anomalieMontant } from "./webhooks";

describe("anomalieMontant", () => {
  // ----------------------- Test du bon montant -----------------------------//
  it("accepte le montant exact en dollars canadiens", () => {
    expect(anomalieMontant({ currency: "cad", amount_total: 460 }, 460)).toBeNull();
  });

  // -------------------- Test d'un montant différent ------------------------//
  it("signale un montant différent du total de la commande", () => {
    expect(anomalieMontant({ currency: "cad", amount_total: 1 }, 460)).toMatch(/1 ¢ reçus/);
  });

  // ---------------------- Test d'une autre devise --------------------------//
  it("signale une autre devise", () => {
    expect(anomalieMontant({ currency: "usd", amount_total: 460 }, 460)).toMatch(/devise usd/);
  });
});