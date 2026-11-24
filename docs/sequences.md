# FormaTech — Diagrammes de séquence du paiement

Ces diagrammes reprennent la section 10 du [cahier des charges](cahier-des-charges.md). Une commande ne passe à `PAID` qu'à la réception d'un webhook Stripe valide, dont la signature a été vérifiée (RM-04, RM-05).

## 1. Achat ponctuel d'un examen blanc

```mermaid
sequenceDiagram
actor U as Utilisateur
participant N as Navigateur
participant A as Serveur FormaTech
participant DB as PostgreSQL / Neon
participant S as Stripe
U->>N: Sélectionne un examen blanc
N->>A: Demande de récapitulatif
A->>DB: Lit produit, prix et droits Premium
DB-->>A: Produit et prix enregistrés
A->>A: Calcule TPS, TVQ et total en cents
A-->>N: Affiche le récapitulatif
U->>N: Confirme le paiement
N->>A: Demande de création Checkout
A->>DB: Crée Order PENDING et OrderItem figé
A->>S: Crée la session Checkout
S-->>A: URL de paiement
A-->>N: Redirection vers Stripe
N->>S: L'utilisateur saisit son moyen de paiement
S-->>N: Retour succès ou échec
S->>A: Webhook signé payment_intent.succeeded
A->>A: Vérifie signature et idempotence
A->>DB: Enregistre WebhookEvent
A->>DB: Passe Order à PAID et crée AccessGrant
A-->>S: HTTP 200
N->>A: Consulte le statut de commande
A->>DB: Lit le statut
A-->>N: Confirmation et reçu
```

## 2. Renouvellement d'abonnement échoué

```mermaid
sequenceDiagram
participant S as Stripe
participant A as Serveur FormaTech
participant DB as PostgreSQL / Neon
participant U as Utilisateur
S->>A: Webhook invoice.payment_failed signé
A->>A: Vérifie la signature
A->>DB: Vérifie si l'événement a déjà été traité
A->>DB: Enregistre l'événement et marque l'abonnement PAST_DUE
A->>DB: Définit la fin de la période de grâce
A-->>S: HTTP 200
A->>U: Courriel demandant de mettre à jour le paiement
Note over DB,U: Accès Premium maintenu<br/>pendant 7 jours selon RM-09
alt Paiement régularisé pendant la période de grâce
  S->>A: Webhook invoice.paid signé
  A->>DB: Passe l'abonnement à ACTIVE et prolonge la période
  A-->>S: HTTP 200
else Période de grâce expirée
  A->>DB: Suspend l'accès Premium
  A->>U: Notification de suspension
end
```
