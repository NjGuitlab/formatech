// - les champs vides sont retirés (Zod affiche alors « obligatoire »)
// - les champs techniques ajoutés par Next.js ($ACTION_...) sont ignorés,
//   sinon z.strictObject les refuserait
export function formulaireEnObjet(formData: FormData): Record<string, string> {
  const objet: Record<string, string> = {};
  for (const [nom, valeur] of formData.entries()) {
    if (nom.startsWith("$")) continue;
    if (typeof valeur === "string" && valeur.trim() !== "") objet[nom] = valeur.trim();
  }
  return objet;
}
