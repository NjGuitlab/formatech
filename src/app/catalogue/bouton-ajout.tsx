"use client";

import { useActionState } from "react";
import { actionAjouter, type EtatPanier } from "@/app/panier/actions";

// Composant de bouton d'ajout au panier dans le catalogue
const etatInitial: EtatPanier = {};

export function BoutonAjout({
  productId,
  quantiteMax,
}: {
  productId: string;
  quantiteMax: number;
}) {
  const [etat, action, enCours] = useActionState(actionAjouter, etatInitial);
  const idChamp = `quantite-${productId}`;

  return (
    <form action={action} className="mt-3 flex flex-wrap items-end gap-3">
      <input type="hidden" name="productId" value={productId} />
      {quantiteMax > 1 ? (
        <div>
          <label
            htmlFor={idChamp}
            className="mb-1 block text-sm font-medium text-zinc-800"
          >
            Quantité
          </label>
          <input
            id={idChamp}
            name="quantite"
            type="number"
            min={1}
            max={quantiteMax}
            defaultValue={1}
            className="block w-20 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm tabular-nums placeholder:text-zinc-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/30"
          />
        </div>
      ) : (
        <input type="hidden" name="quantite" value="1" />
      )}
      <button
        type="submit"
        disabled={enCours}
        className="inline-flex flex-1 items-center sm:flex-none justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
      >
        {enCours ? "Ajout…" : "Ajouter au panier"}
      </button>
      {etat.message && (
        <p
          role="status"
          className="w-full rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800"
        >
          {etat.message}
        </p>
      )}
      {etat.erreur && (
        <p
          role="alert"
          className="w-full rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
        >
          {etat.erreur}
        </p>
      )}
      {etat.erreurs?.quantite?.map((m) => (
        <p
          key={m}
          role="alert"
          className="w-full rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
        >
          {m}
        </p>
      ))}
    </form>
  );
}
