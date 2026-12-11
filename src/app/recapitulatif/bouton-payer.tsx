"use client";

import { useActionState } from "react";
import { passerCommande, type EtatPaiement } from "./actions";

const etatInitial: EtatPaiement = {};

export function BoutonPayer() {
  const [etat, action, enCours] = useActionState(passerCommande, etatInitial);

  return (
    <form action={action} className="mt-6 flex flex-col gap-3">
      {/* Message d'erreur au-dessus du bouton */}
      {etat.erreur && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {etat.erreur}
        </p>
      )}
      <button
        type="submit"
        disabled={enCours}
        className="flex w-full items-center justify-center rounded-lg bg-indigo-700 px-4 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none"
      >
        {enCours ? "Création de la commande…" : "Payer"}
      </button>
    </form>
  );
}