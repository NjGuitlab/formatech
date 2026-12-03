import { describe, expect, it } from "vitest";
import { calculerTaxes, dollars } from "./taxes";

describe("calculerTaxes — grille tarifaire de FormaTech (cahier 3.4)", () => {
  it.each([
    // sous-total, TPS, TVQ, total (en cents)
    [400, 20, 40, 460],                 // examen blanc 4,00 $
    [1_000, 50, 100, 1_150],            // pack de quiz 10,00 $
    [3_000, 150, 299, 3_449],           // Premium 30,00 $ (TVQ 299,25 → 299)
    [15_000, 750, 1_496, 17_246],       // mentorat 150,00 $
    [500_000, 25_000, 49_875, 574_875], // conférence entreprise 5 000,00 $
  ])("%i ¢ → TPS %i, TVQ %i, total %i", (sousTotal, tps, tvq, total) => {
    const t = calculerTaxes(sousTotal);
    expect([t.tpsCents, t.tvqCents, t.totalCents]).toEqual([tps, tvq, total]);
  });
});

describe("calculerTaxes — cas limites", () => {
  it("calcule les taxes sur le montant après rabais", () => {
    const t = calculerTaxes(1_000, 200); // 10 $ - 2 $ de rabais
    expect(t.baseCents).toBe(800);
    expect(t.tpsCents).toBe(40);
    expect(t.tvqCents).toBe(80);         // 79,8 → 80
    expect(t.totalCents).toBe(920);
  });

  it("la TVQ n'est pas calculée sur la TPS", () => {
    const t = calculerTaxes(3_000);
    // TVQ sur (base + TPS) donnerait 314 au lieu de 299
    expect(t.tvqCents).toBe(299);
    expect(t.tvqCents).not.toBe(Math.round((3_000 + t.tpsCents) * 0.09975));
  });

  it("vaut zéro pour un produit gratuit", () => {
    expect(calculerTaxes(0).totalCents).toBe(0);
  });

  it("rabais égal au sous-total : total 0", () => {
    expect(calculerTaxes(1_000, 1_000).totalCents).toBe(0);
  });

  it("refuse un montant à virgule", () => {
    expect(() => calculerTaxes(19.99)).toThrow();
  });

  it("refuse NaN et Infinity", () => {
    expect(() => calculerTaxes(NaN)).toThrow();
    expect(() => calculerTaxes(Infinity)).toThrow();
  });

  it("refuse un montant négatif et un rabais trop grand", () => {
    expect(() => calculerTaxes(-1)).toThrow();
    expect(() => calculerTaxes(500, 600)).toThrow();
  });
});

describe("dollars", () => {
  it("affiche au format québécois", () => {
    // toLocaleString utilise des espaces insécables : on les normalise
    expect(dollars(4_599).replace(/\s/g, " ")).toBe("45,99 $");
  });
});