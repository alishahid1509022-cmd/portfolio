-- Tracks login attempts per IP for rate limiting on /api/login.
-- No RLS policies are added: this table is only ever touched via the
-- trusted server-side Prisma connection, never from the browser.
create table if not exists "public"."login_attempts" (
  "id" uuid not null default gen_random_uuid(),
  "ip" text not null,
  "email" text,
  "success" boolean not null default false,
  "created_at" timestamptz not null default now(),

  constraint "login_attempts_pkey" primary key ("id")
);

create index if not exists "login_attempts_ip_created_at_idx" on "public"."login_attempts" ("ip", "created_at");

alter table "public"."login_attempts" enable row level security;
