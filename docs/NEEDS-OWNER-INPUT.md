# Needs owner input (All Around Maintenance)

Unchecked items block Stages that depend on them. Do not invent values; leave components empty until a box is checked and the value is in the repo.

Source: `docs/AAM-SEO-GEO-AEO.md` §9 (2026-11-26).

## Business entity

- [ ] Public address decision. Must match the surviving Google Business Profile. Candidates on file: 3502 NW 289th St, Ridgefield, WA 98642 (preferred) and 9111 NE 163rd Ave, Vancouver, WA (directories disagree on its ZIP: 98682 and 98665). Or keep it hidden as a service-area business.
- [ ] Business hours. Old site and Birdeye say Mon to Fri 8:00 to 6:00 (Birdeye adds Saturday by appointment); Angi says 8:00 to 5:30.
- [ ] Public email address.
- [ ] Whether either number receives texts.
- [ ] Current Google rating, review count, date checked, and the profile URL.
- [ ] Claimed profile URLs: Google, Yelp, BBB, Angi, Nextdoor, YouTube, X, Pinterest.

## Proof and pricing

- [ ] 15 to 25 Google reviews exported as written, each tagged with service and city.
- [ ] Price guide per service (from, typical range, minimum, what moves the price), approved by Alex. (Junk removal is already approved in `src/data/pricing.ts`; set `approved: true` on other rows when signed off.)
- [ ] Typical time on site per service (for Quick facts “Typical time” rows — currently hidden).
- [ ] Confirm gutter-guard product recommendation (decision table notes this is pending).
- [ ] Confirm soft-wash products used on siding (decision table notes this is pending).
- [ ] `docs/project-intake.csv` filled in for the first 20 photo sets.
- [ ] Confirmation that Alex reviews service pages and guides, for the "Reviewed by" line. (Set `business.founderReviewsContent = true` in `src/data/business.ts` when confirmed.)
- [ ] After filling `docs/project-intake.csv`, approve which sets become `/projects/{slug}/` pages (and which photo replaces the homepage hero).

## Stage 5 draft guides (set `reviewed: true` and clear `draft` when approved)

Drafts live in `src/data/guides/drafts.ts` and are not built until reviewed:

- [ ] `gutter-cleaning-cost-portland-vancouver` — approve dollar ranges
- [ ] `roof-moss-removal-cost-shingles` — approve dollar ranges
- [ ] `how-often-clean-gutters-fir-maple`
- [ ] `roof-repair-or-replacement`
- [ ] `dry-rot-signs-repair-cost` — approve dollar ranges
- [ ] `gutter-guards-northwest` — confirm product recommendation
- [ ] `handyman-roofer-or-gutter-company`
- [ ] `check-contractor-license-oregon-washington`
- [ ] `yearly-hoa-exterior-maintenance-schedule`
- [ ] Real project photos to attach to guides where available (`guide.image`)

## Local and language

- [ ] Native-speaker reviewers for the Russian (`/ru/`), Ukrainian (`/uk/`), and Spanish (`/es/`) pages. When approved, set `reviewed: true` on each entry in `src/data/languages.ts` (enables index + sitemap).
- [ ] ZIP codes served (add rows to `SERVICE_ZIPS` in `src/data/city-local.ts` — table on `/service-areas/` stays hidden until then).
- [ ] Per city: neighborhoods worked in most and any local facts the crew knows.
- [ ] Confirm or correct Stage 6 `localNotes` for the first ten cities (Vancouver → Hillsboro) in `src/data/city-local.ts`.
- [ ] Projects/reviews tagged by city + service so gated service-in-city pages (`gutter-cleaning-*-wa/or`, `moss-removal-*-wa/or`) can generate.

## AEO boost (2026-12-05)

- [ ] *The Columbian* article URL and date. The about-page sentence stays off the site until both exist.
- [ ] Angi profile URL, current rating, review count, and the date checked. Same for Facebook, Nextdoor, Yelp, and BBB if those profiles are claimed.
- [ ] 15–25 reviews exported verbatim from Angi (Google once that profile is restored), each tagged with city and service.
- [ ] Company-records numbers for `src/data/stats.ts` (at least three). Candidates: jobs completed last 12 months, gutter cleanings last 12 months, share of moss jobs re-treated under the 6-month guarantee, HOA communities served, median days from estimate to job.
- [ ] Is "most work booked within 2–3 days" still true this season?
- [ ] Which domain `allaroundmaintenance.com` points to today, and who controls its DNS. On 2026-12-05, HTTP from `64.98.135.58` returned a 302 to the www site, and HTTPS on that host timed out.
- [ ] Fir and maple leaf-drop timing for the maintenance calendar (crew knowledge).
- [ ] Apply `supabase/migrations/20261205140000_site_leads_heard_about.sql` before leads from this branch are saved. Until then, a quote insert that includes `heard_about` will fail.

## Off-site (not in-repo, but must match before publishing address/hours)

See `docs/AAM-SEO-GEO-AEO.md` §10. Angi vs Birdeye still disagree on ZIP and closing time — resolve listings before Stage 1 emits those fields on the site.
