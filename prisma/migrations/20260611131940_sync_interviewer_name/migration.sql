/*
  Warnings:

  - You are about to drop the column `interviewerName` on the `tbl_beneficiaries` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "tbl_beneficiaries" DROP COLUMN "interviewerName",
ADD COLUMN     "interviewer_name" TEXT,
ALTER COLUMN "wardNo" SET DATA TYPE TEXT;
