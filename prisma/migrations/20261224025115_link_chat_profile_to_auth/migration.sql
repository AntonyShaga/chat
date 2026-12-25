/*
  Warnings:

  - A unique constraint covering the columns `[authUserId]` on the table `ChatProfile` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "ChatProfile" ADD COLUMN     "authUserId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "ChatProfile_authUserId_key" ON "ChatProfile"("authUserId");
