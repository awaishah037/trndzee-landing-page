# Project 1 — Landing + admin

Standalone Next.js app for the homepage and admin panel. Deploy to the apex domain (`https://trendzee.info`).

- `/` — landing page
- `/admin` — admin panel

## Stable videos CTA

The public **Watch Full Video** button always points to the stable videos origin:

```bash
NEXT_PUBLIC_VIDEOS_SITE_URL=https://videosonlinefree.trendzee.info
```

Defaults to `https://videosonlinefree.trendzee.info` if unset. Admin cannot rotate this hostname for reputation purposes.

## Run

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Deploy

Create a Vercel project with **Root Directory** `landing-page` (or `project-1-landing`). Set:

- `NEXT_PUBLIC_SITE_URL=https://trendzee.info`
- `NEXT_PUBLIC_VIDEOS_SITE_URL=https://videosonlinefree.trendzee.info`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `VERCEL_TOKEN` (optional; read-only domain inventory in admin)
- `VERCEL_DOMAINS_PROJECT_ID` (videos Vercel project id)
- `VERCEL_TEAM_ID` if needed
- `VERCEL_BASE_DOMAIN=trendzee.info`

## Database remediation

Run `supabase/migrations/20260905_remediation_publish_and_stable_host.sql` in the Supabase SQL editor to add `is_published` and unpublish shortener destinations.
