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
    <li className="p-4 sm:p-5">
      <div className="flex items-center gap-4">
        {/* Gauche : nom, prix unitaire × quantité, et modification de la quantité */}
        <div className="min-w-0 flex-1">
          <h2 className="truncate font-semibold text-zinc-900 sm:whitespace-normal">
            {ligne.nom}
          </h2>
          <p className="mt-0.5 text-sm text-zinc-600 tabular-nums">
            {ligne.prixUnitaire} × {ligne.quantite}
          </p>

          {/* Formulaire de modification : seulement si on peut en prendre plus d'un */}
          {ligne.quantiteMax > 1 && (
            <form action={modifier} className="mt-3 flex items-end gap-2">
              <input type="hidden" name="productId" value={ligne.productId} />
              <div>
                <label
                  htmlFor={idChamp}
                  className="mb-1 block text-xs font-medium text-zinc-800"
                >
                  Quantité
                </label>
                <input
                  id={idChamp}
                  name="quantite"
                  type="number"
                  min={1}
                  max={ligne.quantiteMax}
                  defaultValue={ligne.quantite}
                  className="block w-20 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm text-zinc-900 shadow-sm tabular-nums placeholder:text-zinc-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/30"
                />
              </div>
              <button
                type="submit"
                disabled={modifEnCours}
                className="inline-flex items-center justify-center rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-semibold text-zinc-900 shadow-sm transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
              >
                {modifEnCours ? "…" : "Mettre à jour"}
              </button>
            </form>
          )}
        </div>

        {/* Droite : montant de la ligne et retrait */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-6">
          <p className="text-right text-base font-semibold text-zinc-900 tabular-nums">
            {ligne.sousTotal}
          </p>

          {/* Formulaire de retrait */}
          <form action={retirer}>
            <input type="hidden" name="productId" value={ligne.productId} />
            <button
              type="submit"
              disabled={retraitEnCours}
              className="rounded-md px-2.5 py-1.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 hover:text-red-800 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
            >
              {retraitEnCours ? "…" : "Retirer"}
              <span className="sr-only"> {ligne.nom}</span>
            </button>
          </form>
        </div>
      </div>

      {!ligne.disponible && (
        <p
          role="alert"
          className="mt-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          Ce produit n’est plus disponible dans cette quantité.
        </p>
      )}

      {/* Messages d'erreur sous la ligne */}
      {etatModif.erreurs?.quantite?.map((m) => (
        <p
          key={m}
          role="alert"
          className="mt-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {m}
        </p>
      ))}
      {(etatModif.erreur || etatRetrait.erreur) && (
        <p
          role="alert"
          className="mt-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {etatModif.erreur ?? etatRetrait.erreur}
        </p>
      )}
    </li>
  );
}