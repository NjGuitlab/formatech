import Image from "next/image";
import Link from "next/link";

// Les offres présentées sur la page d'accueil (sans prix : ils sont lus en base sur /catalogue et /tarifs)
const OFFRES = [
  {
    titre: "Examens blancs",
    description: "Des examens associés à une certification précise.",
  },
  {
    titre: "Quiz thématiques",
    description: "Une correction immédiate avec des explications.",
  },
  {
    titre: "Conférences",
    description: "Animées par des formateurs, aussi offertes aux entreprises.",
  },
  {
    titre: "Mentorat individuel",
    description: "Une séance d’une heure avec un formateur.",
  },
] as const;

export default function Accueil() {
  return (
    <main>
      {/* Bloc d'accroche */}
      <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <Image src="/formatech-logo.png" width={56} height={56} alt="" />
              <span className="text-2xl font-bold tracking-tight text-indigo-700">
                FormaTech
              </span>
            </div>
            <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700">
              Préparation aux certifications
            </p>
            <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              Réussissez vos certifications en développement logiciel
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              Examens blancs, quiz thématiques, conférences et mentorat individuel
              réunis au même endroit. Payez à l’unité ou passez à Premium,
              selon votre rythme.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/catalogue"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-800 motion-reduce:transition-none sm:w-auto"
              >
                Voir le catalogue
              </Link>
              <Link
                href="/tarifs"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 shadow-sm transition-colors hover:bg-zinc-50 motion-reduce:transition-none sm:w-auto"
              >
                Voir les tarifs
              </Link>
            </div>
          </div>
          <Image
            src="/accueil-hero.png"
            width={1200}
            height={900}
            priority
            alt=""
            className="h-auto w-full"
          />
        </div>
      </section>

      {/* Types d'offres (texte statique) */}
      <section className="border-y border-zinc-200 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {OFFRES.map((offre) => (
              <li
                key={offre.titre}
                className="flex h-full flex-col rounded-xl border border-zinc-200 bg-white p-6 shadow-sm"
              >
                <span
                  aria-hidden="true"
                  className="mb-4 block h-1 w-10 rounded-full bg-indigo-700"
                />
                <h2 className="text-lg font-semibold text-zinc-900">{offre.titre}</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {offre.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
