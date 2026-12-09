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
    description: "Une séance d'une heure avec un formateur.",
  },
] as const;

export default function Accueil() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <section className="grid items-center gap-10 py-12 lg:grid-cols-2">
        <div>
          <div className="mb-6 flex items-center gap-3">
            <Image src="/formatech-logo.png" width={56} height={56} alt="" />
            <span className="text-2xl font-semibold tracking-tight">
              FormaTech
            </span>
          </div>
          <p className="text-sm font-medium text-emerald-700">
            Préparation aux certifications
          </p>
          <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight">
            Réussissez vos certifications en développement logiciel
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-zinc-600">
            Examens blancs, quiz thématiques, conférences et mentorat individuel
            réunis au même endroit. Payez à l&apos;unité ou passez à Premium,
            selon votre rythme.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/catalogue"
              className="rounded-lg bg-zinc-900 px-5 py-3 text-center font-medium text-white hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              Voir le catalogue
            </Link>
            <Link
              href="/tarifs"
              className="rounded-lg border bg-white px-5 py-3 text-center font-medium hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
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
      </section>

      <ul className="grid gap-4 border-t pt-8 sm:grid-cols-2 lg:grid-cols-4">
        {OFFRES.map((offre) => (
          <li
            key={offre.titre}
            className="rounded-lg border border-t-4 border-t-emerald-500 bg-white p-4"
          >
            <h2 className="text-lg font-semibold">{offre.titre}</h2>
            <p className="mt-1 text-sm text-zinc-600">{offre.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
