CREATE TABLE "contact_submissions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"identifier" varchar(255) NOT NULL,
	"return_address" varchar(255) NOT NULL,
	"encrypted_payload" text NOT NULL,
	"ip_address_hash" varchar(64) NOT NULL,
	"user_agent" text,
	"is_verified" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "system_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"hex_id" varchar(10) NOT NULL,
	"title" varchar(255) NOT NULL,
	"slug" varchar(255) NOT NULL,
	"summary" text NOT NULL,
	"content_mdx" text NOT NULL,
	"severity_score" varchar(5) NOT NULL,
	"published_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "system_logs_hex_id_unique" UNIQUE("hex_id"),
	CONSTRAINT "system_logs_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE INDEX "idx_contact_created_at" ON "contact_submissions" USING btree ("created_at" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "idx_system_logs_slug" ON "system_logs" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "idx_system_logs_published" ON "system_logs" USING btree ("published_at" DESC NULLS LAST);