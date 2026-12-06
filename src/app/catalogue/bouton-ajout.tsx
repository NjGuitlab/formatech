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
    <form action={action} className="mt-3 flex flex-wrap items-end gap-2">
      <input type="hidden" name="productId" value={productId} />
      {quantiteMax > 1 ? (
        <div>
          <label htmlFor={idChamp} className="block text-sm">
            Quantité
          </label>
          <input
            id={idChamp}
            name="quantite"
            type="number"
            min={1}
            max={quantiteMax}
            defaultValue={1}
            className="w-20 rounded border px-2 py-1"
          />
        </div>
      ) : (
        <input type="hidden" name="quantite" value="1" />
      )}
      <button
        type="submit"
        disabled={enCours}
        className="rounded bg-zinc-900 px-3 py-1.5 text-white disabled:opacity-50"
      >
        {enCours ? "Ajout…" : "Ajouter au panier"}
      </button>
      {etat.message && (
        <p role="status" className="w-full text-sm text-emerald-700">
          {etat.message}
        </p>
      )}
      {etat.erreur && (
        <p role="alert" className="w-full text-sm text-red-700">
          {etat.erreur}
        </p>
      )}
      {etat.erreurs?.quantite?.map((m) => (
        <p key={m} role="alert" className="w-full text-sm text-red-700">
          {m}
        </p>
      ))}
    </form>
  );
}
