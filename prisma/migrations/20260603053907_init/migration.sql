-- CreateTable
CREATE TABLE "tbl_beneficiaries" (
    "id" SERIAL NOT NULL,
    "uuid" UUID NOT NULL,
    "consent" TEXT,
    "interviewerName" TEXT,
    "interviewDate" TIMESTAMP(3),
    "district" TEXT,
    "wardNo" TEXT,
    "fullName" TEXT,
    "gender" TEXT,
    "phone" TEXT,
    "idType" TEXT,
    "idNumber" TEXT,
    "issuedDistrict" TEXT,
    "bankName" TEXT,
    "branchLocation" TEXT,
    "accountHolderName" TEXT,
    "accountNumber" TEXT,
    "reEnterAccountNumber" TEXT,
    "isSynced" BOOLEAN NOT NULL DEFAULT false,
    "archived" BOOLEAN NOT NULL DEFAULT false,
    "isVerified" BOOLEAN NOT NULL DEFAULT false,
    "notes" TEXT,
    "extras" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),
    "createdBy" TEXT,

    CONSTRAINT "tbl_beneficiaries_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "tbl_beneficiaries_uuid_key" ON "tbl_beneficiaries"("uuid");
