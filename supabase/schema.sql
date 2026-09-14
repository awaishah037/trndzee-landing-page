-- trendzee content platform schema
-- Run this in the Supabase SQL Editor (Dashboard → SQL → New query)

-- 1) Marketing items table
create table if not exists public.marketing_items (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) > 0),
  image_url text not null check (char_length(trim(image_url)) > 0),
  redirect_url text not null check (redirect_url ~* '^https?://'),
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists marketing_items_created_at_idx
  on public.marketing_items (created_at desc);

-- Keep updated_at fresh on updates
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists marketing_items_set_updated_at on public.marketing_items;
create trigger marketing_items_set_updated_at
before update on public.marketing_items
for each row
execute function public.set_updated_at();

-- 2) Row Level Security
alter table public.marketing_items enable row level security;

drop policy if exists "Public can read marketing items" on public.marketing_items;
create policy "Public can read marketing items"
on public.marketing_items
for select
to anon, authenticated
using (true);

drop policy if exists "Authenticated users can insert marketing items" on public.marketing_items;
create policy "Authenticated users can insert marketing items"
on public.marketing_items
for insert
to authenticated
with check (true);

drop policy if exists "Authenticated users can update marketing items" on public.marketing_items;
create policy "Authenticated users can update marketing items"
on public.marketing_items
for update
to authenticated
using (true)
with check (true);

drop policy if exists "Authenticated users can delete marketing items" on public.marketing_items;
create policy "Authenticated users can delete marketing items"
on public.marketing_items
for delete
to authenticated
using (true);

-- 3) Storage bucket for marketing images (public read)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'marketing-images',
  'marketing-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Storage policies
drop policy if exists "Public can view marketing images" on storage.objects;
create policy "Public can view marketing images"
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'marketing-images');

drop policy if exists "Authenticated users can upload marketing images" on storage.objects;
create policy "Authenticated users can upload marketing images"
on storage.objects
for insert
to authenticated
with check (bucket_id = 'marketing-images');

drop policy if exists "Authenticated users can update marketing images" on storage.objects;
create policy "Authenticated users can update marketing images"
on storage.objects
for update
to authenticated
using (bucket_id = 'marketing-images')
with check (bucket_id = 'marketing-images');

drop policy if exists "Authenticated users can delete marketing images" on storage.objects;
create policy "Authenticated users can delete marketing images"
on storage.objects
for delete
to authenticated
using (bucket_id = 'marketing-images');

-- 4) Site settings (active video subdomain)
create table if not exists public.site_settings (
  id smallint primary key default 1 check (id = 1),
  video_subdomain text not null check (char_length(trim(video_subdomain)) > 0),
  updated_at timestamptz not null default now()
);

drop trigger if exists site_settings_set_updated_at on public.site_settings;
create trigger site_settings_set_updated_at
before update on public.site_settings
for each row
execute function public.set_updated_at();

alter table public.site_settings enable row level security;

drop policy if exists "Public can read site settings" on public.site_settings;
create policy "Public can read site settings"
on public.site_settings
for select
to anon, authenticated
using (true);

drop policy if exists "Authenticated users can insert site settings" on public.site_settings;
create policy "Authenticated users can insert site settings"
on public.site_settings
for insert
to authenticated
with check (true);

drop policy if exists "Authenticated users can update site settings" on public.site_settings;
create policy "Authenticated users can update site settings"
on public.site_settings
for update
to authenticated
using (true)
with check (true);
