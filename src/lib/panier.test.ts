import { describe, expect, it } from "vitest";
import { QUANTITE_MAX, quantiteMaximale } from "./panier";

// --------------- Tests de la quantité maximale par produit -----------------//
describe("quantiteMaximale", () => {
  // ------------------- Test du contenu numérique ---------------------------//
  // Un examen, un quiz ou un pack ne s'achète qu'une fois
  it("contenu numérique (examen, quiz, pack) : 1 seule fois", () => {
    expect(quantiteMaximale({ conference: null, mentoringSlot: null })).toBe(1);
  });

  // ------------- Test des places restantes d'une conférence ----------------//
  // 20 places, 17 prises : il en reste 3
  it("conférence : les places restantes", () => {
    expect(quantiteMaximale({ conference: { maxParticipants: 20, seatsTaken: 17 }, mentoringSlot: null })).toBe(3);
  });

  // ---------------- Test du plafond de 10 par commande ---------------------//
  // Même avec 100 places libres, on ne dépasse pas QUANTITE_MAX
  it("conférence : jamais plus de 10, même s'il reste beaucoup de places", () => {
    expect(quantiteMaximale({ conference: { maxParticipants: 100, seatsTaken: 0 }, mentoringSlot: null })).toBe(QUANTITE_MAX);
  });

  // ------------- Test d'une conférence sans limite de places ---------------//
  // maxParticipants = null : seul le plafond général s'applique
  it("conférence sans limite de places : 10", () => {
    expect(quantiteMaximale({ conference: { maxParticipants: null, seatsTaken: 5 }, mentoringSlot: null })).toBe(QUANTITE_MAX);
  });

  // ------------------ Test d'une conférence complète -----------------------//
  // Complète ou en trop (25/20) : 0, jamais un nombre négatif
  it("conférence complète : 0, jamais un nombre négatif", () => {
    expect(quantiteMaximale({ conference: { maxParticipants: 20, seatsTaken: 20 }, mentoringSlot: null })).toBe(0);
    expect(quantiteMaximale({ conference: { maxParticipants: 20, seatsTaken: 25 }, mentoringSlot: null })).toBe(0);
  });

  // ---------------- Test d'un créneau de mentorat --------------------------//
  // Libre (AVAILABLE) : 1 ; déjà réservé (HELD) : 0
  it("mentorat : 1 si le créneau est libre, 0 sinon", () => {
    expect(quantiteMaximale({ conference: null, mentoringSlot: { status: "AVAILABLE" } })).toBe(1);
    expect(quantiteMaximale({ conference: null, mentoringSlot: { status: "HELD" } })).toBe(0);
  });
});