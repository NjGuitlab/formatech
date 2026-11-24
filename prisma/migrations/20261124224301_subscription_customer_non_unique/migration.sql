-- DropIndex
DROP INDEX "Subscription_stripeCustomerId_key";

-- CreateIndex
CREATE INDEX "Subscription_stripeCustomerId_idx" ON "Subscription"("stripeCustomerId");
