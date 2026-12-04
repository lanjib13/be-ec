-- CreateTable
CREATE TABLE "about_journey" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "tahun" VARCHAR(30) NOT NULL,
    "judul" VARCHAR(150) NOT NULL,
    "deskripsi" TEXT NOT NULL,
    "urutan" INTEGER NOT NULL,

    CONSTRAINT "about_journey_pkey" PRIMARY KEY ("id")
);

ALTER TABLE "about_journey" ENABLE ROW LEVEL SECURITY;
