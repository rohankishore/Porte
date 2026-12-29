-- Porte Supabase Schema, RLS, Realtime & Storage Policies
-- Run this in your Supabase Dashboard -> SQL Editor

-- 1. Events table
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  host_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  description text default '',
  long_description text default '',
  youtube_url text,
  category text not null default 'Concerts',
  city text not null,
  venue text not null,
  event_date text not null,
  event_time text not null default '7:30 PM',
  day_num text not null default '27',
  day_label text not null default 'Sat',
  capacity integer not null default 150,
  cover_image_url text,
  gallery_urls text[] default '{}',
  created_at timestamptz default now()
);

-- If you already created public.events earlier, run these two lines to add the new columns:
alter table public.events add column if not exists long_description text default '';
alter table public.events add column if not exists youtube_url text;

-- 2. Tickets table
create table if not exists public.tickets (
  id uuid primary key default gen_random_uuid(),
  event_id uuid references public.events(id) on delete cascade not null,
  user_id uuid references auth.users(id) on delete cascade not null,
  holder_name text not null,
  ticket_code text not null unique,
  checked_in boolean not null default false,
  checked_in_at timestamptz,
  created_at timestamptz default now(),
  unique (event_id, user_id)
);

-- 3. Enable Row Level Security
alter table public.events enable row level security;
alter table public.tickets enable row level security;

-- Events policies
create policy "Public can view events"
  on public.events for select
  using (true);

create policy "Authenticated users can create events"
  on public.events for insert
  to authenticated
  with check (auth.uid() = host_id);

create policy "Hosts can update own events"
  on public.events for update
  to authenticated
  using (auth.uid() = host_id);

create policy "Hosts can delete own events"
  on public.events for delete
  to authenticated
  using (auth.uid() = host_id);

-- Tickets policies
create policy "Users can view own tickets"
  on public.tickets for select
  to authenticated
  using (
    auth.uid() = user_id
    or exists (
      select 1 from public.events e
      where e.id = tickets.event_id and e.host_id = auth.uid()
    )
  );

create policy "Users can claim free tickets"
  on public.tickets for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Hosts can check in tickets for their events"
  on public.tickets for update
  to authenticated
  using (
    exists (
      select 1 from public.events e
      where e.id = tickets.event_id and e.host_id = auth.uid()
    )
  );

-- 4. Enable Realtime on tickets for live tear-off when host scans QR
alter publication supabase_realtime add table public.tickets;

-- 5. Storage buckets & policies (event-images + avatars)
insert into storage.buckets (id, name, public)
values ('event-images', 'event-images', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

create policy "Public can view event images"
  on storage.objects for select
  using (bucket_id = 'event-images');

create policy "Authenticated users can upload event images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'event-images');

create policy "Users can delete own event images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'event-images' and auth.uid() = owner);

create policy "Public can view avatars"
  on storage.objects for select
  using (bucket_id = 'avatars');

create policy "Authenticated users can upload avatars"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'avatars');

create policy "Users can update own avatars"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'avatars' and auth.uid() = owner);
