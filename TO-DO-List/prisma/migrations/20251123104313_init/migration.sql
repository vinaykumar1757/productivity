-- CreateTable
CREATE TABLE "todolist" (
    "id" TEXT NOT NULL,
    "workspace_id" TEXT,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "created_by" TEXT,
    "assigned_to" TEXT,
    "status" TEXT DEFAULT 'open',
    "priority" INTEGER DEFAULT 2,
    "due_at" TIMESTAMP(3),
    "metadata" JSONB,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "todolist_pkey" PRIMARY KEY ("id")
);
