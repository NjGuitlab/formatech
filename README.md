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