import Link from "next/link";

// page en cas d'accès refusé
export default function AccesRefuse() {
  return (
    <main className="mx-auto max-w-xl p-8">
      <h1 className="text-2xl font-semibold">Accès refusé</h1>
      <p className="mt-2">Cette page est réservée aux administrateurs.</p>
      <Link href="/" className="mt-4 inline-block underline">
        Retour à l&apos;accueil
      </Link>
    </main>
  );
}
