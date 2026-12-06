# Trendzee article site preview

Live on `https://stories.trendzee.info` (article site subdomain).
The apex `trendzee.info` and videos subdomain stay on their own project;
do not move them.

## What changed

- Homepage is now a dental article homepage (Tooth Care, Dental Tips,
  Smile Care, Oral Health) with story cards. The old Trending Videos /
  Watch Now funnel to the videos subdomain is removed from this site.
  The videos repository is untouched.
- Articles live in `src/lib/articles.ts` and are served at
  `/story/[slug]` with per-article canonical URL, OpenGraph and Twitter
  tags, and a generated 1200x630 OpenGraph image per story, so Facebook
  link previews show the correct title, description, and image.
- Category pages at `/category/[category]`, Contact page added, footer
  links About / Contact / Privacy / Terms, sitemap includes categories,
  stories, and legal pages.
- Every article page carries a general-information, not-medical-advice
  disclaimer.

## Adding an article

Add an entry to the `articles` array in `src/lib/articles.ts` with a
unique slug, accurate title and excerpt, category, date, and body
paragraphs. The story page, category listing, sitemap entry, and
OpenGraph image are generated from that entry. No fake news, no miracle
or cure claims, headline must match the article.

## Ads

Ad slots are placeholders only. Paste real Adsterra website ad-unit
codes into `src/lib/ad-config.ts` and set `enabled: true` per slot.
Never add a Smartlink / direct-link URL. When real codes are added,
update the Content-Security-Policy in `src/lib/csp.ts` to allow the ad
network domains, or browsers will block the ad scripts.

## Link-survival test notes

The first Facebook Story test should link to one article URL on
stories.trendzee.info. Before posting, check the link preview shows the correct
title, description, and image. After posting, monitor whether the link
stays live, Page Quality / Account Status for any removal notice, and
whether the article opens correctly from the Story. Record the exact
removal message if Facebook removes it.
