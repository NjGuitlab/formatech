"use client";

import { useActionState } from "react";
import { passerCommande, type EtatPaiement } from "./actions";

const etatInitial: EtatPaiement = {};

export function BoutonPayer() {
  const [etat, action, enCours] = useActionState(passerCommande, etatInitial);

  return (
    <form action={action} className="mt-6">
      <button
        type="submit"
        disabled={enCours}
        className="w-full rounded bg-zinc-900 px-4 py-3 text-lg text-white disabled:opacity-50"
      >
        {enCours ? "Création de la commande…" : "Payer"}
      </button>
      {etat.erreur && <p role="alert" className="mt-2 text-red-700">{etat.erreur}</p>}
    </form>
  );
}