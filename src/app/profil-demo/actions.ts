"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

const profilSchema = z.enum(["client", "admin"]);

export async function changerProfil(formData: FormData) {
  // Bascule de démo : n'importe qui pourrait devenir admin → jamais en production
  if (process.env.NODE_ENV === "production") {
    throw new Error("Changement de profil indisponible.");
  }

  const resultat = profilSchema.safeParse(formData.get("profil"));
  if (!resultat.success) {
    return;
  }

  (await cookies()).set("profil-demo", resultat.data, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  redirect("/");
}
