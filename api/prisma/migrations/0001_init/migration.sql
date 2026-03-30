-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "EventStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "CheckinMethod" AS ENUM ('QR', 'MANUAL');

-- CreateEnum
CREATE TYPE "PointTransactionType" AS ENUM ('CHECKIN', 'BONUS', 'REDEEM');

-- CreateEnum
CREATE TYPE "PointSourceType" AS ENUM ('CAMPAIGN', 'COLLECTION_POINT');

-- CreateEnum
CREATE TYPE "ArticleCategory" AS ENUM ('TIP', 'NEWS', 'GUIDE');

-- CreateEnum
CREATE TYPE "ImageEntityType" AS ENUM ('CAMPAIGN', 'COLLECTION_POINT');

-- CreateTable
CREATE TABLE "role" (
    "uuid" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),
    "created_by" UUID,
    "updated_by" UUID,

    CONSTRAINT "role_pkey" PRIMARY KEY ("uuid")
);

-- CreateTable
CREATE TABLE "user" (
    "uuid" UUID NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "password_hash" VARCHAR(255) NOT NULL,
    "total_points" BIGINT NOT NULL DEFAULT 0,
    "avatar" VARCHAR(255),
    "name" VARCHAR(255) NOT NULL,
    "role_uuid" UUID NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),
    "created_by" UUID,
    "updated_by" UUID,

    CONSTRAINT "user_pkey" PRIMARY KEY ("uuid")
);

-- CreateTable
CREATE TABLE "location" (
    "uuid" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255),
    "address" VARCHAR(255) NOT NULL,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "status" "EventStatus" NOT NULL DEFAULT 'PENDING',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),
    "created_by" UUID,
    "updated_by" UUID,

    CONSTRAINT "location_pkey" PRIMARY KEY ("uuid")
);

-- CreateTable
CREATE TABLE "campaign" (
    "uuid" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255),
    "start_time" TIMESTAMP(3) NOT NULL,
    "end_time" TIMESTAMP(3) NOT NULL,
    "qr_code_token" VARCHAR(255),
    "location_uuid" UUID NOT NULL,
    "reward_points" INTEGER NOT NULL DEFAULT 10,
    "status" "EventStatus" NOT NULL DEFAULT 'PENDING',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),
    "created_by" UUID,
    "updated_by" UUID,

    CONSTRAINT "campaign_pkey" PRIMARY KEY ("uuid")
);

-- CreateTable
CREATE TABLE "collection_point" (
    "uuid" UUID NOT NULL,
    "location_uuid" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255),
    "start_time" TIMESTAMP(3) NOT NULL,
    "end_time" TIMESTAMP(3) NOT NULL,
    "status" "EventStatus" NOT NULL DEFAULT 'PENDING',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),
    "created_by" UUID,
    "updated_by" UUID,

    CONSTRAINT "collection_point_pkey" PRIMARY KEY ("uuid")
);

-- CreateTable
CREATE TABLE "trash_category" (
    "uuid" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),
    "created_by" UUID,
    "updated_by" UUID,

    CONSTRAINT "trash_category_pkey" PRIMARY KEY ("uuid")
);

-- CreateTable
CREATE TABLE "campaign_trash_category_junction" (
    "uuid" UUID NOT NULL,
    "campaign_uuid" UUID NOT NULL,
    "trash_category_uuid" UUID NOT NULL,
    "is_deleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "campaign_trash_category_junction_pkey" PRIMARY KEY ("uuid")
);

-- CreateTable
CREATE TABLE "collection_point_trash_category_junction" (
    "uuid" UUID NOT NULL,
    "collection_point_uuid" UUID NOT NULL,
    "trash_category_uuid" UUID NOT NULL,
    "is_deleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "collection_point_trash_category_junction_pkey" PRIMARY KEY ("uuid")
);

-- CreateTable
CREATE TABLE "campaign_registration" (
    "uuid" UUID NOT NULL,
    "campaign_uuid" UUID NOT NULL,
    "user_uuid" UUID NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "campaign_registration_pkey" PRIMARY KEY ("uuid")
);

-- CreateTable
CREATE TABLE "campaign_checkin" (
    "uuid" UUID NOT NULL,
    "campaign_uuid" UUID NOT NULL,
    "user_uuid" UUID NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "method" "CheckinMethod" NOT NULL,
    "note" VARCHAR(255),

    CONSTRAINT "campaign_checkin_pkey" PRIMARY KEY ("uuid")
);

-- CreateTable
CREATE TABLE "campaign_waste_log" (
    "uuid" UUID NOT NULL,
    "campaign_uuid" UUID NOT NULL,
    "trash_category_uuid" UUID NOT NULL,
    "weight_kg" DECIMAL(10,2) NOT NULL,
    "note" VARCHAR(255),
    "logged_at" TIMESTAMP(3) NOT NULL,
    "created_by" UUID,

    CONSTRAINT "campaign_waste_log_pkey" PRIMARY KEY ("uuid")
);

