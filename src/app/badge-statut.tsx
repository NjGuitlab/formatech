// Pastille d'affichage du statut d'une commande (purement visuelle)
const STYLES: Record<string, { texte: string; classes: string }> = {
  PENDING: { texte: "En attente de paiement", classes: "bg-amber-100 text-amber-900" },
  PAID: { texte: "Payée", classes: "bg-emerald-100 text-emerald-900" },
  CANCELLED: { texte: "Annulée", classes: "bg-zinc-200 text-zinc-800" },
  FAILED: { texte: "Échouée", classes: "bg-red-100 text-red-900" },
  PARTIALLY_REFUNDED: { texte: "Remboursée en partie", classes: "bg-sky-100 text-sky-900" },
  REFUNDED: { texte: "Remboursée", classes: "bg-sky-100 text-sky-900" },
};

export function BadgeStatut({ statut }: { statut: string }) {
  const s = STYLES[statut] ?? { texte: statut, classes: "bg-zinc-100 text-zinc-800" };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${s.classes}`}>
      {s.texte}
    </span>
  );
}
