/*
  Warnings:

  - Added the required column `bankAccount` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `bankName` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `bankOwner` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `paymentMode` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `productPrice` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `productTitle` to the `Order` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Order" ADD COLUMN     "bankAccount" TEXT NOT NULL,
ADD COLUMN     "bankName" TEXT NOT NULL,
ADD COLUMN     "bankOwner" TEXT NOT NULL,
ADD COLUMN     "paymentMode" "public"."PaymentMode" NOT NULL,
ADD COLUMN     "productPrice" INTEGER NOT NULL,
ADD COLUMN     "productTitle" TEXT NOT NULL;
