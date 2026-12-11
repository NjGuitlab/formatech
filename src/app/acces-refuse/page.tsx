import Link from "next/link";

// page en cas d'accès refusé
export default function AccesRefuse() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-md text-center">
        <div className="rounded-xl border border-zinc-200 bg-white px-6 py-10 shadow-sm sm:px-10">
          <span
            aria-hidden="true"
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-2xl ring-1 ring-red-100"
          >
            🔒
          </span>
          <h1 className="mt-5 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Accès refusé
          </h1>
          <p className="mt-3 text-base text-zinc-600">
            Cette page est réservée aux administrateurs.
          </p>
          <p className="mt-2 text-sm text-zinc-500">
            En démonstration, choisissez le compte Administrateur dans le sélecteur en haut de la page.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-800 motion-reduce:transition-none"
            >
              Retour à l’accueil
            </Link>
            <Link
              href="/catalogue"
              className="inline-flex items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 shadow-sm transition-colors hover:bg-zinc-50 motion-reduce:transition-none"
            >
              Voir le catalogue
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
