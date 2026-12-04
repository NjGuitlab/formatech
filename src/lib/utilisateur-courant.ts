import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

// Provisoire tant que Clerk n'est pas branché : l'utilisateur courant est
// toujours le client de démo créé par prisma/seed.ts.
// Quand Clerk arrivera, seul utilisateurCourant() changera (auth() → clerkId).
const COMPTES_DEMO = {
  client: "client@exemple.ca",
  admin: "admin@exemple.ca",
} as const;

export type ProfilDemo = keyof typeof COMPTES_DEMO;

export async function profilDemo(): Promise<ProfilDemo> {
  const valeur = (await cookies()).get("profil-demo")?.value;
  return valeur === "admin" ? "admin" : "client";
}

// En attendant d'avoir Clerk
export async function utilisateurCourant() {
  const profil = await profilDemo();
  return prisma.user.findUniqueOrThrow({
    where: { email: COMPTES_DEMO[profil] },
    select: { id: true, email: true, firstName: true, role: true },
  });
}

// À appeler au début de CHAQUE page et de CHAQUE Server Action d'administration.
// Ne pas l'appeler dans un try/catch : redirect() fonctionne en lançant une erreur.
export async function exigerAdmin() {
  const utilisateur = await utilisateurCourant();
  if (!utilisateur || utilisateur.role !== "ADMIN") {
    redirect("/acces-refuse");
  }
  return utilisateur;
}
