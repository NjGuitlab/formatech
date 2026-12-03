# FormaTech — Diagramme de classes

Ce diagramme correspond au schéma `prisma/schema.prisma` (29 modèles, 15 énumérations). Les montants sont des entiers en cents, les statuts sont des énumérations. Il est décrit en détail dans la section 9 du [cahier des charges](cahier-des-charges.md).

Conventions : losange plein = composition (`onDelete: Cascade`) ; trait simple = association (`Restrict` ou `SetNull`) ; flèche pointillée = la classe utilise l'énumération.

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
