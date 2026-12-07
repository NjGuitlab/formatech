# FormaTech

Plateforme de préparation aux certifications en développement logiciel : examens blancs,
quiz thématiques, conférences et mentorat individuel.
Modèle de paiement hybride : paiement unique et abonnement Premium mensuel (30 $ avant taxes).
Cahier des charges : @docs/cahier-des-charges.md

## Stack
- Next.js (App Router, dossier `src/`), TypeScript, Tailwind CSS
- Prisma 7 + PostgreSQL (Neon) ; configuration dans `prisma7.config.ts`
- Client Prisma généré dans `src/app/generated/prisma` (ne jamais le modifier à la main)
- Clerk (authentification), Stripe (Checkout, Billing, webhooks) en mode test
- Labs 2 et 3 : utilisateur simulé (`src/lib/utilisateur-courant.ts`, cookie de démonstration) ; Clerk viendra au projet final
- Validation des entrées : Zod ; tests : Vitest

## Commandes
- `npm run dev` · `npm run build` · `npm run lint` · `npm test`
- `npx prisma validate` après chaque modification du schéma
- `npx prisma migrate dev --name <nom>` puis `npx prisma generate`

## Règles métier essentielles
- RM-01 Montants en cents entiers (`Int`, champs `...Cents`), jamais de Float ni Decimal
- RM-02 Prix toujours relu en base côté serveur, jamais celui envoyé par le navigateur
- RM-03 TPS 5 % et TVQ 9,975 % calculées côté serveur, arrondies taxe par taxe
- RM-04 Une commande passe à PAID uniquement via un webhook Stripe signé et vérifié
- RM-05 Un événement Stripe (`evt_…`) n'est traité qu'une fois (table WebhookEvent)
- RM-06 Accès à un contenu payant : achat payé ou abonnement valide (AccessGrant)
- RM-08 Abonnement annulé : accès maintenu jusqu'à la fin de la période payée
- RM-09 Échec de renouvellement : 7 jours de grâce, puis suspension de Premium
- RM-11 Nom et prix du produit figés dans OrderItem au moment de l'achat
- RM-12 Un utilisateur ne voit et ne modifie que ses propres données
- RM-13 Actions d'administration réservées aux rôles ADMIN et INSTRUCTOR autorisés
- RM-16 Une question appartient soit à une Certification, soit à un Topic (contrainte CHECK)
- RM-17 Les bonnes réponses ne sont jamais envoyées au navigateur avant la soumission
- RM-18 Le score est calculé côté serveur

## Interdits
- Jamais de Float ou de Decimal pour l'argent
- Jamais de chaîne libre pour un statut : utiliser l'enum Prisma
- Jamais lire, afficher ou modifier `.env` ou ses variantes
- Aucun nouveau paquet npm sans demander
- Jamais `git push --force`, `prisma migrate reset` ni modification d'une migration déjà poussée
- Jamais supprimer une commande, un remboursement ou une tentative (`onDelete: Restrict`)
- Jamais marquer une commande payée depuis la page de retour Stripe

## Façon de travailler
- Proposer un plan avant de coder (mode plan), une tâche à la fois
- Lancer `npm run lint` et `npx prisma validate` après chaque modification
- Si une règle manque ou est ambiguë : poser la question au lieu de deviner
- Messages de commit au format `type: description` (ex. `feat: US-05 panier`)


## Outils de revue (panier, commandes, paiement)

- Règles métier chargées automatiquement : `.claude/rules/paiement.md` (montants en cents, prix relus en base, taxes avec `calculerTaxes`, transactions, webhook)
- Avant un commit sur le panier, les commandes ou le paiement : lancer `/revue-paiement` et corriger chaque point « À CORRIGER »
- Après une modification de l'administration, des webhooks ou des Server Actions : demander une revue à l'agent `relecteur-securite`
- Les deux outils lisent seulement : ils ne modifient aucun fichier

## Organisation du code

- Schémas Zod : `src/lib/validation/` (identifiants avec `idSchema`, jamais `z.cuid()`)
- Services (règles métier, accès à Prisma) : `src/lib/` (`panier.ts`, `commandes.ts`, `catalogue.ts`, `taxes.ts`)
- Pages et Server Actions minces : `src/app/` (valider avec `safeParse`, identifier l'utilisateur, appeler un service, répondre)
- Après un `git pull` qui touche `prisma/` : `npx prisma generate`, puis `npx prisma migrate deploy` s'il y a une nouvelle migration
