# FormaTech — Cahier des charges

**Plateforme de formation et de préparation aux certifications en développement logiciel**

|                        |                                                                 |
| ---------------------- | --------------------------------------------------------------- |
| **Document**           | Laboratoire 1 — Cahier des charges et modèle de paiement        |
| **Cours**              | 420-951-MA — Applications Web transactionnelles                 |
| **Groupe**             | 25604 — Automne 2026                                            |
| **Projet**             | FormaTech (option B — nouveau projet)                           |
| **Équipe**             | Jean-François Pierre, Fadhel Smari, Nadjib Ammour               |
| **Modèle de paiement** | Hybride — paiement unique et abonnement mensuel                 |
| **Stack**              | Next.js, TypeScript, Prisma, PostgreSQL (Neon), Clerk et Stripe |
| **Date de remise**     | 22 novembre 2026, 23 h 59                                       |

## Table des matières

1. [Contexte, problème, public cible et concurrence](#1-contexte-problème-public-cible-et-concurrence)
2. [Vision, SWOT, personas et 7 P](#2-vision-swot-personas-et-7-p)
3. [Modèle de paiement](#3-modèle-de-paiement)
4. [Périmètre](#4-périmètre)
5. [Acteurs et cas d'utilisation](#5-acteurs-et-cas-dutilisation)
6. [User stories et critères d'acceptation](#6-user-stories-et-critères-dacceptation)
7. [Règles métier](#7-règles-métier)
8. [Exigences non fonctionnelles](#8-exigences-non-fonctionnelles)
9. [Modèle de données et diagramme de classes](#9-modèle-de-données-et-diagramme-de-classes)
10. [Diagrammes de séquence](#10-diagrammes-de-séquence)
11. [Maquettes](#11-maquettes)
12. [Planification, rôles et traçabilité](#12-planification-rôles-et-traçabilité)
13. [Directives de développement pour Claude Code](#13-directives-de-développement-pour-claude-code)
14. [Journal d'utilisation de l'IA](#14-journal-dutilisation-de-lia)

---

# 1. Contexte, problème, public cible et concurrence

## 1.1 Problème

Les développeurs doivent continuellement mettre à jour leurs compétences pour suivre l'évolution des langages, frameworks, outils et pratiques du développement logiciel. Ils peuvent vouloir obtenir une certification pour progresser dans leur carrière, changer de poste ou démontrer leur maîtrise d'une technologie.

Aujourd'hui, les ressources nécessaires sont souvent dispersées entre plusieurs plateformes : cours en ligne, banques de questions, examens blancs, conférences et services de mentorat. Cette dispersion entraîne plusieurs difficultés :

- il est parfois difficile de trouver des examens blancs correspondant précisément à une certification ;
- les quiz et examens blancs sont souvent réalisés seul, sans accompagnement humain immédiat ;
- lorsqu'un apprenant bloque sur une notion, il doit chercher un formateur ou un mentor sur une autre plateforme ;
- les coûts et les modalités d'accès varient d'un fournisseur à l'autre ;
- un apprenant qui ne prépare qu'une certification ponctuelle ne souhaite pas nécessairement souscrire à plusieurs abonnements.

Le problème concerne aussi les étudiants en informatique qui veulent consolider leurs connaissances, se préparer aux certifications et mieux se préparer à leur entrée sur le marché du travail.

## 1.2 Public cible

**Segment principal 1 — Développeurs de tous niveaux**

Développeurs juniors, intermédiaires ou expérimentés qui souhaitent acquérir de nouvelles compétences, préparer une certification, progresser dans leur poste ou améliorer leur employabilité.

**Segment principal 2 — Étudiants en informatique**

Étudiants qui souhaitent renforcer leurs connaissances techniques, s'exercer avec des quiz et examens blancs, découvrir de nouvelles technologies et préparer leur entrée sur le marché du travail.

**Acheteur institutionnel associé — Entreprises**

Les entreprises peuvent acheter une conférence de formation de deux heures pour leurs employés. Elles constituent un segment acheteur B2B pour cette offre précise, sans remplacer les deux segments principaux de la plateforme.

## 1.3 Coût du problème

Le coût du problème est principalement :

- du temps passé à rechercher et comparer des ressources sur plusieurs plateformes ;
- des dépenses cumulées pour des cours, examens blancs et séances de mentorat dispersés ;
- des occasions manquées de recevoir rapidement une explication personnalisée ;
- une préparation moins structurée à une certification ou à une évolution professionnelle.

Les montants exacts économisés et le temps moyen perdu devront être mesurés auprès d'utilisateurs potentiels. Ils ne sont pas présentés comme des statistiques vérifiées.

## 1.4 Analyse de la concurrence

| **Concurrent / solution**                          | **Offre pertinente**                                                                      | **Modèle de prix**                                                                                                                                                                                                                                                                 | **Limites possibles pour le public FormaTech**                                                                                                                                  |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Udemy                                              | Cours vidéo à la demande, exercices et préparation à certaines certifications             | Achat de cours à l'unité, promotions fréquentes et prix variables<br>Entre 15 et 25 dollars l'examen. Ou entre 20 et 35 dollars par mois pour l'abonnement.                                                                                                                        | Qualité et profondeur variables selon le formateur ; accompagnement individuel non systématique ; parcours et examens blancs pas toujours centrés sur une certification précise |
| Coursera                                           | Cours, parcours professionnels et certificats proposés par des universités ou entreprises | Accès gratuit limité, paiement par cours, certificat ou abonnement selon le programme<br>Cours / Certificat individuel : Environ 68 $ à 111 $ CAD / mois<br>Coursera Plus (Mensuel) : 82 $CAD / mois (59$ USD/mois), résiliable en tout temps. Inclut un essai gratuit de 7 jours. | Parcours parfois longs ; accompagnement individuel et mentorat technique pas nécessairement inclus                                                                              |
| Pluralsight                                        | Formations techniques, parcours de compétences et évaluations                             | Abonnement selon formule et période<br>Mensuel : ~29 $ à 30 $ USD / mois (~41 $ – 42 $ CAD)                                                                                                                                                                                        | Approche principalement axée sur le contenu ; moins adaptée à un apprenant qui veut acheter ponctuellement un examen blanc ou une séance individuelle                           |
| Ressources gratuites (documentation, vidéos, quiz) | Documentation, tutoriels et contenus communautaires                                       | Gratuit ou financé par publicité                                                                                                                                                                                                                                                   | Contenu fragmenté, qualité inégale, absence de parcours centralisé et d'accompagnement garanti                                                                                  |

## 1.5 Positionnement

**FormaTech centralise la préparation aux certifications et le développement des compétences des développeurs et des étudiants en informatique en réunissant examens blancs, conférences et mentorat, avec le choix entre paiement ponctuel et abonnement mensuel.**

# 2. Vision, SWOT, personas et 7 P

## 2.1 Vision — Why, How, What

**Why — Pourquoi le projet existe**

Permettre aux développeurs d'atteindre leur plein potentiel en leur offrant les ressources dont ils ont besoin au même endroit.

**How — Comment la vision est réalisée**

Centraliser les ressources utiles à l'acquisition de compétences : examens blancs, conférences et cours en ligne, ainsi que mentorat individuel avec des formateurs. L'apprenant peut choisir une ressource ponctuelle ou un accès continu selon ses besoins.

**What — Ce que propose FormaTech**

Une plateforme Web qui offre :

- des quiz thématiques et des examens blancs associés à des certifications ;
- des conférences et cours en direct animés par des formateurs ;
- des séances de mentorat individuel ;
- un abonnement mensuel donnant accès aux examens blancs et conférences inclus dans l'offre ;
- l'achat à l'unité de certains examens blancs et séances de mentorat ;
- une offre de conférence de deux heures destinée aux entreprises.

## 2.2 Objectifs du projet

- Permettre à un utilisateur de trouver un examen blanc ou une conférence et de comprendre son prix et ses conditions d'accès avant l'achat.
- Permettre à un utilisateur de commencer un examen blanc et d'obtenir un résultat associé à son compte.
- Permettre à un utilisateur de réserver une séance de mentorat individuel.
- Permettre à un abonné de consulter les examens blancs et conférences inclus dans son abonnement.
- Permettre à une entreprise d'acheter une conférence de formation de deux heures.
- Présenter clairement le sous-total, la TPS, la TVQ et le total avant la confirmation du paiement.
- Enregistrer les paiements de manière fiable et ne donner accès à un contenu payant qu'après confirmation du paiement.
- Permettre à l'utilisateur de consulter ses achats et son abonnement dans son compte.

Les objectifs chiffrés de performance et de conversion seront définis après les premiers essais utilisateurs.

## 2.3 Analyse SWOT

| **Forces — internes et positives**                                 | **Faiblesses — internes et négatives**                                          |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| Offre centralisée : quiz, examens blancs, conférences et mentorat. | Petite équipe technique de trois personnes.                                     |
| Tarification flexible : achat ponctuel ou abonnement mensuel.      | Peu de contacts établis avec des formateurs susceptibles de publier du contenu. |
| Connaissance du domaine du développement logiciel par l'équipe.    | Marque nouvelle, sans références ni communauté initiale.                        |
| Mentorat personnalisé en complément des ressources autonomes.      | Nécessité de couvrir et maintenir les contenus de plusieurs certifications.     |

| **Opportunités — externes et positives**                                                      | **Menaces — externes et négatives**                                                                    |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Évolution rapide des technologies qui pousse les développeurs à actualiser leurs compétences. | Concurrents établis disposant d'un grand catalogue de cours et de certifications.                      |
| Besoin de combiner les examens blancs autonomes avec un accompagnement humain.                | Difficulté à recruter des formateurs qualifiés à un coût compatible avec les prix proposés.            |
| Développement de la formation continue et de l'apprentissage en ligne.                        | Risques liés à la protection des renseignements personnels et à la sécurité des paiements.             |
| Possibilité de vendre des conférences de formation aux entreprises.                           | Coûts d'acquisition des clients et de production de contenu pouvant dépasser les revenus au démarrage. |

**Conséquences sur les exigences :**

- La menace liée aux renseignements personnels conduit aux exigences ENF-03 à ENF-06.
- Le risque de fraude et de fuite de données de paiement conduit à l'utilisation d'une page de paiement hébergée par Stripe (ENF-01).
- La transparence des coûts conduit à l'exigence d'afficher les taxes avant le paiement (ENF-08).

## 2.4 Personas

### Persona principal — Yoann, développeur

| **Élément**                 | **Description**                                                                                                                           |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Âge et situation            | 26 ans, habite à Montréal, célibataire.                                                                                                   |
| Profession                  | Développeur junior ; baccalauréat terminé depuis deux ans.                                                                                |
| Revenu indicatif            | 75 000 CAD par année, selon la fiche projet.                                                                                              |
| Objectif                    | Obtenir des certifications et devenir développeur intermédiaire ou accéder à un poste plus avancé.                                        |
| Motivations                 | Améliorer son employabilité, démontrer ses compétences et progresser professionnellement.                                                 |
| Irritants                   | Examens blancs qui ne correspondent pas toujours à la certification visée ; difficulté à obtenir une aide personnalisée lorsqu'il bloque. |
| Comportements               | Recherche des ressources en ligne ; utilise notamment LinkedIn, Instagram et TikTok.                                                      |
| Capacité / volonté de payer | Environ 5 CAD par examen ; seuil d'abandon indiqué autour de 6 CAD par examen.                                                            |
| Paiement                    | Carte de crédit ; Apple Pay ou Google Pay si proposés par le prestataire.                                                                 |
| Ce qui le rassure           | Prix visibles, reçu, paiement sécurisé, inscription rapide, possibilité d'annuler facilement l'abonnement.                                |

### Persona secondaire — Étudiant en informatique

| **Élément**                 | **Description**                                                                                                                         |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Profil                      | Étudiant en informatique qui souhaite consolider ses connaissances et préparer son entrée sur le marché du travail.                     |
| Objectifs                   | S'exercer régulièrement, découvrir les certifications pertinentes et renforcer son portfolio de compétences.                            |
| Irritants                   | Budget limité, ressources dispersées et difficulté à distinguer les exercices de qualité.                                               |
| Comportements               | Utilise principalement son ordinateur, consulte des ressources gratuites et compare les offres avant de payer.                          |
| Capacité / volonté de payer | Sensible au prix ; préfère commencer par les ressources gratuites et acheter un examen ou un accès mensuel lorsqu'il en voit la valeur. |
| Modèle adapté               | Accès gratuit limité, achat ponctuel ou abonnement selon l'intensité de sa préparation.                                                 |

### Acheteur institutionnel — Gilles, dirigeant d'entreprise

Gilles n'est pas un troisième segment principal de la plateforme : il représente le décideur qui achète l'offre de conférence entreprise.

| **Élément**          | **Description**                                                                          |
| -------------------- | ---------------------------------------------------------------------------------------- |
| Âge et rôle          | 52 ans, dirigeant d'une entreprise qui emploie des développeurs.                         |
| Objectif             | Faire former ses employés à une nouvelle compétence ou technologie.                      |
| Irritant             | Il veut un processus simple, clair et rapide pour organiser une conférence de formation. |
| Qui paie ?           | L'entreprise, par carte de crédit.                                                       |
| Offre correspondante | Conférence de deux heures, paiement unique.                                              |

## 2.5 Les 7 P

| **P**           | **Application à FormaTech**                                                                                                                                                         |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Produit         | Plateforme centralisée de préparation aux certifications : quiz thématiques, examens blancs, conférences, cours en direct et mentorat individuel.                                   |
| Prix            | Tarification flexible et sans frais cachés : abonnement mensuel, examens blancs et mentorat à la pièce, conférence entreprise à prix fixe. Les taxes sont affichées avant paiement. |
| Place           | Plateforme Web accessible depuis un navigateur, sur ordinateur, tablette et téléphone, sans installation.                                                                           |
| Promotion       | Témoignages, contenus éducatifs et démonstrations sur LinkedIn, Instagram et TikTok ; partenariats avec formateurs ; offre de découverte pour les entreprises.                      |
| Personnes       | Équipe de développement, formateurs, mentors et service de soutien aux utilisateurs.                                                                                                |
| Processus       | Le formateur publie un contenu ou ses disponibilités ; l'apprenant choisit une ressource, vérifie son accès, paie si nécessaire, puis retrouve le contenu dans son compte.          |
| Preuve physique | Interface professionnelle, HTTPS, page de paiement sécurisée, reçus, biographies des formateurs, avis et témoignages vérifiables.                                                   |

# 3. Modèle de paiement

## 3.1 Type de modèle

FormaTech adopte un **modèle hybride** :

- **Abonnement mensuel :** accès aux conférences et examens blancs inclus dans l'offre Premium.
- **Paiement unique :** examen blanc acheté à la pièce, séance de mentorat individuel et conférence entreprise.

Yoann peut acheter un seul examen blanc ou une séance de mentorat lorsqu'il prépare une certification précise. S'il utilise régulièrement la plateforme, l'abonnement mensuel devient plus intéressant. Gilles, de son côté, achète une conférence ponctuelle pour son entreprise.

## 3.2 Grille tarifaire

Tous les prix sont en dollars canadiens, avant taxes. Les montants sont ceux de la fiche projet FormaTech.

| **Produit / offre**     | **Prix avant taxes** | **Fréquence**   | **Inclus**                                                               | **Persona**     |
| ----------------------- | -------------------- | --------------- | ------------------------------------------------------------------------ | --------------- |
| Examen blanc à la pièce | 4,00 \$              | Paiement unique | Un examen blanc associé à une certification                              | Yoann, étudiant |
| Mentorat individuel     | 150,00 \$            | Paiement unique | Une séance de 60 minutes avec un formateur                               | Yoann, étudiant |
| Abonnement mensuel      | 30,00 \$             | Mensuel         | Accès aux examens blancs et conférences inclus dans le catalogue Premium | Yoann, étudiant |
| Conférence entreprise   | 5 000,00 \$          | Paiement unique | Conférence de deux heures réservée aux employés d'une entreprise         | Gilles          |
| Pack de cinq quiz       | 10,00 \$             | Paiement unique | Cinq quiz associés à une thématique                                      | Yoann, étudiant |

## 3.3 Accès gratuit, payant et Premium

| **Gratuit**                                                                   | **Paiement à l'unité**                                                                                                    | **Premium**                                                                                                              |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Deux examens blancs de découverte, cinq quiz et une conférence de découverte. | Examens blancs non inclus dans un abonnement, séances de mentorat individuel et conférences achetées par des non-abonnés. | Accès aux examens blancs et conférences inclus dans le catalogue Premium pendant la période de validité de l'abonnement. |

Le mentorat individuel demeure payé à la séance, y compris pour les abonnés, conformément à la fiche projet.

## 3.4 Calcul des taxes

Règles de calcul : TPS 5 %, TVQ 9,975 %, calcul en cents sur le montant taxable avant taxes, arrondi séparément pour chaque taxe.

| **Produit**           | **Sous-total** | **TPS 5 %** | **TVQ 9,975 %** | **Total**   |
| --------------------- | -------------- | ----------- | --------------- | ----------- |
| Examen blanc          | 4,00 \$        | 0,20 \$     | 0,40 \$         | 4,60 \$     |
| Mentorat individuel   | 150,00 \$      | 7,50 \$     | 14,96 \$        | 172,46 \$   |
| Abonnement mensuel    | 30,00 \$       | 1,50 \$     | 2,99 \$         | 34,49 \$    |
| Conférence entreprise | 5 000,00 \$    | 250,00 \$   | 498,75 \$       | 5 748,75 \$ |
| Pack de cinq quiz     | 10,00 \$       | 0,50 \$     | 1,00 \$         | 11,50 \$    |

**Exemple détaillé en cents — abonnement mensuel :**

- Sous-total : 30,00 \$ = 3 000 cents.
- TPS : 3 000 × 0,05 = 150 cents = 1,50 \$.
- TVQ : 3 000 × 0,09975 = 299,25 cents, arrondi à 299 cents = 2,99 \$.
- Total : 3 000 + 150 + 299 = 3 449 cents = 34,49 \$.

Les calculs finaux doivent être effectués côté serveur, jamais à partir d'un total fourni par le navigateur.

## 3.5 Justification des prix et du modèle

- **Examen blanc à 4 \$ :** tarif d'entrée pour un besoin ponctuel ; il reste inférieur au budget de 5 \$ indiqué par Yoann.
- **Mentorat à 150 \$ l'heure :** service humain individualisé nécessitant du temps d'un formateur. Il se situe dans la fourchette du mentorat technique individuel.
- **Abonnement à 30 \$ par mois :** adapté à un usage continu et à l'accès à un catalogue de ressources. Il correspond au budget psychologique indiqué par le persona pour une préparation suivie.
- **Conférence entreprise à 5 000 \$ pour deux heures :** offre B2B à valeur plus élevée, destinée à un groupe d'employés. Le tarif couvre la préparation, l'animation par le formateur et jusqu'à 30 participants.
- **Pack de cinq quiz à 10 \$ :** permet de s’entraîner avant de passer un examen. Reste moins cher par quiz que l’examen.

Les frais Stripe sont des frais de traitement facturés à FormaTech et ne sont pas ajoutés comme frais cachés au client. Leur montant réel dépend du moyen de paiement et du contrat Stripe.

## 3.6 Parcours de paiement

| **Parcours**      | **Ce que voit l'utilisateur**                                                                      | **Ce que fait le système**                                                                                                                    | **Règle**     |
| ----------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| Achat ponctuel    | Sélection de l'examen ou du mentorat, récapitulatif des taxes, paiement, confirmation et reçu      | Vérifie le produit, le prix et les droits ; crée une commande en attente ; crée la session Stripe ; confirme la commande après webhook valide | RM-01 à RM-05 |
| Abonnement        | Présentation du plan à 30 \$/mois, conditions, paiement et confirmation de l'activation            | Crée ou met à jour l'abonnement Stripe ; active l'accès après confirmation du paiement ou de l'essai                                          | RM-06 à RM-09 |
| Renouvellement    | Reçoit la facture ou notification de renouvellement                                                | Traite l'événement Stripe de paiement réussi et prolonge la période d'accès                                                                   | RM-07         |
| Échec de paiement | Message indiquant que le paiement n'a pas abouti ; invitation à mettre à jour le moyen de paiement | Enregistre l'échec, notifie l'utilisateur et applique la période de grâce définie                                                             | RM-08         |
| Annulation        | Peut demander l'annulation depuis son compte et voit la date de fin d'accès                        | Programme la fin de l'abonnement à la fin de la période déjà payée ; ne renouvelle pas                                                        | RM-09         |
| Remboursement     | Peut soumettre une demande et consulter son statut                                                 | Vérifie l'éligibilité, enregistre la décision et déclenche le remboursement Stripe si autorisé                                                | RM-10         |

**Règles de parcours :**

- Période de grâce après échec de renouvellement : 7 jours ; l'accès Premium est maintenu pendant cette période.
- Annulation : possible à tout moment ; accès maintenu jusqu'à la fin de la période déjà payée.
- Remboursement : demande possible dans les 48 heures suivant l'achat, à condition que le contenu n'ait pas été consommé ; décision par un administrateur. Le remboursement est initié dans un délai cible de 5 jours ouvrables après approbation. Ces conditions doivent être validées par l'équipe et adaptées aux obligations légales et commerciales.

## 3.7 Événements Stripe traités

| **Événement Stripe**          | **Utilisation dans FormaTech**                                                                                                                 |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| checkout.session.completed    | Confirmer la finalisation d'une session Checkout et retrouver la commande associée ; ne pas se fier uniquement à la redirection du navigateur. |
| payment_intent.succeeded      | Confirmer un paiement ponctuel réussi, après vérification de la signature et de la cohérence de la commande.                                   |
| payment_intent.payment_failed | Enregistrer l'échec d'un paiement ponctuel et afficher une information claire à l'utilisateur.                                                 |
| invoice.paid                  | Confirmer le paiement d'une facture d'abonnement et prolonger l'accès.                                                                         |
| invoice.payment_failed        | Marquer l'abonnement en retard et appliquer la période de grâce.                                                                               |
| customer.subscription.updated | Synchroniser le statut et les dates de période de l'abonnement.                                                                                |
| customer.subscription.deleted | Terminer l'accès à la fin de la période autorisée, selon le statut et la date de fin.                                                          |
| charge.refunded               | Synchroniser le remboursement confirmé.                                                                                                        |

Les événements reçus doivent être authentifiés, traités de façon idempotente et enregistrés dans un journal.

# 4. Périmètre

## 4.1 Inclus dans le projet

- Création de compte, connexion et gestion du profil.
- Consultation du catalogue de quiz, examens blancs et conférences.
- Réalisation de quiz thématiques avec correction immédiate et explications.
- Accès gratuit limité à deux examens blancs, cinq quiz et une conférence de découverte.
- Achat ponctuel d'un examen blanc ou d’un pack de quiz.
- Achat et réservation d'une séance de mentorat.
- Abonnement mensuel et gestion de son statut.
- Accès Premium aux contenus inclus dans le catalogue.
- Achat d'une conférence entreprise.
- Panier ou récapitulatif avant paiement.
- Calcul et affichage de la TPS, de la TVQ et du total.
- Paiement via Stripe Checkout.
- Confirmation de paiement par webhook signé.
- Historique des commandes et reçus.
- Tableau de bord minimal pour les formateurs ou administrateurs afin de gérer le contenu.

## 4.2 Hors périmètre de la première version

- Application mobile native iOS ou Android.
- Création automatique de cours par intelligence artificielle.
- Système complet de visioconférence développé sur mesure.
- Marketplace ouverte avec partage automatique des revenus entre plusieurs formateurs.
- Application multilingue complète.
- Facturation comptable avancée pour les entreprises.
- Abonnement annuel.
- Recommandations personnalisées par IA.

## 4.3 Technologie choisie

| **Couche**       | **Choix**                                                | **Justification**                                                                                                                                    |
| ---------------- | -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Front-end        | Next.js (App Router), TypeScript, Tailwind CSS           | Technologie recommandée par le cours ; rendu serveur rapide pour le catalogue (ENF-07) ; typage partagé avec le back-end.                            |
| Back-end         | Server Actions et Route Handlers Next.js, validation Zod | Même dépôt que le front-end ; le webhook Stripe est une route dédiée ; chaque entrée est validée côté serveur (RM-02, RM-18).                        |
| Base de données  | PostgreSQL sur Neon, Prisma ORM 7                        | Base relationnelle adaptée aux commandes et aux contraintes (CHECK, UNIQUE, FK) ; Prisma fournit le typage, les enums et des migrations versionnées. |
| Authentification | Clerk                                                    | Aucun mot de passe stocké par FormaTech ; sessions sécurisées ; l'utilisateur Clerk est relié au modèle User par clerkId.                            |
| Paiement         | Stripe Checkout, Stripe Billing et webhooks signés       | Aucune donnée de carte chez FormaTech (ENF-01) ; gestion native des abonnements, des échecs de paiement et des remboursements.                       |
| Hébergement      | Vercel (application), Neon AWS US East (base de données) | Déploiement continu depuis GitHub ; voir ENF-06 pour la localisation des données.                                                                    |
| Outils           | GitHub, Claude Code, Vitest                              | Historique et revues de code ; agent IA encadré par CLAUDE.md ; tests unitaires des calculs de taxes et des règles d'accès.                          |

# 5. Acteurs et cas d'utilisation

## 5.1 Acteurs

| **Acteur**           | **Rôle**                                                                                                   |
| -------------------- | ---------------------------------------------------------------------------------------------------------- |
| Visiteur             | Consulte les offres, les prix et les informations publiques.                                               |
| Apprenant            | Crée un compte, consulte les contenus, achète un produit, passe un examen blanc et consulte ses résultats. |
| Abonné Premium       | Dispose des droits d'accès liés à un abonnement valide.                                                    |
| Formateur            | Publie ou anime des conférences et propose des disponibilités de mentorat.                                 |
| Administrateur       | Gère les utilisateurs, contenus, remboursements et incidents.                                              |
| Entreprise acheteuse | Achète une conférence de formation pour ses employés.                                                      |
| Stripe               | Prestataire externe de paiement et de gestion des abonnements.                                             |

## 5.2 Diagramme de cas d'utilisation

```mermaid
flowchart LR
    V[Visiteur]
    A[Apprenant]
    P[Abonné Premium]
    F[Formateur]
    AD[Administrateur]
    E[Entreprise]
    S[Stripe]
    subgraph FT[FormaTech]
      C1((Consulter le catalogue))
      C2((Créer un compte))
      C3((Se connecter))
      C4((Acheter un examen blanc))
      C5((Passer un examen blanc))
      C6((Réserver un mentorat))
      C7((Souscrire à Premium))
      C8((Gérer son abonnement))
      C9((Consulter ses achats et reçus))
      C10((Publier une conférence))
      C11((Gérer les contenus))
      C12((Traiter un remboursement))
      C13((Payer))
      C14((Calculer taxes et total))
      C15((Confirmer le paiement par webhook))
      C16((Acheter une conférence entreprise))
      C17((Mettre à jour le moyen de paiement))
    end
    V --> C1
    V --> C2
    V --> C3
    A --> C1
    A --> C4
    A --> C5
    A --> C6
    A --> C7
    A --> C8
    A --> C9
    P --> C5
    P --> C9
    F --> C10
    AD --> C11
    AD --> C12
    E --> C16
    C4 -.->|include| C13
    C6 -.->|include| C13
    C7 -.->|include| C13
    C16 -.->|include| C13
    C13 -.->|include| C14
    C13 -.->|include| C15
    S <--> C13
    P --> C17
    C17 -.->|extend| C8
    S --> C15
```

## 5.3 Description détaillée du cas « Payer »

| **Élément**           | **Description**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identifiant           | UC-01                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Acteur principal      | Apprenant ou entreprise acheteuse                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Acteurs secondaires   | Stripe, système FormaTech                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Préconditions         | L'utilisateur est identifié si le produit l'exige ; le produit existe et est disponible ; son prix est défini côté serveur.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Déclencheur           | L'utilisateur sélectionne « Payer ».                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Scénario nominal      | 1\. Le serveur recharge le produit et son prix depuis la base. 2. Il vérifie les droits Premium et évite une double facturation pour un contenu inclus. 3. Il calcule le sous-total, la TPS, la TVQ et le total. 4. Il crée une commande PENDING. 5. Il demande à Stripe de créer une session Checkout. 6. Le navigateur redirige l'utilisateur vers Stripe. 7. Stripe traite le paiement. 8. Stripe envoie un webhook signé. 9. Le serveur vérifie la signature et l'idempotence. 10. Le serveur marque la commande PAID et accorde l'accès. 11. L'utilisateur voit la confirmation et retrouve son reçu. |
| Exceptions            | Carte refusée ; session expirée ; produit devenu indisponible ; montant incohérent ; webhook invalide ; événement déjà traité.                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Postconditions succès | Commande payée, paiement enregistré, droit d'accès associé au compte.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Postconditions échec  | Aucune commande marquée PAID ; l'utilisateur reçoit un message et peut réessayer.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

# 6. User stories et critères d'acceptation

L'équipe étant composée de trois membres, le backlog comporte 20 user stories afin de couvrir les principaux parcours fonctionnels, dont les quiz et les examens blancs.

## 6.1 Backlog priorisé — MoSCoW

| **ID** | **User story**                                                                                                                                                 | **Priorité** |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| US-01  | En tant que visiteur, je veux consulter le catalogue des examens blancs, packs de quiz et conférences afin de trouver une ressource adaptée à mon objectif.    | Must         |
| US-02  | En tant qu'apprenant, je veux créer un compte afin d’accéder aux services de la plateforme.                                                                    | Must         |
| US-03  | En tant qu’apprenant, je veux me connecter afin de retrouver mes achats et mes résultats.                                                                      | Must         |
| US-04  | En tant qu'apprenant, je veux consulter les détails et le prix d’un service afin de décider de l'acheter.                                                      | Must         |
| US-05  | En tant qu'apprenant, je veux acheter un service à l'unité afin de préparer une certification précise.                                                         | Must         |
| US-06  | En tant qu'apprenant, je veux voir le sous-total, la TPS, la TVQ et le total avant de payer afin de connaître le montant exact.                                | Must         |
| US-07  | En tant qu'apprenant, je veux recevoir une confirmation et un reçu après un paiement réussi afin de conserver une preuve d'achat.                              | Must         |
| US-08  | En tant qu'apprenant, je veux recevoir un message clair si mon paiement échoue afin de pouvoir corriger mon moyen de paiement.                                 | Must         |
| US-09  | En tant qu'apprenant, je veux souscrire à l'abonnement mensuel afin d'accéder aux examens blancs, packs de quiz et conférences inclus dans Premium.            | Must         |
| US-10  | En tant qu'abonné, je veux consulter et annuler mon abonnement afin de gérer mes dépenses et mon accès.                                                        | Must         |
| US-11  | En tant qu'apprenant, je veux réserver une séance de mentorat individuel afin d'obtenir de l'aide personnalisée.                                               | Must         |
| US-12  | En tant qu'apprenant, je veux retrouver mes achats et mes résultats dans mon compte afin de suivre ma préparation.                                             | Should       |
| US-13  | En tant qu'entreprise, je veux acheter une conférence de deux heures afin de former mes employés.                                                              | Should       |
| US-14  | En tant qu'apprenant, je veux demander un remboursement admissible afin de récupérer le montant d'un achat selon la politique publiée.                         | Should       |
| US-15  | En tant que formateur ou administrateur, je veux gérer les conférences et disponibilités de mentorat afin de maintenir le catalogue à jour.                    | Could        |
| US-16  | En tant qu'apprenant, je veux passer des examens blancs et des quiz classés par certification et par thème afin de vérifier progressivement mes connaissances. | Must         |
| US-17  | En tant qu'apprenant, je veux obtenir une correction avec une explication après chaque examen blanc ou quiz afin de comprendre mes erreurs.                    | Must         |
| US-18  | En tant qu’administrateur, je veux gérer les examens blancs et les quiz afin de maintenir le catalogue à jour.                                                 | Must         |
| US-19  | En tant qu’administrateur, je veux gérer les accès et les utilisateurs afin d’attribuer ou révoquer des rôles et contrôler les droits sur la plateforme.       | Must         |
| US-20  | En tant qu'abonné, je veux mettre à jour mon moyen de paiement afin d'éviter l'interruption de mon accès Premium après un échec de renouvellement.             | Should       |

## 6.2 Critères d'acceptation

### US-16 — Réaliser un quiz thématique ou un examen blanc

- Étant donné qu'un quiz est publié et actif, quand l'apprenant le démarre, alors le système lui présente les questions et les choix de réponse associés.
- Étant donné que les réponses sont soumises, quand elles sont évaluées, alors le système indique si elles sont correctes et affiche les explications configurées pour ces questions.
- Étant donné que l'apprenant termine le quiz ou l’examen blanc, quand le résultat est calculé, alors le système affiche le score, le nombre de bonnes réponses et les notions à revoir.
- Étant donné qu'un quiz ou un examen blanc est gratuit ou inclus dans les droits Premium, quand l'utilisateur y accède, alors aucun paiement supplémentaire n'est demandé. Si le quiz ou l’examen blanc est payant, le contrôle d'accès est effectué côté serveur.

### US-17 — Consulter les résultats d'un quiz ou d’un examen blanc

- Étant donné qu'un apprenant a terminé un quiz ou un examen blanc, quand il consulte son résultat, alors il voit son score et le détail des réponses selon les règles de correction du quiz ou un examen blanc.
- Étant donné qu'un apprenant recommence un quiz ou un examen blanc, quand une nouvelle tentative est créée, alors l'historique conserve les tentatives précédentes sans les écraser.

### US-05 — Acheter un service

- Étant donné qu'un service est disponible et que l'utilisateur n'y a pas déjà accès via Premium, quand il confirme l'achat, alors le serveur crée une commande en attente et une session Stripe.
- Étant donné que l'utilisateur possède un abonnement valide incluant ce service, quand il ouvre le service, alors le système lui donne accès sans créer de paiement supplémentaire.
- Étant donné que le produit est désactivé, quand l'utilisateur tente de l'acheter, alors le serveur refuse la commande.

### US-06 — Afficher les taxes

- Étant donné un examen à 15,00 \$, quand le récapitulatif est affiché, alors il présente 15,00 \$ de sous-total, 0,75 \$ de TPS, 1,50 \$ de TVQ et 17,25 \$ au total.
- Étant donné que le navigateur envoie un total modifié, quand le serveur traite la commande, alors il recalcule le montant à partir des prix enregistrés et ignore le total fourni par le client.

### US-07 — Confirmer un paiement

- Étant donné qu'un paiement Stripe est réussi et que le webhook possède une signature valide, quand le serveur le traite, alors la commande passe à PAID et le droit d'accès est accordé.
- Étant donné que l'utilisateur revient sur la page de succès sans qu'un webhook valide ait été reçu, quand la page se charge, alors la commande n'est pas automatiquement marquée payée.

### US-08 — Paiement refusé

- Étant donné que Stripe indique un paiement refusé, quand le webhook ou le retour de paiement est traité, alors la commande ne passe pas à PAID et un message permet de réessayer.
- Étant donné qu'un paiement échoue, quand le système affiche le récapitulatif, alors le montant et le produit restent identifiables sans exposer de données sensibles de carte.

### US-09 — Souscrire à Premium

- Étant donné qu'un utilisateur choisit l'abonnement à 30,00 \$ par mois, quand il confirme, alors le récapitulatif affiche TPS, TVQ et total de 34,49 \$.
- Étant donné que Stripe confirme le paiement ou l'activation de l'essai selon la configuration retenue, quand le webhook valide est traité, alors le statut de l'abonnement est mis à jour.
- Étant donné qu'un abonnement n'est pas actif ou en période d'essai/grâce autorisée, quand l'utilisateur demande un contenu Premium, alors l'accès est refusé.

### US-10 — Annuler l'abonnement

- Étant donné qu'un abonnement est actif, quand l'utilisateur demande son annulation, alors le renouvellement futur est désactivé.
- Étant donné que la période payée n'est pas terminée, quand l'utilisateur annule, alors son accès demeure actif jusqu'à la date de fin de période.

### US-11 — Réserver un mentorat

- Étant donné qu'un créneau de mentorat est disponible, quand l'utilisateur le sélectionne et paie, alors la réservation est confirmée uniquement après réception d'une confirmation de paiement valide.
- Étant donné qu'un créneau n'est plus disponible, quand l'utilisateur tente de le réserver, alors le serveur refuse la réservation et ne confirme aucun paiement pour ce créneau.

### US-14 — Demander un remboursement

- Étant donné qu'un achat respecte les conditions de remboursement, quand l'utilisateur soumet une demande, alors un remboursement est enregistré avec le statut PENDING.
- Étant donné qu'un administrateur approuve la demande, quand le remboursement Stripe est confirmé, alors le remboursement passe à SUCCEEDED et la commande passe à REFUNDED ou PARTIALLY_REFUNDED.
- Étant donné qu'une demande ne respecte pas la politique, quand elle est examinée, alors elle est refusée avec un motif et aucun remboursement Stripe n'est créé.

### US-20 — Mettre à jour le moyen de paiement

- Étant donné qu'un abonnement est PAST_DUE après un échec de renouvellement, quand l'abonné met à jour sa carte et que le webhook invoice.paid valide est reçu, alors l'abonnement redevient ACTIVE et l'accès Premium est maintenu.
- Étant donné que la nouvelle carte est aussi refusée, quand Stripe renvoie l'échec, alors l'abonnement reste PAST_DUE et l'accès est suspendu à la fin des 7 jours de grâce (RM-09).

## 6.3 Cas d'utilisation complémentaires

- UC-02 : créer un compte.
- UC-03 : se connecter.
- UC-04 : consulter le catalogue.
- UC-05 : passer un examen blanc.
- UC-06 : réserver un mentorat.
- UC-07 : souscrire à Premium.
- UC-08 : annuler un abonnement.
- UC-09 : demander un remboursement.
- UC-10 : mettre à jour le moyen de paiement (extension de « Gérer son abonnement »).
- UC-11 : publier une conférence.

# 7. Règles métier

| **ID** | **Règle métier**                                                                                                                                                                                            |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RM-01  | Tous les prix et montants monétaires sont enregistrés en cents entiers (CAD), jamais en nombres flottants.                                                                                                  |
| RM-02  | Le prix d'un produit est toujours relu depuis la base de données côté serveur ; le montant envoyé par le navigateur n'est jamais considéré comme fiable.                                                    |
| RM-03  | La TPS (5 %) et la TVQ (9,975 %) sont calculées côté serveur sur le montant taxable, arrondies séparément au cent près.                                                                                     |
| RM-04  | Une commande ne devient PAID qu'après réception et vérification d'un webhook Stripe valide.                                                                                                                 |
| RM-05  | Un même événement webhook Stripe ne peut être traité qu'une seule fois ; son identifiant est unique.                                                                                                        |
| RM-06  | Un utilisateur ne peut accéder à un contenu payant que si l'achat correspondant est payé ou si un abonnement valide inclut ce contenu.                                                                      |
| RM-07  | L'abonnement Premium donne accès aux examens blancs, aux quiz et conférences explicitement inclus dans le catalogue Premium ; le mentorat individuel reste payé à la séance.                                |
| RM-08  | Un abonnement en cours d'annulation reste accessible jusqu'à la fin de la période payée.                                                                                                                    |
| RM-09  | Après un échec de renouvellement, une période de grâce de 7 jours s'applique ; à son expiration sans paiement, l'accès Premium est suspendu.                                                                |
| RM-10  | Un remboursement est soumis à la politique publiée : demande dans les 48 heures suivant l'achat et contenu non consommé ; décision par un administrateur.                                                   |
| RM-11  | Une commande conserve une copie du nom du produit et du prix au moment de l'achat afin que l'historique reste exact si le catalogue change.                                                                 |
| RM-12  | Un utilisateur ne peut consulter ou modifier que ses propres achats, résultats, réservations et données d'abonnement.                                                                                       |
| RM-13  | Les actions d'administration et de publication sont réservées aux rôles autorisés.                                                                                                                          |
| RM-14  | Une conférence entreprise est facturée au prix fixé par l'offre et associée à l'entreprise acheteuse.                                                                                                       |
| RM-15  | Les contenus inclus dans Premium ne sont pas facturés une seconde fois à un abonné dont l'accès est valide.                                                                                                 |
| RM-16  | Un examen blanc est associé à une certification ; un quiz est associé à un topic. Les questions d'examen et les questions de quiz sont distinguées par leur rattachement exclusif à Certification ou Topic. |
| RM-17  | Les questions et réponses d'un quiz ou d’un examen blanc sont chargées depuis la base de données ; les réponses correctes ne doivent pas être exposées au navigateur avant la soumission de la réponse.     |
| RM-18  | La correction d'un quiz ou d’un examen blanc est calculée côté serveur à partir des réponses enregistrées comme correctes. Le score envoyé par le navigateur n'est jamais considéré comme fiable.           |
| RM-19  | Une tentative de quiz ou d’examen blanc est associée à un utilisateur, un quiz ou un examen blanc, une date de début, une date de fin et un résultat. Les tentatives précédentes sont conservées.           |
| RM-20  | Le quiz ou examen blanc affiche une correction après la complétion de la tentative du quiz ou de l’examen, incluant une explication.                                                                        |
| RM-21  | Les règles d'accès aux quiz ou examens blancs (gratuit, achat ponctuel ou Premium) sont vérifiées côté serveur avant de démarrer une tentative.                                                             |

# 8. Exigences non fonctionnelles

| **ID** | **Catégorie**            | **Exigence mesurable**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------ | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| ENF-01 | Paiement / sécurité      | Les données de carte sont saisies sur une page hébergée par Stripe ; FormaTech ne stocke jamais les numéros de carte ni les codes de sécurité.                                                                                                                                                                                                                                                                                                                                                               |
| ENF-02 | Sécurité                 | Toutes les pages et communications utilisent HTTPS en environnement déployé ; les secrets Stripe, Clerk et base de données sont stockés dans des variables d'environnement et ne sont jamais committés.                                                                                                                                                                                                                                                                                                      |
| ENF-03 | Sécurité                 | Les webhooks Stripe sont validés avec leur signature ; un webhook invalide est rejeté et n'entraîne aucune activation d'accès.                                                                                                                                                                                                                                                                                                                                                                               |
| ENF-04 | Confidentialité          | Données collectées : prénom, nom et courriel (via Clerk), historique des commandes, abonnements, tentatives et résultats. Aucune donnée de carte. Le consentement est recueilli par une case à cocher non précochée à l'inscription, avec un lien vers la politique de confidentialité.                                                                                                                                                                                                                      |
| ENF-05 | Loi 25                   | Durée de conservation : données de compte conservées tant que le compte est actif, puis anonymisées dans les 30 jours suivant une demande de suppression (deletedAt) ; commandes et remboursements conservés 6 ans pour les obligations fiscales. L'utilisateur peut demander l'accès, la rectification ou la suppression depuis son compte. Responsable de la protection des renseignements personnels : un membre de l'équipe désigné à la section 12.2, joignable à confidentialite@formatech.exemple.ca. |
| ENF-06 | Hébergement / vie privée | La base Neon est hébergée chez AWS, région US East (N. Virginia), hors du Québec ; Clerk, Stripe et Vercel traitent aussi des données aux États-Unis. Une évaluation des facteurs relatifs à la vie privée (EFVP) est réalisée avant toute mise en production. Seules des données fictives sont utilisées pendant le projet.                                                                                                                                                                                 |
| ENF-07 | Performance              | Le catalogue et le récapitulatif de commande s'affichent en moins de 2 secondes (Largest Contentful Paint mesuré avec Lighthouse sur la version déployée, profil mobile, médiane de 3 mesures).                                                                                                                                                                                                                                                                                                              |
| ENF-08 | Transparence             | Le panier affiche le sous-total, la TPS, la TVQ et le total avant la redirection vers Stripe ; aucun frais non annoncé n'est ajouté à la dernière étape.                                                                                                                                                                                                                                                                                                                                                     |
| ENF-09 | Fiabilité                | Le traitement d'un webhook est idempotent ; les événements déjà traités ne créent pas de deuxième commande ni de deuxième droit d'accès.                                                                                                                                                                                                                                                                                                                                                                     |
| ENF-10 | Accessibilité            | Les formulaires essentiels sont utilisables au clavier ; les champs ont des libellés explicites et les erreurs sont associées au champ concerné.                                                                                                                                                                                                                                                                                                                                                             |
| ENF-11 | Compatibilité            | L'application est testée sur les deux dernières versions stables de Chrome, Edge, Firefox et Safari, ainsi que sur un affichage mobile responsive.                                                                                                                                                                                                                                                                                                                                                           |
| ENF-12 | Maintenabilité           | Le calcul des taxes, la validation des commandes et les règles d'accès Premium sont couverts par des tests automatisés.                                                                                                                                                                                                                                                                                                                                                                                      |

# 9. Modèle de données et diagramme de classes

Le modèle de données correspond au schéma Prisma V2 consolidé (prisma/schema.prisma, Prisma 7 et PostgreSQL sur Neon). Ce fichier est la référence technique pour les entités, les clés étrangères, les relations, les énumérations et les index. Les deux contraintes SQL décrites à la section 9.5 sont ajoutées manuellement dans la migration PostgreSQL.

## 9.1 Principes de modélisation

- Les identifiants sont générés par cuid(). Seul WebhookEvent utilise comme clé primaire l'identifiant Stripe de l'événement (evt\_…).
- Les montants sont stockés en entiers nommés ...Cents. La devise des commandes est CAD par défaut.
- Un produit commercial (Product) est relié à une seule fiche spécialisée selon Product.type : Exam, Quiz, QuizPack, Conference ou MentoringSlot (relation 1–0..1, productId unique).
- Les commandes figent le nom et le prix du produit au moment de l'achat (productName, unitPriceCents, subtotalCents dans OrderItem).
- Les rôles, types et statuts sont des énumérations Prisma (section 9.3).
- Les identifiants Stripe (stripeSessionId, stripeSubscriptionId, stripeRefundId) sont uniques lorsqu'ils sont présents.
- Suppression en cascade (Cascade) pour les éléments qui n'existent pas sans leur parent : fiche spécialisée d'un produit, lignes de commande, options de réponse, associations ordonnées, réponses de tentative, ainsi que le panier et ses lignes (donnée temporaire, supprimée avec l'utilisateur ou le produit).
- Suppression bloquée (Restrict) pour préserver l'historique : utilisateurs, commandes, remboursements, tentatives, référentiels et questions déjà utilisées. Le lien facultatif vers une ligne de commande passe à NULL (SetNull) si la ligne disparaît.
- Les utilisateurs sont désactivés par suppression logique (deletedAt) pour la conformité à la Loi 25 et au RGPD. Les commandes et remboursements ne sont jamais supprimés physiquement.
- Les événements webhook sont enregistrés avec leur identifiant Stripe unique afin d'empêcher le double traitement.
- Les clés étrangères et les champs de recherche fréquents sont indexés (section 9.6).

## 9.2 Entités

Le symbole ? désigne un champ facultatif.

| **Entité**              | **Rôle et attributs principaux**                                                                                                                                                                 |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| User                    | Compte utilisateur synchronisé avec Clerk : id, clerkId (unique), email (unique), firstName, lastName, role (UserRole, USER par défaut), createdAt, updatedAt, deletedAt? (suppression logique). |
| Product                 | Produit du catalogue : id, slug (unique), name, description, type (ProductType), priceCents, status (ProductStatus, DRAFT par défaut), isPremiumIncluded, createdAt, updatedAt.                  |
| Exam                    | Fiche examen blanc : id, productId (unique), certificationId, durationMinutes, passingScore, totalQuestions, shuffleQuestions, active.                                                           |
| Quiz                    | Fiche quiz thématique : id, productId (unique), topicId, description, totalQuestions, active.                                                                                                    |
| QuizPack                | Fiche pack de quiz : id, productId (unique), description.                                                                                                                                        |
| QuizPackItem            | Quiz inclus dans un pack, dans un ordre défini : id, quizPackId, quizId, position.                                                                                                               |
| Certification           | Référentiel des certifications : id, code (unique), name.                                                                                                                                        |
| Topic                   | Référentiel des thèmes : id, name (unique).                                                                                                                                                      |
| Question                | Question de la banque : id, certificationId? (question d'examen), topicId? (question de quiz), prompt, explanation, questionType, difficulty, active, createdAt, updatedAt.                      |
| AnswerOption            | Choix de réponse : id, questionId, label, isCorrect, position. Le champ isCorrect n'est jamais transmis au client avant la soumission.                                                           |
| QuizQuestion            | Association ordonnée entre un quiz et ses questions : id, quizId, questionId, position.                                                                                                          |
| ExamQuestion            | Association ordonnée entre un examen et ses questions : id, examId, questionId, position.                                                                                                        |
| QuizAttempt             | Tentative de quiz : id, userId, quizId, status (AttemptStatus), score?, totalQuestions, startedAt, completedAt?.                                                                                 |
| QuizAttemptAnswer       | Réponse donnée pendant une tentative de quiz : id, attemptId, questionId, selectedOptionId?, isCorrect?, position.                                                                               |
| ExamAttempt             | Tentative d'examen blanc : id, userId, examId, status (AttemptStatus), score?, totalQuestions, startedAt, completedAt?.                                                                          |
| ExamAttemptAnswer       | Réponse donnée pendant une tentative d'examen : id, attemptId, questionId, selectedOptionId?, isCorrect?, position.                                                                              |
| Conference              | Fiche conférence : id, productId (unique), instructorId, audience (Audience), startsAt, durationMinutes, maxParticipants?, location?, seatsTaken (0 par défaut, places réservées ou vendues). |
| ConferenceParticipation | Inscription à une conférence : id, userId, conferenceId, orderItemId? (unique), status, registeredAt.                                                                                            |
| MentoringSlot           | Créneau de mentorat : id, productId (unique), mentorId, startsAt, durationMinutes, status (MentoringSlotStatus).                                                                                 |
| MentoringBooking        | Réservation d'un créneau : id, userId, mentoringSlotId, orderItemId? (unique), status, reservedUntil?, createdAt, confirmedAt?.                                                                  |
| Order                   | Commande : id, userId, status (OrderStatus), currency (CAD), subtotalCents, discountCents, tpsCents, tvqCents, totalCents, stripeSessionId? (unique), createdAt, paidAt?, reservedUntil? (fin de la réservation des places). |
| OrderItem               | Ligne de commande figée : id, orderId, productId, productName, unitPriceCents, quantity, subtotalCents.                                                                                          |
| Subscription            | Abonnement Stripe : id, userId, stripeCustomerId?, stripeSubscriptionId (unique), status, currentPeriodStart, currentPeriodEnd, gracePeriodEnd?, createdAt, updatedAt.                           |
| Refund                  | Remboursement : id, orderId, amountCents, status (RefundStatus), reason?, stripeRefundId? (unique), createdAt.                                                                                   |
| WebhookEvent            | Journal des événements Stripe : id (identifiant evt\_… de Stripe), type, processedAt?, status (WebhookStatus), createdAt.                                                                        |
| AccessGrant             | Droit d'accès : id, userId, productId, sourceType (AccessSourceType), sourceId?, validUntil?, createdAt.                                                                                         |
| Cart                    | Panier persistant, un par utilisateur ; ne contient aucun prix (RM-02) : id, userId (unique), createdAt, updatedAt. |
| CartItem                | Ligne de panier : id, cartId, productId, quantity (1 par défaut), addedAt. Un produit n'apparaît qu'une fois par panier. |
| Plan                    | Plan d'abonnement affiché sur la page de tarifs : id, slug (unique), name, description, features (liste), monthlyPriceCents, active, position, createdAt. |

### 9.2.1 Catalogue commercial

Product porte les informations commerciales : prix, statut de publication et inclusion dans Premium. Selon Product.type, une seule fiche spécialisée est renseignée : Exam (EXAM), Quiz (QUIZ), QuizPack (QUIZ_PACK), Conference (CONFERENCE) ou MentoringSlot (MENTORING). La suppression d'un produit supprime sa fiche. La cohérence entre Product.type et la fiche renseignée est contrôlée dans les services applicatifs.

Un QuizPack regroupe plusieurs quiz au moyen de QuizPackItem. Un même quiz peut figurer dans plusieurs packs, mais une seule fois par pack et à une position unique.

### 9.2.2 Référentiels pédagogiques

Certification et Topic sont deux référentiels distincts. Exam référence une Certification ; Quiz référence un Topic. Une Certification regroupe les examens et les questions de certification. Un Topic regroupe les quiz et les questions thématiques. Un référentiel ne peut pas être supprimé tant que des examens, des quiz ou des questions y sont rattachés.

### 9.2.3 Questions d'examen et questions de quiz

Le modèle Question est commun, mais chaque question appartient à une seule famille : une question d'examen référence Certification et ne référence pas Topic ; une question de quiz référence Topic et ne référence pas Certification. Cette exclusivité est imposée par la contrainte XOR de la section 9.5. Les associations sont séparées : ExamQuestion relie un examen à ses questions ; QuizQuestion relie un quiz à ses questions. Chaque association possède un champ position pour conserver l'ordre. Une question ne peut figurer qu'une fois dans un même quiz ou examen.

### 9.2.4 Tentatives et réponses

Les parcours sont séparés : QuizAttempt et QuizAttemptAnswer pour les quiz ; ExamAttempt et ExamAttemptAnswer pour les examens. Chaque réponse conserve questionId, selectedOptionId, isCorrect et position. La position permet de retrouver l'ordre présenté à l'apprenant. Le nombre de questions de la tentative est conservé dans totalQuestions.

Une tentative débute à IN_PROGRESS ; score et completedAt restent vides jusqu'à la fin. selectedOptionId et isCorrect restent vides tant que la question n'a pas reçu de réponse. Une option déjà choisie dans une tentative ne peut pas être supprimée : on désactive la question plutôt que de la supprimer, afin de préserver l'historique.

### 9.2.5 Mentorat et historique des réservations

Le mentor d'un créneau est un User (mentorId). MentoringSlot peut posséder plusieurs enregistrements MentoringBooking dans le temps afin de conserver l'historique. Une seule réservation au maximum peut toutefois être active sur un créneau : les statuts PENDING et CONFIRMED sont protégés par un index unique partiel PostgreSQL. Les réservations CANCELLED et EXPIRED restent conservées. Une réservation payée est reliée à sa ligne de commande par orderItemId ; reservedUntil borne la durée de blocage d'une réservation en attente de paiement.

### 9.2.6 Conférences

Une Conference est animée par un formateur (instructorId, relation vers User) et vise un public défini par l'énumération Audience (STUDENT ou ENTERPRISE). ConferenceParticipation enregistre l'inscription d'un utilisateur ; un utilisateur ne peut s'inscrire qu'une seule fois à une même conférence. Une participation payée référence sa ligne de commande par orderItemId.

### 9.2.7 Commandes et droits d'accès

Order et OrderItem enregistrent les achats et figent le nom et le prix au moment de la commande. Refund conserve les remboursements, partiels ou complets, d'une commande. Subscription conserve l'état de l'abonnement Stripe, sa période en cours (currentPeriodStart, currentPeriodEnd) et la fin de la période de grâce (gracePeriodEnd, RM-09). AccessGrant centralise les droits d'accès obtenus par achat, abonnement ou attribution administrative (PURCHASE, SUBSCRIPTION, ADMIN_GRANT). WebhookEvent permet de tracer les événements Stripe et leur traitement idempotent.

## 9.3 Énumérations

| **Énumération**               | **Valeurs**                                                    | **Utilisée par**                       |
| ----------------------------- | -------------------------------------------------------------- | -------------------------------------- |
| UserRole                      | USER, ADMIN, INSTRUCTOR                                        | User.role                              |
| ProductType                   | EXAM, QUIZ, QUIZ_PACK, MENTORING, CONFERENCE                   | Product.type                           |
| ProductStatus                 | DRAFT, ACTIVE, INACTIVE                                        | Product.status                         |
| QuestionType                  | SINGLE_CHOICE                                                  | Question.questionType                  |
| Difficulty                    | EASY, MEDIUM, HARD                                             | Question.difficulty                    |
| AttemptStatus                 | IN_PROGRESS, COMPLETED, ABANDONED                              | QuizAttempt.status, ExamAttempt.status |
| Audience                      | STUDENT, ENTERPRISE                                            | Conference.audience                    |
| ConferenceParticipationStatus | PENDING, CONFIRMED, CANCELLED                                  | ConferenceParticipation.status         |
| MentoringSlotStatus           | AVAILABLE, HELD, BOOKED, UNAVAILABLE                           | MentoringSlot.status                   |
| MentoringBookingStatus        | PENDING, CONFIRMED, CANCELLED, EXPIRED                         | MentoringBooking.status                |
| OrderStatus                   | PENDING, PAID, FAILED, CANCELLED, PARTIALLY_REFUNDED, REFUNDED | Order.status                           |
| SubscriptionStatus            | INCOMPLETE, TRIALING, ACTIVE, PAST_DUE, CANCELLED, EXPIRED     | Subscription.status                    |
| RefundStatus                  | PENDING, SUCCEEDED, FAILED, CANCELLED                          | Refund.status                          |
| WebhookStatus                 | RECEIVED, PROCESSED, FAILED                                    | WebhookEvent.status                    |
| AccessSourceType              | PURCHASE, SUBSCRIPTION, ADMIN_GRANT                            | AccessGrant.sourceType                 |

## 9.4 Diagramme de classes

Le diagramme représente les 29 modèles, les 15 énumérations et leurs relations. Conventions de lecture :

- Losange plein (composition) : suppression en cascade (onDelete: Cascade).
- Trait simple (association) : suppression bloquée (Restrict) ou mise à NULL (SetNull).
- Flèche pointillée (dépendance) : la classe utilise l'énumération indiquée.
- Les multiplicités sont indiquées aux extrémités de chaque relation.

```mermaid
classDiagram
direction LR
%% ============================================================
%% UTILISATEURS
%% ============================================================
class User {
  +String id «PK»
  +String clerkId «unique»
  +String email «unique»
  +String firstName
  +String lastName
  +UserRole role = USER
  +DateTime createdAt
  +DateTime updatedAt
  +DateTime? deletedAt «soft delete»
}
%% ============================================================
%% CATALOGUE
%% ============================================================
class Product {
  +String id «PK»
  +String slug «unique»
  +String name
  +String description
  +ProductType type
  +Int priceCents
  +ProductStatus status = DRAFT
  +Boolean isPremiumIncluded = false
  +DateTime createdAt
  +DateTime updatedAt
}
class Exam {
  +String id «PK»
  +String productId «FK, unique»
  +String certificationId «FK»
  +Int durationMinutes
  +Int passingScore
  +Int totalQuestions
  +Boolean shuffleQuestions = false
  +Boolean active = false
}
class Quiz {
  +String id «PK»
  +String productId «FK, unique»
  +String topicId «FK»
  +String description
  +Int totalQuestions
  +Boolean active = false
}
class QuizPack {
  +String id «PK»
  +String productId «FK, unique»
  +String description
}
class QuizPackItem {
  +String id «PK»
  +String quizPackId «FK»
  +String quizId «FK»
  +Int position
}
%% ============================================================
%% RÉFÉRENTIELS PÉDAGOGIQUES
%% ============================================================
class Certification {
  +String id «PK»
  +String code «unique»
  +String name
}
class Topic {
  +String id «PK»
  +String name «unique»
}
%% ============================================================
%% BANQUE DE QUESTIONS
%% ============================================================
class Question {
  +String id «PK»
  +String? certificationId «FK — examen»
  +String? topicId «FK — quiz»
  +String prompt
  +String explanation
  +QuestionType questionType = SINGLE_CHOICE
  +Difficulty difficulty = MEDIUM
  +Boolean active = false
  +DateTime createdAt
  +DateTime updatedAt
}
class AnswerOption {
  +String id «PK»
  +String questionId «FK»
  +String label
  +Boolean isCorrect = false
  +Int position
}
class QuizQuestion {
  +String id «PK»
  +String quizId «FK»
  +String questionId «FK»
  +Int position
}
class ExamQuestion {
  +String id «PK»
  +String examId «FK»
  +String questionId «FK»
  +Int position
}
%% ============================================================
%% TENTATIVES
%% ============================================================
class QuizAttempt {
  +String id «PK»
  +String userId «FK»
  +String quizId «FK»
  +AttemptStatus status = IN_PROGRESS
  +Float? score
  +Int totalQuestions
  +DateTime startedAt
  +DateTime? completedAt
}
class QuizAttemptAnswer {
  +String id «PK»
  +String attemptId «FK»
  +String questionId «FK»
  +String? selectedOptionId «FK»
  +Boolean? isCorrect
  +Int position
}
class ExamAttempt {
  +String id «PK»
  +String userId «FK»
  +String examId «FK»
  +AttemptStatus status = IN_PROGRESS
  +Float? score
  +Int totalQuestions
  +DateTime startedAt
  +DateTime? completedAt
}
class ExamAttemptAnswer {
  +String id «PK»
  +String attemptId «FK»
  +String questionId «FK»
  +String? selectedOptionId «FK»
  +Boolean? isCorrect
  +Int position
}
%% ============================================================
%% CONFÉRENCES
%% ============================================================
class Conference {
  +String id «PK»
  +String productId «FK, unique»
  +String instructorId «FK»
  +Audience audience
  +DateTime startsAt
  +Int durationMinutes
  +Int? maxParticipants
  +String? location
  +Int seatsTaken = 0
}
class ConferenceParticipation {
  +String id «PK»
  +String userId «FK»
  +String conferenceId «FK»
  +String? orderItemId «FK, unique»
  +ConferenceParticipationStatus status = PENDING
  +DateTime registeredAt
}
%% ============================================================
%% MENTORAT
%% ============================================================
class MentoringSlot {
  +String id «PK»
  +String productId «FK, unique»
  +String mentorId «FK»
  +DateTime startsAt
  +Int durationMinutes
  +MentoringSlotStatus status = AVAILABLE
}
class MentoringBooking {
  +String id «PK»
  +String userId «FK»
  +String mentoringSlotId «FK»
  +String? orderItemId «FK, unique»
  +MentoringBookingStatus status = PENDING
  +DateTime? reservedUntil
  +DateTime createdAt
  +DateTime? confirmedAt
}
%% ============================================================
%% COMMANDES / PAIEMENTS
%% ============================================================
class Order {
  +String id «PK»
  +String userId «FK»
  +OrderStatus status = PENDING
  +String currency = "CAD"
  +Int subtotalCents
  +Int discountCents = 0
  +Int tpsCents
  +Int tvqCents
  +Int totalCents
  +String? stripeSessionId «unique»
  +DateTime createdAt
  +DateTime? paidAt
  +DateTime? reservedUntil
}
class OrderItem {
  +String id «PK»
  +String orderId «FK»
  +String productId «FK»
  +String productName
  +Int unitPriceCents
  +Int quantity = 1
  +Int subtotalCents
}
class Subscription {
  +String id «PK»
  +String userId «FK»
  +String? stripeCustomerId
  +String stripeSubscriptionId «unique»
  +SubscriptionStatus status
  +DateTime currentPeriodStart
  +DateTime currentPeriodEnd
  +DateTime? gracePeriodEnd
  +DateTime createdAt
  +DateTime updatedAt
}
class Refund {
  +String id «PK»
  +String orderId «FK»
  +Int amountCents
  +RefundStatus status = PENDING
  +String? reason
  +String? stripeRefundId «unique»
  +DateTime createdAt
}
class WebhookEvent {
  +String id «PK — evt_ Stripe»
  +String type
  +DateTime? processedAt
  +WebhookStatus status = RECEIVED
  +DateTime createdAt
}
%% ============================================================
%% PANIER
%% ============================================================
class Cart {
  +String id «PK»
  +String userId «FK, unique»
  +DateTime createdAt
  +DateTime updatedAt
}
class CartItem {
  +String id «PK»
  +String cartId «FK»
  +String productId «FK»
  +Int quantity = 1
  +DateTime addedAt
}
%% ============================================================
%% PLANS D'ABONNEMENT
%% ============================================================
class Plan {
  +String id «PK»
  +String slug «unique»
  +String name
  +String description
  +String[] features
  +Int monthlyPriceCents
  +Boolean active = true
  +Int position = 0
  +DateTime createdAt
}
%% ============================================================
%% DROITS D'ACCÈS
%% ============================================================
class AccessGrant {
  +String id «PK»
  +String userId «FK»
  +String productId «FK»
  +AccessSourceType sourceType
  +String? sourceId
  +DateTime? validUntil
  +DateTime createdAt
}
%% ============================================================
%% ÉNUMÉRATIONS
%% ============================================================
class UserRole {
  <<enumeration>>
  USER
  ADMIN
  INSTRUCTOR
}
class ProductType {
  <<enumeration>>
  EXAM
  QUIZ
  QUIZ_PACK
  MENTORING
  CONFERENCE
}
class ProductStatus {
  <<enumeration>>
  DRAFT
  ACTIVE
  INACTIVE
}
class QuestionType {
  <<enumeration>>
  SINGLE_CHOICE
}
class Difficulty {
  <<enumeration>>
  EASY
  MEDIUM
  HARD
}
class AttemptStatus {
  <<enumeration>>
  IN_PROGRESS
  COMPLETED
  ABANDONED
}
class Audience {
  <<enumeration>>
  STUDENT
  ENTERPRISE
}
class ConferenceParticipationStatus {
  <<enumeration>>
  PENDING
  CONFIRMED
  CANCELLED
}
class MentoringSlotStatus {
  <<enumeration>>
  AVAILABLE
  HELD
  BOOKED
  UNAVAILABLE
}
class MentoringBookingStatus {
  <<enumeration>>
  PENDING
  CONFIRMED
  CANCELLED
  EXPIRED
}
class OrderStatus {
  <<enumeration>>
  PENDING
  PAID
  FAILED
  CANCELLED
  PARTIALLY_REFUNDED
  REFUNDED
}
class SubscriptionStatus {
  <<enumeration>>
  INCOMPLETE
  TRIALING
  ACTIVE
  PAST_DUE
  CANCELLED
  EXPIRED
}
class RefundStatus {
  <<enumeration>>
  PENDING
  SUCCEEDED
  FAILED
  CANCELLED
}
class WebhookStatus {
  <<enumeration>>
  RECEIVED
  PROCESSED
  FAILED
}
class AccessSourceType {
  <<enumeration>>
  PURCHASE
  SUBSCRIPTION
  ADMIN_GRANT
}
%% ============================================================
%% RELATIONS ENTRE CLASSES
%% *-- composition (onDelete: Cascade)   -- association (Restrict / SetNull)
%% ============================================================
%% Catalogue : un Product, une seule fiche selon Product.type
Product "1" *-- "0..1" Exam : type = EXAM
Product "1" *-- "0..1" Quiz : type = QUIZ
Product "1" *-- "0..1" QuizPack : type = QUIZ_PACK
Product "1" *-- "0..1" Conference : type = CONFERENCE
Product "1" *-- "0..1" MentoringSlot : type = MENTORING
QuizPack "1" *-- "0..*" QuizPackItem : contient
Quiz "1" *-- "0..*" QuizPackItem : inclus dans
%% Référentiels : examen ↔ certification, quiz ↔ topic
Certification "1" -- "0..*" Exam : porte sur
Topic "1" -- "0..*" Quiz : porte sur
Certification "0..1" -- "0..*" Question : questions d'examen
Topic "0..1" -- "0..*" Question : questions de quiz
%% Banque de questions
Question "1" *-- "2..*" AnswerOption : options
Quiz "1" *-- "0..*" QuizQuestion
Question "1" -- "0..*" QuizQuestion
Exam "1" *-- "0..*" ExamQuestion
Question "1" -- "0..*" ExamQuestion
%% Tentatives
User "1" -- "0..*" QuizAttempt
Quiz "1" -- "0..*" QuizAttempt
QuizAttempt "1" *-- "0..*" QuizAttemptAnswer
Question "1" -- "0..*" QuizAttemptAnswer
AnswerOption "0..1" -- "0..*" QuizAttemptAnswer : selectedOption
User "1" -- "0..*" ExamAttempt
Exam "1" -- "0..*" ExamAttempt
ExamAttempt "1" *-- "0..*" ExamAttemptAnswer
Question "1" -- "0..*" ExamAttemptAnswer
AnswerOption "0..1" -- "0..*" ExamAttemptAnswer : selectedOption
%% Conférences
User "1" -- "0..*" Conference : instructor
User "1" -- "0..*" ConferenceParticipation
Conference "1" -- "0..*" ConferenceParticipation
OrderItem "0..1" -- "0..1" ConferenceParticipation
%% Mentorat
User "1" -- "0..*" MentoringSlot : mentor
User "1" -- "0..*" MentoringBooking
MentoringSlot "1" -- "0..*" MentoringBooking : historique
OrderItem "0..1" -- "0..1" MentoringBooking
%% Commandes
User "1" -- "0..*" Order
Order "1" *-- "1..*" OrderItem
Product "1" -- "0..*" OrderItem
Order "1" -- "0..*" Refund
User "1" -- "0..*" Subscription
%% Panier
User "1" *-- "0..1" Cart
Cart "1" *-- "0..*" CartItem
Product "1" *-- "0..*" CartItem
%% Accès
User "1" -- "0..*" AccessGrant
Product "1" -- "0..*" AccessGrant
%% ============================================================
%% RELATIONS AVEC LES ÉNUMÉRATIONS (dépendance : la classe utilise l'enum)
%% ============================================================
User ..> UserRole : role
Product ..> ProductType : type
Product ..> ProductStatus : status
Question ..> QuestionType : questionType
Question ..> Difficulty : difficulty
QuizAttempt ..> AttemptStatus : status
ExamAttempt ..> AttemptStatus : status
Conference ..> Audience : audience
ConferenceParticipation ..> ConferenceParticipationStatus : status
MentoringSlot ..> MentoringSlotStatus : status
MentoringBooking ..> MentoringBookingStatus : status
Order ..> OrderStatus : status
Subscription ..> SubscriptionStatus : status
Refund ..> RefundStatus : status
WebhookEvent ..> WebhookStatus : status
AccessGrant ..> AccessSourceType : sourceType

```

## 9.5 Contraintes PostgreSQL complémentaires

Deux règles métier ne sont pas exprimées directement dans le schéma Prisma et seront ajoutées manuellement au fichier `migration.sql` après génération de la migration avec `--create-only`.

### A. Exclusivité du rattachement d'une question (XOR)

Une question doit être rattachée soit à une Certification, soit à un Topic, mais jamais aux deux et jamais à aucun des deux. La contrainte s'applique à la table Question :

```sql
ALTER TABLE "Question"
ADD CONSTRAINT "question_owner_xor_check"
CHECK (
("certificationId" IS NOT NULL AND "topicId" IS NULL) OR
("certificationId" IS NULL AND "topicId" IS NOT NULL)
);
```

### B. Unicité d'une réservation active par créneau

Le modèle conserve plusieurs réservations historiques pour un même créneau, mais une seule peut être PENDING ou CONFIRMED à un instant donné. Les réservations annulées ou expirées ne bloquent pas une nouvelle réservation :

```sql
CREATE UNIQUE INDEX "MentoringBooking_active_slot_unique"
ON "MentoringBooking" ("mentoringSlotId")
WHERE status IN ('PENDING', 'CONFIRMED');
```

## 9.6 Contraintes d'unicité et index

Les contraintes d'unicité et les index ci-dessous sont déclarés dans le schéma Prisma (@unique, @@unique, @@index).

| **Modèle**                                          | **Contraintes d'unicité**                                                           | **Index**                                                                                                                                    |
| --------------------------------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| User                                                | clerkId, email                                                                      | deletedAt                                                                                                                                    |
| Product                                             | slug                                                                                | (type, status), status                                                                                                                       |
| Exam / Quiz / QuizPack / Conference / MentoringSlot | productId                                                                           | Exam : certificationId ; Quiz : topicId, active ; Conference : startsAt, audience ; MentoringSlot : (mentorId, startsAt), (status, startsAt) |
| QuizPackItem                                        | (quizPackId, quizId), (quizPackId, position)                                        | quizId                                                                                                                                       |
| Certification / Topic                               | Certification.code, Topic.name                                                      | —                                                                                                                                            |
| Question                                            | —                                                                                   | (topicId, active), (certificationId, active)                                                                                                 |
| AnswerOption                                        | (questionId, position)                                                              | questionId                                                                                                                                   |
| QuizQuestion / ExamQuestion                         | (quizId, questionId), (quizId, position) ; (examId, questionId), (examId, position) | questionId                                                                                                                                   |
| QuizAttempt / ExamAttempt                           | —                                                                                   | (userId, startedAt), quizId / examId                                                                                                         |
| QuizAttemptAnswer / ExamAttemptAnswer               | (attemptId, questionId), (attemptId, position)                                      | questionId                                                                                                                                   |
| ConferenceParticipation                             | orderItemId, (userId, conferenceId)                                                 | (conferenceId, status)                                                                                                                       |
| MentoringBooking                                    | orderItemId ; index partiel SQL sur mentoringSlotId (section 9.5)                   | (mentoringSlotId, status), (userId, createdAt), (status, reservedUntil)                                                                      |
| Order                                               | stripeSessionId                                                                     | (userId, createdAt), status                                                                                                                  |
| OrderItem                                           | —                                                                                   | orderId, productId                                                                                                                           |
| Subscription                                        | stripeSubscriptionId                                                                | (userId, status)                                                                                                                             |
| Refund                                              | stripeRefundId                                                                      | orderId                                                                                                                                      |
| WebhookEvent                                        | id (evt\_… Stripe)                                                                  | (status, createdAt)                                                                                                                          |
| AccessGrant                                         | —                                                                                   | (userId, productId, validUntil), validUntil                                                                                                  |
| Cart                                                | userId                                                                              | —                                                                                                                                            |
| CartItem                                            | (cartId, productId)                                                                 | productId                                                                                                                                    |
| Plan                                                | slug                                                                                | (active, position)                                                                                                                           |

## 9.7 Vérifications et limites du modèle

Le schéma doit être formaté et validé avec Prisma avant migration. Les deux contraintes ci-dessus doivent être présentes dans le SQL de migration et vérifiées sur PostgreSQL/Neon. Prisma ne représente pas directement un index unique partiel ni cette contrainte CHECK dans le modèle déclaratif ; elles doivent donc être conservées dans les migrations.

Le XOR ne vérifie pas à lui seul que les questions rattachées à un examen sont uniquement utilisées dans ExamQuestion et celles d'un quiz uniquement dans QuizQuestion. Cette cohérence doit être contrôlée dans les services applicatifs ou par des contraintes SQL supplémentaires.

Le nombre de questions configuré dans Exam.totalQuestions ou Quiz.totalQuestions doit être inférieur ou égal au nombre de questions disponibles dans l'association correspondante. La création d'une tentative doit enregistrer les questions et leur position afin de conserver exactement le contenu présenté.

# 10. Diagrammes de séquence

## 10.1 Achat ponctuel d'un examen blanc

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

## 10.2 Renouvellement d'abonnement échoué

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

# 11. Maquettes

Les maquettes finales doivent être enregistrées dans `docs/maquettes/`. Les six écrans exigés sont :

| **Fichier**      | **Contenu minimal**                                                                       |
| ---------------- | ----------------------------------------------------------------------------------------- |
| accueil.png      | Présentation de FormaTech, proposition de valeur, accès au catalogue et appel à l'action  |
| tarifs.png       | Accès gratuit, achat à l'unité, abonnement mensuel, mentorat et offre entreprise          |
| panier.png       | Produit choisi, quantité si applicable, sous-total, TPS, TVQ, total et bouton de paiement |
| paiement.png     | Redirection ou intégration Stripe Checkout ; aucune donnée de carte stockée par FormaTech |
| confirmation.png | Confirmation du paiement, numéro de commande, produit acheté et lien vers le reçu         |
| compte.png       | Profil, historique des commandes, résultats, statut et gestion de l'abonnement            |

**États à représenter obligatoirement :**

- paiement refusé avec message compréhensible ;
- panier vide ou aucun produit sélectionné ;
- accès Premium actif et abonnement annulé à échéance.

**Contrôle de cohérence :** les montants des maquettes doivent reprendre la grille tarifaire et les calculs de la section 3.

# 12. Planification, rôles et traçabilité

## 12.1 Jalons

| **Période**        | **Jalon**                          | **Livrables**                                                            |
| ------------------ | ---------------------------------- | ------------------------------------------------------------------------ |
| Semaine 1          | Analyse et conception              | Fiche projet, vision, SWOT, personas, 7 P                                |
| Semaine 2          | Modèle économique et spécification | Modèle de paiement, parcours, user stories, critères, UML                |
| Semaine 3          | Données et préparation IA          | Schéma Prisma, migration Neon, CLAUDE.md, settings, journal IA           |
| Laboratoire 2      | Panier et back-end                 | Catalogue, commandes, règles métier, validation et tests                 |
| Laboratoire 3      | Paiement                           | Stripe Checkout, webhooks, abonnement, remboursements                    |
| Avant présentation | Stabilisation                      | Tests, corrections, maquettes finalisées, documentation et démonstration |

## 12.2 Rôles de l'équipe

| **Membre**    | **Rôle principal**                        | **Responsabilités**                                                                                                     |
| ------------- | ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Jean-François | Architecture / back-end / données         | Schéma Prisma, modèles Quiz/Question/Tentative, API et Server Actions, règles métier, sécurité et intégrité des données |
| Nadjib        | Front-end / expérience utilisateur        | Maquettes, navigation, pages Next.js, catalogue, interface de quiz, affichage des corrections et responsive             |
| Fadhel        | Paiement / tests / qualité et intégration | Stripe Checkout et webhooks, commandes et abonnements, tests automatisés, intégration Git et documentation technique    |

Les trois membres participent aux revues de code, aux tests, à la documentation et aux décisions d'architecture. Les responsabilités sont des domaines principaux, pas des silos : les changements transversaux sont revus par au moins un autre membre. Chaque membre utilise son propre compte GitHub et réalise des commits réguliers.

## 12.3 Matrice de traçabilité

| **User story**                | **Règles liées**                  | **Vérification**                                                                |
| ----------------------------- | --------------------------------- | ------------------------------------------------------------------------------- |
| US-05 Acheter un service      | RM-01, RM-02, RM-04, RM-11, RM-15 | Test unitaire du prix relu en base, test d'intégration Checkout et webhook      |
| US-06 Afficher les taxes      | RM-01, RM-03                      | Tests unitaires sur 4 \$, 30 \$, 150 \$ et 5 000 \$                             |
| US-07 Confirmer un paiement   | RM-04, RM-05                      | Webhook valide, signature invalide et événement dupliqué                        |
| US-08 Paiement refusé         | RM-04                             | Carte de test refusée et commande non payée                                     |
| US-09 Souscrire à Premium     | RM-06, RM-07, RM-15               | Activation, renouvellement et accès aux contenus inclus                         |
| US-10 Annuler l'abonnement    | RM-08                             | Annulation en milieu de période et fin d'accès à l'échéance                     |
| US-11 Réserver un mentorat    | RM-02, RM-04, RM-12               | Créneau disponible, indisponible et réservation active unique                   |
| US-13 Conférence entreprise   | RM-14                             | Commande associée à l'entreprise acheteuse                                      |
| US-14 Remboursement           | RM-10                             | Demande admissible, refusée et approuvée                                        |
| US-16 / US-17 Quiz et examens | RM-16 à RM-21                     | Correction serveur, réponses non exposées, accès et conservation des tentatives |
| US-18 / US-19 Administration  | RM-13                             | Accès refusé à un rôle non autorisé                                             |
| US-20 Moyen de paiement       | RM-09                             | Abonnement PAST_DUE régularisé, puis suspendu après 7 jours                     |

## 12.4 Convention Git

Exemples de messages de commit :

- `docs: ajouter le contexte et la vision FormaTech`
- `docs: compléter les personas et le SWOT`
- `docs: définir le modèle de paiement`
- `docs: ajouter US-01 à US-20`
- `docs: ajouter les règles métier RM-01 à RM-21`
- `docs: ajouter les diagrammes UML`
- `feat: créer le schéma Prisma initial`
- `feat: ajouter les quiz thématiques et les tentatives`
- `test: vérifier le calcul des taxes`

# 13. Directives de développement pour Claude Code

Cette section transforme le cahier des charges en consignes de réalisation. Claude Code doit traiter ce document comme la référence fonctionnelle du projet, et ne doit pas inventer de décision absente du cahier.

## 13.1 Règles impératives

- Avant toute modification, inspecter le dépôt, le package.json, l'arborescence, le schéma Prisma et les conventions existantes. Ne pas remplacer une architecture déjà fonctionnelle sans justification.
- Ne pas créer de fonctionnalités, de tarifs, de rôles ou de règles métier qui ne figurent pas dans ce cahier. Lorsqu'une décision manque, consigner la question et demander validation.
- Respecter la stack validée : Next.js App Router, TypeScript, Prisma, PostgreSQL/Neon, Clerk et Stripe. Vérifier les versions réellement installées avant d'utiliser une API.
- Ne jamais exposer de secrets, de clés API, de données de carte ou de réponses correctes de quiz dans le code client. Utiliser les variables d'environnement et maintenir .env.example sans valeurs secrètes.
- Les validations critiques, autorisations, calculs de prix/taxes, corrections de quiz et confirmations de paiement doivent être exécutés côté serveur. Une validation côté navigateur sert uniquement à améliorer l'expérience utilisateur.
- Ne jamais marquer une commande payée à partir de la seule page de retour Stripe. Seul un webhook dont la signature a été vérifiée peut confirmer le paiement. Le traitement doit être idempotent.
- Ne pas exécuter de commande destructive sur la base (reset, suppression massive, drop) sans approbation explicite. Ne pas utiliser git push --force.
- Ne pas ajouter de dépendance npm sans expliquer pourquoi et obtenir l'accord de l'équipe.
- Ne pas générer de fausses questions présentées comme du contenu officiel de certification. Les données de démonstration doivent être identifiées comme exemples et ne pas reproduire des questions protégées.
- Après chaque étape, lancer les vérifications adaptées (lint, typecheck, tests, Prisma validate/build) et rapporter les résultats réels. Ne jamais prétendre qu'un test a réussi s'il n'a pas été exécuté.

## 13.2 Ordre de réalisation recommandé

| **Phase**            | **Objectif**                                                                       | **Résultat attendu**                                             | **Conditions de validation**                                                                          |
| -------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 0 — Audit            | Comprendre le dépôt existant et relever les écarts avec le cahier                  | Rapport d'audit, architecture et liste des décisions manquantes  | Aucun fichier modifié avant validation de l'audit                                                     |
| 1 — Fondations       | Configuration, variables d'environnement, Prisma, connexion DB, Clerk et rôles     | Application qui démarre, schéma valide et migrations documentées | prisma validate, connexion de développement et build réussis                                          |
| 2 — Catalogue        | Modèles et pages de consultation des quiz, examens blancs, conférences et mentorat | Catalogue filtrable et fiches détail                             | Contenus actifs seulement ; prix et droits chargés côté serveur                                       |
| 3 — Quiz             | Gestion des quiz, questions, choix, tentatives, correction et historique           | Parcours quiz complet                                            | Réponses correctes non exposées avant soumission ; score calculé côté serveur ; tentatives persistées |
| 4 — Comptes et accès | Profil, historique, droits gratuits, achat et Premium                              | Accès autorisé selon le compte et les droits                     | Tests d'accès pour visiteur, apprenant et abonné                                                      |
| 5 — Paiement         | Commandes, taxes, Stripe Checkout, webhooks, abonnement et remboursement           | Parcours de paiement fiable                                      | Webhooks signés et idempotents ; tests des paiements réussis/échoués                                  |
| 6 — Administration   | Gestion des contenus et des comptes selon les rôles                                | Interfaces sécurisées d'administration/formateur                 | Contrôle d'autorisation côté serveur                                                                  |
| 7 — Stabilisation    | Tests, accessibilité, responsive, documentation et démonstration                   | Version démontrable et reproductible                             | Tests, lint, typecheck et build documentés                                                            |

## 13.3 Exigences techniques spécifiques aux quiz

- Conserver les entités distinctes Certification, Topic, Exam, Quiz, Question, AnswerOption, ExamQuestion, QuizQuestion, ExamAttempt, ExamAttemptAnswer, QuizAttempt et QuizAttemptAnswer, conformément au schéma Prisma V2.
- Un Quiz est associé à un Topic ; un Exam est associé à une Certification. Une Question de quiz référence uniquement Topic, tandis qu'une Question d'examen référence uniquement Certification. Les associations QuizQuestion et ExamQuestion conservent l'ordre au moyen de position.
- Le MVP utilise des questions à choix unique (SINGLE_CHOICE). Les questions à choix multiples, réponses libres et pénalités sont hors périmètre de la première version. Les questions sont rattachées à un quiz ou à un examen par leurs tables d'association respectives.
- Chaque question peut avoir une explication facultative. Après la réponse, afficher le résultat et l'explication si disponible.
- La réponse correcte ne doit pas être envoyée au navigateur dans les données initiales de la question. Le serveur évalue la réponse soumise.
- Le serveur calcule le score et enregistre la tentative et les réponses. Ne pas accepter un score calculé par le client.
- Conserver les tentatives précédentes. L'utilisateur peut refaire un quiz ou un examen blanc sans limite de tentatives ; toutes les tentatives sont conservées (RM-19).
- Les quiz doivent respecter les règles d'accès gratuites/Premium définies dans le catalogue. Cinq quiz sont gratuits ; les autres sont vendus en pack de cinq à 10 \$ ou inclus dans Premium (section 3.3).

## 13.4 Qualité attendue pour chaque fonctionnalité

Chaque fonctionnalité livrée doit comprendre :

- une interface avec états chargement, succès, vide et erreur lorsque pertinent ;
- une validation serveur des entrées (schémas Zod) ;
- une vérification d'authentification et d'autorisation côté serveur ;
- des tests adaptés : unitaires pour les règles et calculs, intégration pour la base et les parcours sensibles ;
- une gestion des erreurs qui n'expose ni stack trace ni secret à l'utilisateur ;
- une documentation succincte des variables d'environnement et de la procédure locale.

## 13.5 Format des livraisons de Claude Code

Pour chaque phase, Claude Code doit fournir :

- les fichiers créés ou modifiés ;
- un résumé des décisions techniques et des hypothèses ;
- les commandes exécutées et leurs résultats ;
- les tests manquants ou échoués ;
- les étapes manuelles requises par l'équipe ;
- une proposition de commit Git, sans effectuer de push ni d'action destructive sans accord.

# 14. Journal d'utilisation de l'IA

Le journal détaillé est tenu dans [docs/journal-ia.md](journal-ia.md). Chaque utilisation d'un outil d'IA y est consignée avec la date, le membre, l'outil, la demande, ce qui a été gardé, ce qui a été corrigé et pourquoi, et la vérification effectuée.

Outils utilisés pendant le projet : ChatGPT et Claude pour la structuration et la relecture du cahier des charges et des diagrammes ; Claude Code dans le dépôt, encadré par `CLAUDE.md` et par les permissions de `.claude/settings.json` qui interdisent la lecture de `.env`.
