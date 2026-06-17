-- CreateTable
CREATE TABLE "User" (
    "user_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "user_name" TEXT NOT NULL,
    "user_email" TEXT NOT NULL,
    "user_password" TEXT NOT NULL,
    "user_isActive" BOOLEAN NOT NULL DEFAULT true,
    "user_createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "user_updatedAt" DATETIME NOT NULL,
    "user_deletedAt" DATETIME
);

-- CreateTable
CREATE TABLE "Note" (
    "note_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "note_title" TEXT NOT NULL,
    "note_content" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,
    "note_isActive" BOOLEAN NOT NULL DEFAULT true,
    "note_createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "note_updatedAt" DATETIME NOT NULL,
    "note_deletedAt" DATETIME,
    CONSTRAINT "Note_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User" ("user_id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "User_user_email_key" ON "User"("user_email");
