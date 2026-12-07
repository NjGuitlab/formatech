---
paths:
  - "src/app/api/webhooks/**"
  - "src/app/panier/**"
  - "src/app/recapitulatif/**"
  - "src/app/catalogue/**"
  - "src/lib/stripe.ts"
  - "src/lib/paiement.ts"
  - "src/lib/commandes.ts"
  - "src/lib/panier.ts"
  - "src/lib/taxes.ts"
---

# Règles pour le code du panier, des commandes et du paiement

- Les montants sont des entiers en cents (`Int`, champs `...Cents`) : jamais Float, Decimal ni parseFloat (RM-01)
- Le prix est toujours relu dans la base ; le panier et les formulaires ne contiennent jamais de prix (RM-02)
- Les taxes viennent de `calculerTaxes` dans `src/lib/taxes.ts` : TPS 5 % et TVQ 9,975 % sur le montant après rabais, la TVQ jamais calculée sur la TPS (RM-03)
- Toute écriture liée (commande, lignes, places) se fait dans `prisma.$transaction` avec `tx`
- La réservation des places utilise une condition dans la requête (`updateMany` puis `count`)
- La signature de chaque webhook est vérifiée avec `STRIPE_WEBHOOK_SECRET` (RM-04)
- Une commande ne passe à PAID que dans le webhook (RM-04) ; jamais depuis une page de retour
- Chaque modification du panier filtre sur l'utilisateur courant (`cart: { userId }`)