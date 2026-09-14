# Supabase setup checklist

## 1. Database + Storage + RLS

Run `schema.sql` in the Supabase SQL Editor. It creates:

- `public.marketing_items`
- `public.site_settings` (active video subdomain)
- RLS policies for public read / authenticated write
- Public storage bucket `marketing-images`
- Storage policies for public read / authenticated write

## 2. Authentication

1. Go to **Authentication → Users → Add user**
2. Create the admin account with email + password
3. Recommended: disable public sign-ups under **Authentication → Providers → Email**

No custom roles table is required for this single-admin project. Keep public sign-ups disabled and keep exactly one user in Authentication → Users; that authenticated account is the administrator.

## 3. API keys

Copy into `.env.local`:

- Project URL → `NEXT_PUBLIC_SUPABASE_URL`
- anon / publishable key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Never put the `service_role` key in the frontend or commit it to git.

## 4. Verify

1. Sign in at the main domain `/admin`
2. Upload an image and save an item
3. Confirm the item appears on the videos subdomain
4. Click the item and confirm it opens the redirect URL in a new tab
