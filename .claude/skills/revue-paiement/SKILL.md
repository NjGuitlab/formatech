---
name: revue-paiement
description: Relit les changements non commités liés au panier, aux commandes, aux taxes ou à Stripe et signale les violations des règles métier de FormaTech. À utiliser avant un commit qui touche aux prix, aux commandes ou au paiement.
disable-model-invocation: true
allowed-tools: Read, Grep, Bash(git diff:*)
---

## Changements à relire

!`git diff HEAD`

## Ce que tu dois vérifier

Relis uniquement les changements ci-dessus (et les fichiers qu'ils touchent si nécessaire).
Pour chaque point, réponds **OK**, **À CORRIGER** (avec le fichier et la ligne) ou **NON CONCERNÉ** :

1. **RM-03** : TPS 5 % et TVQ 9,975 % calculées avec `calculerTaxes`, sur le montant après rabais, la TVQ jamais sur la TPS ?
2. **RM-02** : aucun prix ne vient du formulaire, de l'URL ou du panier ?
3. **RM-01** : tous les montants sont des entiers en cents, sans Float, Decimal ni parseFloat ?
4. **RM-11** : le nom et le prix du produit sont copiés dans `OrderItem` au moment de l'achat ?
5. **Transactions** : les écritures liées sont dans `prisma.$transaction` avec `tx`, et la réservation a sa condition dans la requête (`updateMany` puis `count`) ?
6. **RM-05** : un événement Stripe déjà traité est ignoré (`WebhookEvent` enregistré dans la même transaction) ?
7. **RM-04** : une commande ne passe à `PAID` que dans le webhook, après `constructEvent` ?
8. **Validation** : chaque Server Action et chaque route valide ses entrées avec `safeParse` ?
9. **Accès** : le panier et les commandes sont filtrés sur l'utilisateur courant ; l'administration appelle `exigerAdmin()` ?
10. **Secrets** : aucune clé, aucun `console.log(process.env)`, aucun numéro de carte ?

Termine par une ligne : `X point(s) À CORRIGER`.
Ne modifie aucun fichier : tu fais une revue, pas une correction.
Si le diff est vide, dis simplement qu'il n'y a aucun changement à relire.