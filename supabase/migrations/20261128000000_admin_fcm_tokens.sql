-- Migration 03: Admin Firebase Cloud Messaging (FCM) Device Tokens
create table if not exists admin_fcm_tokens (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  token text not null unique,
  device_label text default 'Web Browser',
  user_agent text
);

alter table admin_fcm_tokens enable row level security;

drop policy if exists "Allow read admin_fcm_tokens" on admin_fcm_tokens;
create policy "Allow read admin_fcm_tokens" on admin_fcm_tokens
  for select to anon, authenticated using (true);

drop policy if exists "Allow insert admin_fcm_tokens" on admin_fcm_tokens;
create policy "Allow insert admin_fcm_tokens" on admin_fcm_tokens
  for insert to anon, authenticated with check (true);

drop policy if exists "Allow update admin_fcm_tokens" on admin_fcm_tokens;
create policy "Allow update admin_fcm_tokens" on admin_fcm_tokens
  for update to anon, authenticated using (true);

drop policy if exists "Allow delete admin_fcm_tokens" on admin_fcm_tokens;
create policy "Allow delete admin_fcm_tokens" on admin_fcm_tokens
  for delete to anon, authenticated using (true);

