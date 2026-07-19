-- Live chat tables + visitor RPCs + admin RLS.
-- Applied to Supabase via MCP; kept here for Prisma history parity.

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create table if not exists public.chat_conversations (
  id uuid primary key default gen_random_uuid(),
  visitor_name text not null,
  visitor_email text,
  visitor_token uuid not null default gen_random_uuid(),
  status text not null default 'open',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint chat_conversations_status_check check (status in ('open', 'closed')),
  constraint chat_conversations_name_check check (char_length(trim(visitor_name)) between 1 and 80)
);

create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.chat_conversations(id) on delete cascade,
  sender_role text not null,
  content text not null,
  created_at timestamptz not null default now(),
  constraint chat_messages_sender_check check (sender_role in ('visitor', 'admin')),
  constraint chat_messages_content_check check (char_length(trim(content)) between 1 and 2000)
);

create index if not exists chat_conversations_updated_at_idx
  on public.chat_conversations (updated_at desc);

create index if not exists chat_messages_conversation_created_idx
  on public.chat_messages (conversation_id, created_at);

alter table public.chat_conversations enable row level security;
alter table public.chat_messages enable row level security;
