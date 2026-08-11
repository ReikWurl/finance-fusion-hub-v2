-- Finance Fusion Hub - Supabase security migration
-- Run this in Supabase SQL Editor.
-- 1) Create the admin user in Supabase Dashboard > Authentication > Users.
-- 2) Replace ADMIN-USER-UUID below with that user's UUID and run the final INSERT.

create extension if not exists pgcrypto;

-- ADMIN USERS ---------------------------------------------------------------
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  role text not null default 'admin' check (role in ('super_admin','admin','staff')),
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
drop policy if exists "Admins can read their own admin record" on public.admin_users;
create policy "Admins can read their own admin record"
on public.admin_users for select to authenticated
using (user_id = auth.uid());

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users
    where user_id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- CONSULTATIONS -------------------------------------------------------------
alter table if exists public.consultations enable row level security;
alter table if exists public.consultations add column if not exists status text not null default 'new';
alter table if exists public.consultations add column if not exists updated_at timestamptz not null default now();

drop policy if exists "Public can submit consultations" on public.consultations;
create policy "Public can submit consultations"
on public.consultations for insert to anon, authenticated
with check (true);

drop policy if exists "Admins can read consultations" on public.consultations;
create policy "Admins can read consultations"
on public.consultations for select to authenticated
using (public.is_admin());

drop policy if exists "Admins can update consultations" on public.consultations;
create policy "Admins can update consultations"
on public.consultations for update to authenticated
using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins can delete consultations" on public.consultations;
create policy "Admins can delete consultations"
on public.consultations for delete to authenticated
using (public.is_admin());

-- CONTACT MESSAGES ----------------------------------------------------------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  subject text,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.contact_messages enable row level security;
drop policy if exists "Public can submit contact messages" on public.contact_messages;
create policy "Public can submit contact messages" on public.contact_messages for insert to anon, authenticated with check (true);
drop policy if exists "Admins can read contact messages" on public.contact_messages;
create policy "Admins can read contact messages" on public.contact_messages for select to authenticated using (public.is_admin());
drop policy if exists "Admins can update contact messages" on public.contact_messages;
create policy "Admins can update contact messages" on public.contact_messages for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins can delete contact messages" on public.contact_messages;
create policy "Admins can delete contact messages" on public.contact_messages for delete to authenticated using (public.is_admin());

-- INSURANCE QUOTES ----------------------------------------------------------
create table if not exists public.insurance_quotes (
  id uuid primary key default gen_random_uuid(),
  full_name text,
  phone text,
  email text,
  insurance_type text,
  vehicle_make text,
  vehicle_model text,
  vehicle_year text,
  vehicle_value text,
  cover_type text,
  notes text,
  status text not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.insurance_quotes enable row level security;
drop policy if exists "Public can submit insurance quotes" on public.insurance_quotes;
create policy "Public can submit insurance quotes" on public.insurance_quotes for insert to anon, authenticated with check (true);
drop policy if exists "Admins can read insurance quotes" on public.insurance_quotes;
create policy "Admins can read insurance quotes" on public.insurance_quotes for select to authenticated using (public.is_admin());
drop policy if exists "Admins can update insurance quotes" on public.insurance_quotes;
create policy "Admins can update insurance quotes" on public.insurance_quotes for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins can delete insurance quotes" on public.insurance_quotes;
create policy "Admins can delete insurance quotes" on public.insurance_quotes for delete to authenticated using (public.is_admin());

-- IMPORTANT: after creating the Auth user, run:
-- insert into public.admin_users (user_id,email,role)
-- values ('ADMIN-USER-UUID','your-email@example.com','super_admin')
-- on conflict (user_id) do update set email=excluded.email, role=excluded.role;
