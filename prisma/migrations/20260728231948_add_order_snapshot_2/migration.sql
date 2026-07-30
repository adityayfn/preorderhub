/*
  Warnings:

  - Added the required column `paymentType` to the `Order` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."PaymentType" AS ENUM ('FULL', 'DP');

-- AlterTable
ALTER TABLE "public"."Order" ADD COLUMN     "paymentType" "public"."PaymentType" NOT NULL;
