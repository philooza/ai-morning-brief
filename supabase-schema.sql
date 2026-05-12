-- AI Morning Brief MVP schema
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  created_at timestamptz not null default now()
);

create table if not exists public.sources (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  name text not null,
  url text not null,
  source_type text not null check (source_type in ('rss','github','hn','manual','research')),
  enabled boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.brief_items (
  id uuid primary key default gen_random_uuid(),
  source_id uuid references public.sources(id) on delete set null,
  title text not null,
  url text not null,
  summary text not null,
  signal text not null check (signal in ('High','Medium','Watch')),
  score integer,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.sources enable row level security;
alter table public.brief_items enable row level security;

create policy "Users can read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can manage own sources" on public.sources for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Authenticated users can read brief items" on public.brief_items for select to authenticated using (true);
