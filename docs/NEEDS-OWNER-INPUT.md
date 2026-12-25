# Needs owner input (All Around Maintenance)

Unchecked items block Stages that depend on them. Do not invent values; leave components empty until a box is checked and the value is in the repo.

Source: `docs/AAM-SEO-GEO-AEO.md` §9 (2026-11-26).

## Business entity

- [ ] Public address decision. Must match the surviving Google Business Profile. Candidates on file: 3502 NW 289th St, Ridgefield, WA 98642 (preferred) and 9111 NE 163rd Ave, Vancouver, WA (directories disagree on its ZIP: 98682 and 98665). Or keep it hidden as a service-area business.
- [ ] Business hours. Old site and Birdeye say Mon to Fri 8:00 to 6:00 (Birdeye adds Saturday by appointment); Angi says 8:00 to 5:30.
- [ ] Public email address.
- [ ] Whether either number receives texts.
- [x] Current Google rating, review count, date checked, and the profile URL. (4.9 from 137, read from the live profile Dec 23, 2026. Update `business.rating` when it moves.)
- [ ] Claimed profile URLs: Yelp, BBB, Angi, Nextdoor, YouTube, X, Pinterest. (Google added Dec 23, 2026.)
- [ ] Is (360) 772-0224 answered live during ad hours? The two Vancouver pages lead with it, like every other Washington page, and the Clark County ads will land there.
- [ ] Alex to read `/privacy-policy/` before it is relied on. It lists what the site collects today: the quote form, Supabase, Resend, Vercel, and the tags Tag Manager loads.

## Proof and pricing

- [ ] 15 to 25 Google reviews exported as written, each tagged with service and city.
- [ ] Price guide per service (from, typical range, minimum, what moves the price), approved by Alex. (Junk removal is already approved in `src/data/pricing.ts`; set `approved: true` on other rows when signed off.)
- [ ] Typical time on site per service (for Quick facts “Typical time” rows — currently hidden).
- [ ] Confirm gutter-guard product recommendation (decision table notes this is pending).
- [ ] Confirm soft-wash products used on siding (decision table notes this is pending).
- [ ] `docs/project-intake.csv` filled in for the first 20 photo sets. (6 jobs filled in Dec 23, 2026 from the location and time saved in the photo files.)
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
- [ ] Per city: neighborhoods worked in most and any local facts the crew knows. (All 35 pages now have local copy from public sources; crew facts would make them better.)
- [ ] Confirm or correct Stage 6 `localNotes` for the first ten cities (Vancouver → Hillsboro) in `src/data/city-local.ts`.
- [ ] Projects/reviews tagged by city + service so gated service-in-city pages (`gutter-cleaning-*-wa/or`, `moss-removal-*-wa/or`) can generate. Live so far: gutter cleaning and handyman in Vancouver.
- [ ] Photos of one roof moss job in Vancouver (before, during, after, location on). That unlocks a moss removal page for Vancouver; until then the moss ads there use the main page with a local heading.

## SEO cleanup (Dec 24, 2026)

- [ ] Alex or Andy to read the 25 rewritten city pages and the 5 roof pages. Local facts link to their public source; company facts come from `business-facts.ts`, `services.ts` and real jobs.
- [ ] Alex or Andy to skim the longer sections in the 19 guides.
- [ ] Any certificates or trade memberships the owner wants listed on the site.

## Off-site (not in-repo, but must match before publishing address/hours)

See `docs/AAM-SEO-GEO-AEO.md` §10. Angi vs Birdeye still disagree on ZIP and closing time — resolve listings before Stage 1 emits those fields on the site.
