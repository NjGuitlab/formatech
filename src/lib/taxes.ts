// RM-03 : TPS 5 % et TVQ 9,975 % calculées en cents sur le montant après rabais,
// arrondies taxe par taxe au cent le plus proche. Tout le calcul se fait en entiers.

export type Totaux = {
  sousTotalCents: number;
  rabaisCents: number;
  baseCents: number;
  tpsCents: number;
  tvqCents: number;
  totalCents: number;
};

// Taux exprimés en cent-millièmes (parts de 100 000) pour rester en nombres entiers
const TPS = 5_000; // 5 % en cents
const TVQ = 9_975; // 9,975 % en cents
const DENOMINATEUR = 100_000; // pour convertir les taux en pourcentage

// Montant max accepté par stripe pour un paiement (999 999,99 $)
export const MONTANT_MAX_CENTS = 99_999_999;

// Verifie que le montant est un entier positif et ne dépasse pas le maximum accepté par Stripe
function verifierMontant(nom: string, valeur: number): number {
  if (!Number.isSafeInteger(valeur)) throw new Error(`${nom} doit être un nombre entier de cents`);
  if (valeur < 0) throw new Error(`${nom} ne peut pas être négatif`);
  if (valeur > MONTANT_MAX_CENTS) throw new Error(`${nom} dépasse le montant maximal`);
  return valeur;
}

// Arrondi au cent le plus proche
function taxe(base: number, taux: number): number {
  return Math.floor((base * taux + DENOMINATEUR / 2) / DENOMINATEUR);
}

// Calcul des taxes et du total à partir du sous-total et du rabais
export function calculerTaxes(sousTotalCents: number, rabaisCents = 0): Totaux {
  const sousTotal = verifierMontant("sousTotalCents", sousTotalCents);
  const rabais = verifierMontant("rabaisCents", rabaisCents);
  if (rabais > sousTotal) throw new Error("Le rabais ne peut pas dépasser le sous-total");

  const base = sousTotal - rabais;
  const tps = taxe(base, TPS);
  const tvq = taxe(base, TVQ); // la TVQ se calcule sur la base, jamais sur la TPS
  const total = base + tps + tvq;

  if (total > MONTANT_MAX_CENTS) {
    throw new Error("Le total dépasse le montant maximal accepté par Stripe");
  }

  return {
    sousTotalCents: sousTotal,
    rabaisCents: rabais,
    baseCents: base,
    tpsCents: tps,
    tvqCents: tvq,
    totalCents: total,
  };
}

// Convertit des cents en dollars et formate le résultat selon la locale canadienne-française
export function dollars(cents: number): string {
  return (cents / 100).toLocaleString("fr-CA", { style: "currency", currency: "CAD" });
}