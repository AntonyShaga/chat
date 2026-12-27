/*
  Warnings:

  - You are about to drop the column `email` on the `ChatProfile` table. All the data in the column will be lost.
  - You are about to drop the column `isTfaEnabled` on the `ChatProfile` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `ChatProfile` table. All the data in the column will be lost.
  - Made the column `authUserId` on table `ChatProfile` required. This step will fail if there are existing NULL values in that column.

*/
-- DropIndex
DROP INDEX "ChatProfile_email_key";

-- DropIndex
DROP INDEX "ChatProfile_phone_key";

-- AlterTable
ALTER TABLE "ChatProfile" DROP COLUMN "email",
DROP COLUMN "isTfaEnabled",
DROP COLUMN "phone",
ALTER COLUMN "authUserId" SET NOT NULL;
