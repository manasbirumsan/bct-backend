-- AlterTable
ALTER TABLE "Survey" ADD COLUMN     "surveyType" TEXT NOT NULL DEFAULT 'unknown',
ADD COLUMN     "title" TEXT NOT NULL DEFAULT 'untitled';
