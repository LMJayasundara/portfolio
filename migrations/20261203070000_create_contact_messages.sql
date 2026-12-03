-- Every contact form message, saved before the emails are sent so none are lost.
-- Only server code writes or reads it (signed requests run as service_role, which bypasses RLS).
-- RLS is on with no policies, so visitors (anon) and signed-in users can't touch any row.
create table public.contact_messages (
  id         bigint generated always as identity primary key,
  first_name text not null,
  last_name  text not null,
  email      text not null,
  message    text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;
