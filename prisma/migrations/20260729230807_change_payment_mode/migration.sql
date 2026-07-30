/*
  Warnings:

  - The values [FULL_ONLY,FULL_OR_DP] on the enum `PaymentMode` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "public"."PaymentMode_new" AS ENUM ('FULL_PAYMENT', 'DOWN_PAYMENT');
ALTER TABLE "public"."Product" ALTER COLUMN "paymentMode" DROP DEFAULT;
ALTER TABLE "public"."Product" ALTER COLUMN "paymentMode" TYPE "public"."PaymentMode_new" USING ("paymentMode"::text::"public"."PaymentMode_new");
ALTER TABLE "public"."Order" ALTER COLUMN "paymentMode" TYPE "public"."PaymentMode_new" USING ("paymentMode"::text::"public"."PaymentMode_new");
ALTER TYPE "public"."PaymentMode" RENAME TO "PaymentMode_old";
ALTER TYPE "public"."PaymentMode_new" RENAME TO "PaymentMode";
DROP TYPE "public"."PaymentMode_old";
ALTER TABLE "public"."Product" ALTER COLUMN "paymentMode" SET DEFAULT 'FULL_PAYMENT';
COMMIT;

-- AlterTable
ALTER TABLE "public"."Product" ALTER COLUMN "paymentMode" SET DEFAULT 'FULL_PAYMENT';
