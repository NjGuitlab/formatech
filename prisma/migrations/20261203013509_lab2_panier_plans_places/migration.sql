-- AlterTable
ALTER TABLE "Conference" ADD COLUMN     "seatsTaken" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "reservedUntil" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "Cart" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Cart_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CartItem" (
    "id" TEXT NOT NULL,
    "cartId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "addedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CartItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Plan" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "features" TEXT[],
    "monthlyPriceCents" INTEGER NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "position" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Plan_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Cart_userId_key" ON "Cart"("userId");

-- CreateIndex
CREATE INDEX "CartItem_productId_idx" ON "CartItem"("productId");

-- CreateIndex
CREATE UNIQUE INDEX "CartItem_cartId_productId_key" ON "CartItem"("cartId", "productId");

-- CreateIndex
CREATE UNIQUE INDEX "Plan_slug_key" ON "Plan"("slug");

-- CreateIndex
CREATE INDEX "Plan_active_position_idx" ON "Plan"("active", "position");

-- AddForeignKey
ALTER TABLE "Cart" ADD CONSTRAINT "Cart_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CartItem" ADD CONSTRAINT "CartItem_cartId_fkey" FOREIGN KEY ("cartId") REFERENCES "Cart"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CartItem" ADD CONSTRAINT "CartItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- =====================================================================
-- Cohérence des ventes et des prix (RM-01, RM-02, RM-03, RM-11)
-- Ajouté manuellement : Prisma ne gère pas les contraintes CHECK.
-- =====================================================================

-- Product : un prix de catalogue n'est jamais négatif (0 = contenu gratuit de découverte)
ALTER TABLE "Product" ADD CONSTRAINT "Product_priceCents_check"
  CHECK ("priceCents" >= 0);

-- Plan : prix mensuel strictement positif, position d'affichage >= 0
ALTER TABLE "Plan" ADD CONSTRAINT "Plan_monthlyPriceCents_check"
  CHECK ("monthlyPriceCents" > 0);
ALTER TABLE "Plan" ADD CONSTRAINT "Plan_position_check"
  CHECK ("position" >= 0);

-- CartItem : quantité raisonnable dans le panier
ALTER TABLE "CartItem" ADD CONSTRAINT "CartItem_quantity_check"
  CHECK ("quantity" BETWEEN 1 AND 10);

-- OrderItem : ligne figée cohérente (RM-11)
ALTER TABLE "OrderItem" ADD CONSTRAINT "OrderItem_amounts_check"
  CHECK (
    "unitPriceCents" >= 0
    AND "quantity" >= 1
    AND "subtotalCents" = "unitPriceCents" * "quantity"
  );
ALTER TABLE "OrderItem" ADD CONSTRAINT "OrderItem_productName_check"
  CHECK (length(btrim("productName")) > 0);

-- Order : montants positifs, rabais borné, total = sous-total - rabais + TPS + TVQ
ALTER TABLE "Order" ADD CONSTRAINT "Order_amounts_check"
  CHECK (
    "subtotalCents" >= 0
    AND "discountCents" >= 0
    AND "discountCents" <= "subtotalCents"
    AND "tpsCents" >= 0
    AND "tvqCents" >= 0
    AND "totalCents" = "subtotalCents" - "discountCents" + "tpsCents" + "tvqCents"
  );

-- Refund : montant strictement positif 
ALTER TABLE "Refund" ADD CONSTRAINT "Refund_amountCents_check"
  CHECK ("amountCents" > 0);


-- Conference : places vendues jamais négatives ni au-delà de la capacité
ALTER TABLE "Conference" ADD CONSTRAINT "Conference_seats_check"
  CHECK (
    "seatsTaken" >= 0
    AND ("maxParticipants" IS NULL OR "seatsTaken" <= "maxParticipants")
  );

-- Subscription : période de facturation valide
ALTER TABLE "Subscription" ADD CONSTRAINT "Subscription_period_check"
  CHECK ("currentPeriodEnd" > "currentPeriodStart");


