-- Bedazzled Youth — database schema
-- Run this once in your Supabase project's SQL Editor
-- (supabase.com -> your project -> SQL Editor -> New query -> paste -> Run).
-- Safe to re-run.

create extension if not exists "pgcrypto";

-- ─────────────────────────────────────────────────────────────
-- profiles: one row per account. "role" controls dashboard access.
--   reader = signed up, no publishing access
--   writer = approved blog writer, can write and publish posts
--   admin  = you: reviews applications and manages every post
-- ─────────────────────────────────────────────────────────────
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  role text not null default 'reader' check (role in ('reader', 'writer', 'admin')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Profiles are publicly readable" on public.profiles;
create policy "Profiles are publicly readable"
  on public.profiles for select
  using (true);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

drop policy if exists "Admins can update any profile" on public.profiles;
create policy "Admins can update any profile"
  on public.profiles for update
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

-- Security: people can edit their own profile, but only an admin can change
-- anyone's role. Without this, a signed-in user could make themselves an admin.
-- (Changes run from the Supabase SQL Editor have no signed-in user and are allowed.)
create or replace function public.protect_profile_role()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  if new.role is distinct from old.role
     and auth.uid() is not null
     and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin') then
    raise exception 'Only an admin can change roles';
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_protect_role on public.profiles;
create trigger profiles_protect_role
  before update on public.profiles
  for each row execute procedure public.protect_profile_role();

-- Auto-create a profile (role: reader) whenever someone signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─────────────────────────────────────────────────────────────
-- posts: Stories on the website. Content is sanitized HTML.
-- ─────────────────────────────────────────────────────────────
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  content text not null default '',
  cover_image text,
  category text not null check (category in ('Our Story', 'Impact', 'Community', 'Advocacy', 'Behind the Art')),
  status text not null default 'draft' check (status in ('draft', 'published')),
  author_id uuid not null references public.profiles (id) on delete cascade,
  author_name text not null default '',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists posts_status_idx on public.posts (status);
create index if not exists posts_author_idx on public.posts (author_id);

alter table public.posts enable row level security;

drop policy if exists "Published posts are publicly readable" on public.posts;
create policy "Published posts are publicly readable"
  on public.posts for select
  using (status = 'published');

drop policy if exists "Authors can read their own posts" on public.posts;
create policy "Authors can read their own posts"
  on public.posts for select
  using (auth.uid() = author_id);

drop policy if exists "Admins can read every post" on public.posts;
create policy "Admins can read every post"
  on public.posts for select
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

drop policy if exists "Writers and admins can create posts" on public.posts;
create policy "Writers and admins can create posts"
  on public.posts for insert
  with check (
    auth.uid() = author_id
    and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('writer', 'admin'))
  );

drop policy if exists "Writers can update their own posts" on public.posts;
create policy "Writers can update their own posts"
  on public.posts for update
  using (
    auth.uid() = author_id
    and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('writer', 'admin'))
  );

drop policy if exists "Admins can update any post" on public.posts;
create policy "Admins can update any post"
  on public.posts for update
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

drop policy if exists "Writers can delete their own posts" on public.posts;
create policy "Writers can delete their own posts"
  on public.posts for delete
  using (
    auth.uid() = author_id
    and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('writer', 'admin'))
  );

drop policy if exists "Admins can delete any post" on public.posts;
create policy "Admins can delete any post"
  on public.posts for delete
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists posts_set_updated_at on public.posts;
create trigger posts_set_updated_at
  before update on public.posts
  for each row execute procedure public.set_updated_at();

-- ─────────────────────────────────────────────────────────────
-- applications: one table for every position (volunteer, blog writer, ...).
-- ─────────────────────────────────────────────────────────────
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  position text not null check (position in ('volunteer', 'blog_writer')),
  applicant_id uuid references auth.users (id) on delete set null,
  full_name text not null,
  email text not null,
  phone text,
  is_adult boolean not null,
  interests text not null default '',
  pitch text not null default '',
  sample_link text,
  message text not null default '',
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

create index if not exists applications_status_idx on public.applications (status);
create index if not exists applications_position_idx on public.applications (position);

alter table public.applications enable row level security;

-- Volunteers can apply without an account. Blog writers must be signed in,
-- so approving them can give their account publishing access.
drop policy if exists "Anyone can submit an application" on public.applications;
create policy "Anyone can submit an application"
  on public.applications for insert
  with check (
    status = 'pending'
    and (
      (position = 'volunteer' and (applicant_id is null or applicant_id = auth.uid()))
      or (position = 'blog_writer' and applicant_id = auth.uid())
    )
  );

drop policy if exists "Applicants can read their own applications" on public.applications;
create policy "Applicants can read their own applications"
  on public.applications for select
  using (applicant_id is not null and auth.uid() = applicant_id);

drop policy if exists "Admins can read every application" on public.applications;
create policy "Admins can read every application"
  on public.applications for select
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

drop policy if exists "Admins can update applications" on public.applications;
create policy "Admins can update applications"
  on public.applications for update
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

drop policy if exists "Admins can delete applications" on public.applications;
create policy "Admins can delete applications"
  on public.applications for delete
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

-- ─────────────────────────────────────────────────────────────
-- Make yourself the admin after your first sign-up (use your own email):
--
--   update public.profiles set role = 'admin' where id =
--     (select id from auth.users where email = 'bedazzledyouth.org@gmail.com');
-- ─────────────────────────────────────────────────────────────
