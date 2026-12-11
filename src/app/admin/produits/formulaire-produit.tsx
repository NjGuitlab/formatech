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
      className="flex h-full flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm"
    >
      <input type="hidden" name="productId" value={produit.id} />
      <h2 className="text-lg font-semibold text-zinc-900">{produit.nom}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={id("prix")}
            className="mb-1 block text-sm font-medium text-zinc-800"
          >
            Prix avant taxes ($)
          </label>
          <input
            id={id("prix")}
            name="prix"
            inputMode="decimal"
            defaultValue={produit.prix}
            className="block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm tabular-nums placeholder:text-zinc-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/30"
            aria-describedby={id("prix-erreur")}
          />
          <p
            id={id("prix-erreur")}
            role="alert"
            className="mt-1 text-sm font-medium text-red-800"
          >
            {etat.erreurs?.prix?.[0]}
          </p>
        </div>
        <div>
          <label
            htmlFor={id("statut")}
            className="mb-1 block text-sm font-medium text-zinc-800"
          >
            Statut
          </label>
          <select
            id={id("statut")}
            name="statut"
            defaultValue={produit.statut}
            className="block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/30"
          >
            <option value="DRAFT">Brouillon</option>
            <option value="ACTIVE">Actif</option>
            <option value="INACTIVE">Retiré</option>
          </select>
        </div>
      </div>
      <div className="mt-auto flex flex-wrap items-center justify-end gap-3">
        <button
          type="submit"
          disabled={enCours}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none sm:w-auto"
        >
          {enCours ? "Enregistrement…" : "Enregistrer"}
        </button>
        {etat.message && (
          <p
            role="status"
            className="w-full rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
          >
            {etat.message}
          </p>
        )}
        {etat.erreur && (
          <p
            role="alert"
            className="w-full rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {etat.erreur}
          </p>
        )}
      </div>
    </form>
  );
}
