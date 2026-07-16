-- Profiles table linked 1:1 with Supabase Auth users.
create table if not exists "public"."profiles" (
  "id" uuid not null,
  "email" text not null,
  "full_name" text,
  "role" text not null default 'admin',
  "created_at" timestamptz not null default now(),

  constraint "profiles_pkey" primary key ("id"),
  constraint "profiles_role_check" check ("role" in ('admin')),
  constraint "profiles_id_fkey" foreign key ("id") references "auth"."users"("id") on delete cascade
);

alter table "public"."profiles" enable row level security;

create policy "profiles_select_own" on "public"."profiles"
  for select using (auth.uid() = id);

create policy "profiles_update_own" on "public"."profiles"
  for update using (auth.uid() = id);

-- Contact messages gain a status workflow (pending -> resolved).
alter table "public"."contact_messages"
  add column if not exists "status" text not null default 'pending';

alter table "public"."contact_messages"
  add constraint "contact_messages_status_check" check ("status" in ('pending', 'resolved'));

create index if not exists "contact_messages_status_idx" on "public"."contact_messages" ("status");
