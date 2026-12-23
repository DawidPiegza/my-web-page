CREATE TYPE "public"."rate_limit_action" AS ENUM('login', 'contact_message');--> statement-breakpoint
CREATE TABLE "rate_limits" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"action" "rate_limit_action" NOT NULL,
	"key" varchar(300) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "rate_limits_action_key_created_at_idx" ON "rate_limits" USING btree ("action","key","created_at");--> statement-breakpoint
ALTER TABLE "users" DROP COLUMN "last_login_at";