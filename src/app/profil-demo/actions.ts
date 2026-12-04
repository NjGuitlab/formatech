"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

const profilSchema = z.enum(["client", "admin"]);

export async function changerProfil(formData: FormData) {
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