-- CreateTable
CREATE TABLE "point_transaction" (
    "uuid" UUID NOT NULL,
    "user_uuid" UUID NOT NULL,
    "points" INTEGER NOT NULL,
    "type" "PointTransactionType" NOT NULL,
    "source_type" "PointSourceType" NOT NULL,
    "source_uuid" UUID NOT NULL,
    "description" VARCHAR(255),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "point_transaction_pkey" PRIMARY KEY ("uuid")
);

-- CreateTable
CREATE TABLE "article" (
    "uuid" UUID NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "content" TEXT NOT NULL,
    "cover_img" VARCHAR(500),
    "category" "ArticleCategory" NOT NULL,
    "status" "EventStatus" NOT NULL DEFAULT 'PENDING',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),
    "created_by" UUID,
    "updated_by" UUID,

    CONSTRAINT "article_pkey" PRIMARY KEY ("uuid")
);

-- CreateTable
CREATE TABLE "image" (
    "uuid" UUID NOT NULL,
    "url" VARCHAR(500) NOT NULL,
    "size" BIGINT NOT NULL,
    "mime_type" VARCHAR(50) NOT NULL,
    "entity_type" "ImageEntityType" NOT NULL,
    "entity_uuid" UUID NOT NULL,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID,

    CONSTRAINT "image_pkey" PRIMARY KEY ("uuid")
);

-- CreateIndex
CREATE UNIQUE INDEX "user_email_key" ON "user"("email");

-- CreateIndex
CREATE UNIQUE INDEX "campaign_trash_category_junction_campaign_uuid_trash_catego_key" ON "campaign_trash_category_junction"("campaign_uuid", "trash_category_uuid");

-- CreateIndex
CREATE UNIQUE INDEX "collection_point_trash_category_junction_collection_point_u_key" ON "collection_point_trash_category_junction"("collection_point_uuid", "trash_category_uuid");

-- CreateIndex
CREATE UNIQUE INDEX "campaign_registration_campaign_uuid_user_uuid_key" ON "campaign_registration"("campaign_uuid", "user_uuid");

-- CreateIndex
CREATE UNIQUE INDEX "campaign_checkin_campaign_uuid_user_uuid_key" ON "campaign_checkin"("campaign_uuid", "user_uuid");

-- AddForeignKey
ALTER TABLE "user" ADD CONSTRAINT "user_role_uuid_fkey" FOREIGN KEY ("role_uuid") REFERENCES "role"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "campaign" ADD CONSTRAINT "campaign_location_uuid_fkey" FOREIGN KEY ("location_uuid") REFERENCES "location"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "collection_point" ADD CONSTRAINT "collection_point_location_uuid_fkey" FOREIGN KEY ("location_uuid") REFERENCES "location"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "campaign_trash_category_junction" ADD CONSTRAINT "campaign_trash_category_junction_campaign_uuid_fkey" FOREIGN KEY ("campaign_uuid") REFERENCES "campaign"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "campaign_trash_category_junction" ADD CONSTRAINT "campaign_trash_category_junction_trash_category_uuid_fkey" FOREIGN KEY ("trash_category_uuid") REFERENCES "trash_category"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "collection_point_trash_category_junction" ADD CONSTRAINT "collection_point_trash_category_junction_collection_point__fkey" FOREIGN KEY ("collection_point_uuid") REFERENCES "collection_point"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "collection_point_trash_category_junction" ADD CONSTRAINT "collection_point_trash_category_junction_trash_category_uu_fkey" FOREIGN KEY ("trash_category_uuid") REFERENCES "trash_category"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "campaign_registration" ADD CONSTRAINT "campaign_registration_campaign_uuid_fkey" FOREIGN KEY ("campaign_uuid") REFERENCES "campaign"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "campaign_registration" ADD CONSTRAINT "campaign_registration_user_uuid_fkey" FOREIGN KEY ("user_uuid") REFERENCES "user"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "campaign_checkin" ADD CONSTRAINT "campaign_checkin_campaign_uuid_fkey" FOREIGN KEY ("campaign_uuid") REFERENCES "campaign"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "campaign_checkin" ADD CONSTRAINT "campaign_checkin_user_uuid_fkey" FOREIGN KEY ("user_uuid") REFERENCES "user"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "campaign_waste_log" ADD CONSTRAINT "campaign_waste_log_campaign_uuid_fkey" FOREIGN KEY ("campaign_uuid") REFERENCES "campaign"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "campaign_waste_log" ADD CONSTRAINT "campaign_waste_log_trash_category_uuid_fkey" FOREIGN KEY ("trash_category_uuid") REFERENCES "trash_category"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "point_transaction" ADD CONSTRAINT "point_transaction_user_uuid_fkey" FOREIGN KEY ("user_uuid") REFERENCES "user"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;

