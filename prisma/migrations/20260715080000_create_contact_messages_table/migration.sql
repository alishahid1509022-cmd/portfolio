create table if not exists "public"."contact_messages" (
  "id" uuid not null default gen_random_uuid(),
  "name" text not null,
  "email" text not null,
  "subject" text not null,
  "message" text not null,
  "created_at" timestamptz not null default now(),

  constraint "contact_messages_pkey" primary key ("id")
);

create index if not exists "contact_messages_created_at_idx" on "public"."contact_messages" ("created_at" desc);

alter table "public"."contact_messages" enable row level security;
