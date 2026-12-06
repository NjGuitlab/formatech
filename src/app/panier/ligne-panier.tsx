"use client";

import { useActionState } from "react";
import { actionModifier, actionRetirer, type EtatPanier } from "./actions";

// -------------------- Données d'une ligne (déjà formatées) -----------------//
// Les montants arrivent en TEXTE : le navigateur ne reçoit jamais un prix à renvoyer
type Ligne = {
  productId: string;
  nom: string;
  quantite: number;
  quantiteMax: number;
  prixUnitaire: string;
  sousTotal: string;
  disponible: boolean;
};

const etatInitial: EtatPanier = {};

// --------------------- Composant d'une ligne du panier ---------------------//
export function LignePanier({ ligne }: { ligne: Ligne }) {
  const [etatModif, modifier, modifEnCours] = useActionState(actionModifier, etatInitial);
  const [etatRetrait, retirer, retraitEnCours] = useActionState(actionRetirer, etatInitial);
  const idChamp = `quantite-${ligne.productId}`;

  return (
    <li className="rounded-lg border bg-white p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-semibold">{ligne.nom}</h2>
        <p>
          {ligne.prixUnitaire} × {ligne.quantite} = <strong>{ligne.sousTotal}</strong>
        </p>
      </div>
      {!ligne.disponible && (
        <p role="alert" className="text-sm text-red-700">
          Ce produit n’est plus disponible dans cette quantité.
        </p>
      )}

      <div className="mt-2 flex flex-wrap items-end gap-3">
        {/* Formulaire de modification : seulement si on peut en prendre plus d'un */}
        {ligne.quantiteMax > 1 && (
          <form action={modifier} className="flex items-end gap-2">
            <input type="hidden" name="productId" value={ligne.productId} />
            <div>
              <label htmlFor={idChamp} className="block text-sm">
                Quantité
              </label>
              <input
                id={idChamp}
                name="quantite"
                type="number"
                min={1}
                max={ligne.quantiteMax}
                defaultValue={ligne.quantite}
                className="w-20 rounded border px-2 py-1"
              />
            </div>
            <button
              type="submit"
              disabled={modifEnCours}
              className="rounded border px-3 py-1 disabled:opacity-50"
            >
              {modifEnCours ? "…" : "Mettre à jour"}
            </button>
          </form>
        )}

        {/* Formulaire de retrait */}
        <form action={retirer}>
          <input type="hidden" name="productId" value={ligne.productId} />
          <button
            type="submit"
            disabled={retraitEnCours}
            className="rounded border px-3 py-1 disabled:opacity-50"
          >
            {retraitEnCours ? "…" : "Retirer"}
          </button>
        </form>
      </div>

      {/* Messages d'erreur sous la ligne */}
      {etatModif.erreurs?.quantite?.map((m) => (
        <p key={m} role="alert" className="text-sm text-red-700">
          {m}
        </p>
      ))}
      {(etatModif.erreur || etatRetrait.erreur) && (
        <p role="alert" className="text-sm text-red-700">
          {etatModif.erreur ?? etatRetrait.erreur}
        </p>
      )}
    </li>
  );
}