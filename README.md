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

## Installation et démarrage

Prérequis : Node.js 20 ou plus récent, Git, un compte Stripe en mode test, une base PostgreSQL (par exemple Neon) et le [CLI Stripe](https://docs.stripe.com/stripe-cli).

```bash
git clone https://github.com/NjGuitlab/formatech.git
cd formatech
npm install
cp .env.example .env
```

Remplir `.env` (ce fichier n'est jamais commité) :

| Variable | Valeur |
|---|---|
| `DATABASE_URL` | Adresse de la base (connexion avec pool, Neon) |
| `DATABASE_URL_UNPOOLED` | Adresse de la base sans pool (utilisée par les migrations) |
| `STRIPE_SECRET_KEY` | Clé secrète **de test** du Dashboard Stripe (Développeurs → Clés API), elle commence par `sk_test_` ; une clé `sk_live_` est refusée au démarrage |
| `STRIPE_WEBHOOK_SECRET` | Le secret `whsec_…` affiché par `stripe listen` (voir la section Paiement) |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` |

Créer les tables, générer le client Prisma et charger les données de départ :

```bash
npx prisma migrate deploy
npx prisma generate
npx prisma db seed
```

Lancer l'application :

```bash
npm run dev
```

Puis ouvrir http://localhost:3000.

**Comptes de test** (menu « Compte de démonstration » de l'en-tête) : `client@exemple.ca` (client) et `admin@exemple.ca` (administrateur). Il n'y a pas de mot de passe : l'authentification est simulée pour la démonstration.

**Vérifier le projet :**

```bash
npm run lint
npm test
npm run build
```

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

## Architecture

```
                 Navigateur
                     │  pages (composants serveur) et formulaires (Server Actions)
                     ▼
┌──────────────────────────────────────────────────────────────┐
│ Next.js (App Router)                                         │
│  src/app/   pages : catalogue, panier, récapitulatif,        │
│             compte, paiement, admin                          │
│  src/lib/   règles métier : taxes, validation Zod, panier,   │
│             commandes, paiement, webhooks                    │
└──────────────────────────────────────────────────────────────┘
        │ Prisma 7                        │ SDK Stripe (clé sk_test_)
        ▼                                 ▼
 PostgreSQL (Neon)               Stripe Checkout (page de paiement)
        ▲                                 │
        │                                 │ événement signé
        └──── POST /api/webhooks/stripe ◀─┘
              (seul endroit qui passe une commande à PAID)
```

**Le chemin d'un achat :**
1. Le panier est enregistré en base. Les prix sont toujours relus en base, jamais envoyés par le navigateur.
2. « Payer » crée une commande `PENDING` dans une transaction qui réserve les places, sans survente possible.
3. Le serveur crée une session Stripe Checkout à partir de la commande, puis redirige le client vers Stripe.
4. Stripe appelle le webhook. La signature est vérifiée ; la commande passe à `PAID`, les réservations sont confirmées et les accès créés, dans une seule transaction. Un même événement n'est jamais traité deux fois.
5. La page `/paiement/succes` affiche seulement l'état de la commande : elle n'écrit rien en base.

**Où est quoi :**

| Dossier | Rôle |
|---|---|
| `src/app/` | Pages et Server Actions : valident les entrées avec Zod, puis appellent `src/lib/` |
| `src/lib/` | Règles métier testées avec Vitest (taxes, panier, paiement, webhooks) |
| `src/lib/validation/` | Schémas Zod communs |
| `prisma/` | Schéma, migrations et données de départ (`seed.ts`) |
| `scripts/` | Concurrence, simulation de webhook, expiration de session, vérification des en-têtes |

## Scénario de démonstration

**Comptes de test du seed** (menu « Compte de démonstration » de l'en-tête, puis « Changer ») :

| Compte | Courriel | Rôle |
|---|---|---|
| Client | `client@exemple.ca` | `USER` |
| Administrateur | `admin@exemple.ca` | `ADMIN` |
| Formateur | `formateur@exemple.ca` | `INSTRUCTOR` (pas dans le menu) |

Avant la démo, relancez `npx prisma db seed` : les dates des conférences et des créneaux de mentorat sont calculées à partir du jour du seed.

1. **Accueil.** Ouvrir http://localhost:3000 et choisir le compte **Client**. Le lien « Administration » n'apparaît pas.
2. **Fiche produit.** Dans le catalogue, ouvrir « Examen blanc ISTQB n° 1 » : 4,00 $, TPS 0,20 $, TVQ 0,40 $, total 4,60 $. L'adresse `/catalogue/produit-inexistant` affiche une page 404.
3. **Panier.** Ajouter l'examen blanc, puis la conférence « Réussir l'ISTQB du premier coup » (3 places). L'examen n'a pas de champ de quantité (un contenu numérique s'achète une fois) ; la quantité de la conférence ne peut pas dépasser les 3 places restantes.
4. **Récapitulatif.** Cliquer sur « Voir récapitulatif » : sous-total 29,00 $, TPS 1,45 $, TVQ 2,89 $, total 33,34 $, calculés sur le serveur.
5. **Paiement réussi.** Cliquer sur « Payer » et payer avec la carte `4242 4242 4242 4242` (voir la section Paiement pour `stripe listen`). La page de succès indique que la commande est confirmée.
6. **Abandon.** Remettre un produit dans le panier, cliquer sur « Payer », puis sur « ← » en haut de la page Stripe. La page « Paiement non finalisé » indique qu'aucun montant n'a été prélevé, l'heure jusqu'à laquelle les places restent réservées, et propose « Reprendre le paiement ».
7. **Mon compte.** Cliquer sur « Voir mes commandes » : la commande en attente de paiement et les commandes payées (dont celle du seed, 4,60 $).
8. **Administration.** Choisir le compte **Administrateur** : le lien « Administration » apparaît. La page Commandes liste les commandes avec leur client, leur total et leur statut ; la page Produits permet de modifier le prix et le statut de chaque produit.
9. **Accès refusé.** Revenir au compte **Client** et ouvrir `/admin/commandes` : « Accès refusé — Cette page est réservée aux administrateurs ».
10. **Preuves techniques.** `npm test` (41 tests), `npx tsx scripts/essai-concurrence.ts` (aucune survente) et, serveur lancé, `npx tsx scripts/verifier-entetes.ts` (« Tout est en place »).

## Sécurité

### En-têtes HTTP
Configurés dans `next.config.ts` et envoyés avec chaque page :

| En-tête | Rôle |
|---|---|
| `Content-Security-Policy` | Limite les sources de scripts, styles et images (protection contre le XSS). Les formulaires ne peuvent aller que vers notre site ou vers `checkout.stripe.com`. |
| `X-Content-Type-Options: nosniff` | Le navigateur ne devine pas le type d'un fichier. |
| `X-Frame-Options: DENY` | Le site ne peut pas être affiché dans une iframe (clickjacking). |
| `Referrer-Policy` | Les URL complètes ne sont pas transmises aux autres sites. |
| `Permissions-Policy` | Caméra, micro et géolocalisation désactivés. |
| `Strict-Transport-Security` | Force le HTTPS, en production seulement. |

L'en-tête `X-Powered-By: Next.js` est retiré (`poweredByHeader: false`) pour ne pas annoncer la technologie utilisée.

**Compromis :** la CSP autorise `'unsafe-inline'` pour les scripts, car Next.js en injecte dans la page. L'éviter demanderait un *nonce* par requête, incompatible avec les pages en cache. Les scripts venant d'autres domaines restent bloqués.

### Vérification
`npx tsx scripts/verifier-entetes.ts` (serveur lancé) contrôle les en-têtes reçus.

| Avant | Après |
|---|---|
| ![Avant](docs/captures/t19-entetes-avant.png) | ![Après](docs/captures/t19-entetes-apres.png) |

### Dépendances (`npm audit`)
- `minimatch` (faible) : corrigé avec `npm audit fix`.
- `effect` (élevée, ReDoS) : risque accepté. La faille est dans le CLI Prisma (`migrate`, `generate`, `seed`), qui ne s'exécute jamais dans le site et ne reçoit aucune donnée d'utilisateur. Elle apparaît aussi avec `--omit=dev` parce que `@prisma/client` déclare le CLI comme *peer dependency*. La seule correction proposée (`npm audit fix --force`) ramènerait Prisma 7 en version 6 et casserait le projet. À revoir dès qu'une version corrigée de Prisma sort.

![npm audit](docs/captures/t19-npm-audit.png)

## Paiement

Le parcours payé est le **paiement unique** : panier → commande `PENDING` → Stripe Checkout → webhook. Le modèle de FormaTech est hybride (achat à l'unité et abonnement Premium mensuel) : l'abonnement est modélisé (`Plan`, `Subscription`, `SubscriptionStatus`) et présenté sur la page Tarifs ; la souscription avec Stripe est prévue plus tard (US-09).

### Recevoir les webhooks en local

Dans un deuxième terminal, `npm run dev` restant lancé dans le premier :

```bash
stripe login
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

`stripe listen` affiche au démarrage une ligne `Your webhook signing secret is whsec_…`. Copier cette valeur dans `.env`, dans `STRIPE_WEBHOOK_SECRET`, puis **redémarrer** `npm run dev` pour qu'elle soit prise en compte. Laisser `stripe listen` ouvert pendant tous les tests : chaque événement reçu s'y affiche, avec la réponse de notre route (`[200]`).

Sans le CLI Stripe, `npx tsx scripts/simuler-webhook.ts` envoie un événement signé avec le secret du `.env` (options `--fausse-signature`, `--montant 1`, `--fois 3`).

### Scénario de paiement

Sur la page Stripe, choisir la devise **CAD** si une autre devise est proposée. Date d'expiration : n'importe quelle date future ; code de sécurité : n'importe quels 3 chiffres.

| Cas | Comment | Résultat attendu |
|---|---|---|
| **Paiement réussi** | Récapitulatif → « Payer » → carte `4242 4242 4242 4242` | `stripe listen` affiche `checkout.session.completed` `[200]` ; la page de succès indique que la commande est confirmée ; la commande est `PAID` dans Mon compte et dans l'administration |
| **Carte refusée** | « Payer » → carte `4000 0000 0000 9995` | Stripe refuse la carte et affiche un message ; aucun montant n'est prélevé ; la commande reste `PENDING` et les places restent réservées jusqu'à l'expiration |
| **Abandon** | « Payer » → flèche « ← » en haut de la page Stripe | Page « Paiement non finalisé » : aucun montant prélevé, heure limite de réservation, bouton « Reprendre le paiement » ; la commande reste `PENDING` |
| **Expiration** | Créer une commande en attente (« Payer », puis « ← »), puis lancer `npx tsx scripts/expirer-session.ts` | `stripe listen` affiche `checkout.session.expired` `[200]` ; la commande passe à `CANCELLED` et les places sont rendues |

Sans le script, une session expire d'elle-même après 31 minutes.

### Captures

| Paiement dans le Dashboard Stripe, avec `orderId` dans les métadonnées | `stripe listen` avec des réponses `[200]` | Commande payée dans l'administration |
|---|---|---|
| ![Dashboard](docs/captures/paiement-dashboard-orderid.png) | ![stripe listen](docs/captures/paiement-stripe-listen-200.png) | ![Commande payée](docs/captures/paiement-commande-payee.png) |


## Cycle de vie d'une commande

```mermaid
stateDiagram-v2
    [*] --> PENDING : « Payer » — creerCommande réserve les places
    PENDING --> PAID : webhook checkout.session.completed (signature vérifiée)
    PENDING --> CANCELLED : webhook checkout.session.expired, ou échec de Stripe (compensation)
    PAID --> [*]
    CANCELLED --> [*]
```

| De | Vers | Événement | Où dans le code |
|---|---|---|---|
| — | `PENDING` | Le client clique sur « Payer » : commande et lignes créées, places et créneau réservés | `creerCommande`, dans une transaction |
| `PENDING` | `PAID` | Stripe envoie `checkout.session.completed` (ou `async_payment_succeeded`), signature vérifiée, montant et devise contrôlés | `src/lib/webhooks.ts`, dans une transaction avec `WebhookEvent` |
| `PENDING` | `CANCELLED` | Stripe envoie `checkout.session.expired`, ou la création de la session Stripe échoue | `libererCommande` (places et créneau rendus) |
| `PENDING` | `PENDING` | Carte refusée, abandon, montant reçu incohérent : rien ne change | — |

**Une commande `PAID` ne revient jamais à `PENDING` ni à `CANCELLED`** : chaque changement d'état est un `updateMany` dont le `where` exige `status: "PENDING"`. Un événement `expired` arrivé après le paiement ne modifie donc rien. Un même événement reçu deux fois n'est traité qu'une fois (identifiant enregistré dans `WebhookEvent`).

Les statuts `FAILED`, `PARTIALLY_REFUNDED` et `REFUNDED` existent dans le schéma pour les remboursements (US-14), hors du périmètre de ce laboratoire.