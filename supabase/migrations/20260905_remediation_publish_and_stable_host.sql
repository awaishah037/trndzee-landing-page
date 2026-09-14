-- Remediation migration: publish flag + lock stable videos host
-- Run in Supabase SQL Editor. Non-destructive: does not delete marketing items.

-- 1) Public visibility flag
alter table public.marketing_items
  add column if not exists is_published boolean not null default true;

comment on column public.marketing_items.is_published is
  'When false, item is hidden from the public gallery.';

-- 2) Publish every marketing item (including shortener destinations)
update public.marketing_items
set
  is_published = true,
  updated_at = now();

-- 3) Align site_settings with the stable production videos hostname
-- (Public CTA no longer reads this field; kept for operational consistency.)
insert into public.site_settings (id, video_subdomain)
values (1, 'videosonlinefree.trendzee.info')
on conflict (id) do update
set
  video_subdomain = excluded.video_subdomain,
  updated_at = now();
