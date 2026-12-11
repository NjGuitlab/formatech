import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { calculerTaxes, dollars } from "@/lib/taxes";
import { listerPlansActifs } from "@/lib/catalogue";

export default function PageTarifs() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Tarifs
        </h1>
        <p className="mt-2 text-base text-zinc-600 sm:text-lg">
          Abonnement mensuel, sans engagement. Les taxes du Québec sont ajoutées
          au prix.
        </p>
      </header>
      <Suspense
        fallback={
          <p className="mt-10 text-sm text-zinc-600">Chargement des tarifs…</p>
        }
      >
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
      <div className="mt-10 rounded-xl border border-zinc-200 bg-white p-6 py-12 text-center shadow-sm">
        <p className="text-zinc-600">
          Aucun abonnement n’est proposé pour le moment.
        </p>
      </div>
    );

  return (
    <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {plans.map((plan) => {
        const t = calculerTaxes(plan.monthlyPriceCents);
        return (
          <li
            key={plan.id}
            className="flex h-full flex-col rounded-xl border border-zinc-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold text-zinc-900">{plan.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              {plan.description}
            </p>

            <div className="mt-6 border-t border-zinc-200 pt-6">
              <p className="text-zinc-600">
                <span className="text-4xl font-bold tracking-tight text-zinc-900 tabular-nums">
                  {dollars(t.sousTotalCents)}
                </span>{" "}
                <span className="text-sm">/ mois avant taxes</span>
              </p>
              <p className="mt-2 text-sm text-zinc-600 tabular-nums">
                TPS {dollars(t.tpsCents)} · TVQ {dollars(t.tvqCents)}
              </p>
              <p className="text-sm font-semibold text-zinc-900 tabular-nums">
                {dollars(t.totalCents)} / mois taxes comprises
              </p>
            </div>

            <ul className="mt-6 space-y-3 text-sm text-zinc-700">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="font-bold text-emerald-600"
                  >
                    ✓
                  </span>
                  <span className="leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6">
              <button
                type="button"
                disabled
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
              >
                Bientôt disponible
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
