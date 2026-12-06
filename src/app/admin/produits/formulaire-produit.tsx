"use client";

import { useActionState } from "react";
import { actionModifierProduit, type EtatProduit } from "./actions";

const etatInitial: EtatProduit = {};

export function FormulaireProduit({
  produit,
}: {
  produit: { id: string; nom: string; prix: string; statut: string };
}) {
  const [etat, action, enCours] = useActionState(
    actionModifierProduit,
    etatInitial,
  );
  const id = (champ: string) => `${champ}-${produit.id}`;

  return (
    <form
      action={action}
      className="flex flex-wrap items-end gap-3 border-t py-3"
    >
      <input type="hidden" name="productId" value={produit.id} />
      <p className="min-w-56 font-medium">{produit.nom}</p>
      <div>
        <label htmlFor={id("prix")} className="block text-sm">
          Prix avant taxes ($)
        </label>
        <input
          id={id("prix")}
          name="prix"
          inputMode="decimal"
          defaultValue={produit.prix}
          className="w-28 rounded border px-2 py-1"
          aria-describedby={id("prix-erreur")}
        />
        <p id={id("prix-erreur")} role="alert" className="text-sm text-red-700">
          {etat.erreurs?.prix?.[0]}
        </p>
      </div>
      <div>
        <label htmlFor={id("statut")} className="block text-sm">
          Statut
        </label>
        <select
          id={id("statut")}
          name="statut"
          defaultValue={produit.statut}
          className="rounded border px-2 py-1"
        >
          <option value="DRAFT">Brouillon</option>
          <option value="ACTIVE">Actif</option>
          <option value="INACTIVE">Retiré</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={enCours}
        className="rounded bg-zinc-900 px-3 py-1.5 text-white disabled:opacity-50"
      >
        {enCours ? "Enregistrement…" : "Enregistrer"}
      </button>
      {etat.message && (
        <p role="status" className="text-sm text-emerald-700">
          {etat.message}
        </p>
      )}
      {etat.erreur && (
        <p role="alert" className="text-sm text-red-700">
          {etat.erreur}
        </p>
      )}
    </form>
  );
}
