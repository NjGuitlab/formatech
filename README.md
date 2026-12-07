# FormaTech

Plateforme de formation et de préparation aux certifications en développement logiciel :
examens blancs, quiz thématiques, conférences et mentorat individuel, avec un modèle de
paiement hybride (paiement unique et abonnement Premium mensuel).

Projet de session — 420-951-MA Applications Web transactionnelles, groupe 25604, automne 2026.

## Équipe

- Jean-François Pierre
- Fadhel Smari
- Nadjib Ammour

## Documentation

- [Cahier des charges](docs/cahier-des-charges.md)
- [Diagramme de classes](docs/classes.md)
- [Diagrammes de séquence du paiement](docs/sequences.md)
- [Maquettes](docs/maquettes/)
- [Journal d'utilisation de l'IA](docs/journal-ia.md)

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS · Prisma 7 · PostgreSQL (Neon) · Clerk · Stripe

## Démarrer en local

1. `npm install`
2. Copier `.env.example` en `.env` et remplir les valeurs (jamais commité)
3. `npx prisma migrate dev` puis `npx prisma generate`
4. `npm run dev`, puis ouvrir http://localhost:3000

## Preuve de concurrence

Le script `scripts/essai-concurrence.ts` montre qu'il n'y a aucune survente : 20 acheteurs essaient d'acheter en même temps une conférence de 3 places.

```bash
npx tsx scripts/essai-concurrence.ts
```

Sortie obtenue :

```
20 tentatives simultanées pour 3 places...
Ventes réussies : 3
Refusées : 17 (« Essai : conférence de 3 places » est complet.)
Places : 3 sur 3
Commandes en base : 3
✅ Aucune survente
```