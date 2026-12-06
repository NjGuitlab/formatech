import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { calculerTaxes, dollars } from "@/lib/taxes";
import { listerPlansActifs } from "@/lib/catalogue";

export default function PageTarifs() {
  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-3xl font-semibold">Tarifs</h1>
      <p className="mt-1 text-zinc-600">
        Abonnement mensuel, sans engagement. Les taxes du Québec sont ajoutées
        au prix.
      </p>
      <Suspense fallback={<p className="mt-6">Chargement des tarifs…</p>}>
        <ListePlans />
      </Suspense>
    </main>
  );
}

async function ListePlans() {
  await connection();
  const plans = await listerPlansActifs(prisma);
  if (plans.length === 0)
    return (
      <p className="mt-6">
        Aucun abonnement n&apos;est proposé pour le moment.
      </p>
    );

  return (
    <ul className="mt-6 grid gap-4 sm:grid-cols-2">
      {plans.map((plan) => {
        const t = calculerTaxes(plan.monthlyPriceCents);
        return (
          <li key={plan.id} className="rounded-lg border bg-white p-6">
            <h2 className="text-xl font-semibold">{plan.name}</h2>
            <p className="mt-1 text-zinc-600">{plan.description}</p>
            <p className="mt-4 text-2xl font-bold">
              {dollars(t.sousTotalCents)}{" "}
              <span className="text-base font-normal">/ mois avant taxes</span>
            </p>
            <p className="text-sm">
              TPS {dollars(t.tpsCents)} · TVQ {dollars(t.tvqCents)} ·{" "}
              <strong>{dollars(t.totalCents)} / mois taxes comprises</strong>
            </p>
            <ul className="mt-4 list-disc pl-5">
              {plan.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <button
              type="button"
              disabled
              className="mt-4 rounded border px-3 py-1.5 opacity-50"
            >
              Bientôt disponible
            </button>
          </li>
        );
      })}
    </ul>
  );
}
