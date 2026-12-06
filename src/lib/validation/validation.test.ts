import { describe, expect, it } from "vitest";
import { formulaireEnObjet } from "./formulaire";
import { ajoutPanierSchema, modificationPanierSchema } from "./panier";
import { pageSchema, slugSchema } from "./parametres";
import { modificationProduitSchema, texteEnCents } from "./produit";

const ID = "cm4produitfictif00000001";

describe("formulaireEnObjet", () => {
  it("retire les champs vides et les champs techniques de Next.js", () => {
    const fd = new FormData();
    fd.append("productId", ` ${ID} `);
    fd.append("quantite", "");
    fd.append("$ACTION_ID_abc", "x");
    expect(formulaireEnObjet(fd)).toEqual({ productId: ID });
  });
});

describe("panier", () => {
  it("quantité par défaut à 1 et conversion du texte en nombre", () => {
    expect(ajoutPanierSchema.parse({ productId: ID })).toEqual({ productId: ID, quantite: 1 });
    expect(ajoutPanierSchema.parse({ productId: ID, quantite: "3" }).quantite).toBe(3);
  });

  it("refuse un prix envoyé par le navigateur (champ en trop)", () => {
    expect(ajoutPanierSchema.safeParse({ productId: ID, price: "1" }).success).toBe(false);
  });

  it.each(["0", "11", "2.5", "abc"])("refuse la quantité %s", (q) => {
    expect(modificationPanierSchema.safeParse({ productId: ID, quantite: q }).success).toBe(false);
  });

  it("refuse un identifiant qui n'est pas un cuid", () => {
    expect(ajoutPanierSchema.safeParse({ productId: "123" }).success).toBe(false);
  });
});

describe("paramètres d'URL", () => {
  it("valide un slug", () => {
    expect(slugSchema.safeParse("examen-istqb-foundation").success).toBe(true);
    expect(slugSchema.safeParse("Mauvais Slug!").success).toBe(false);
  });

  it("une page invalide revient à 1", () => {
    expect(pageSchema.parse("abc")).toBe(1);
    expect(pageSchema.parse("3")).toBe(3);
  });
});

describe("produit", () => {
  it.each([
    ["45,99", 4_599],
    ["45.9", 4_590],
    ["45", 4_500],
  ])("%s → %i cents", (texte, cents) => {
    expect(texteEnCents(texte)).toBe(cents);
  });

  it("refuse un montant mal écrit et un statut inconnu", () => {
    expect(modificationProduitSchema.safeParse({ productId: ID, prix: "45,999", statut: "ACTIVE" }).success).toBe(false);
    expect(modificationProduitSchema.safeParse({ productId: ID, prix: "-5", statut: "ACTIVE" }).success).toBe(false);
    expect(modificationProduitSchema.safeParse({ productId: ID, prix: "10", statut: "PUBLIE" }).success).toBe(false);
  });
});
