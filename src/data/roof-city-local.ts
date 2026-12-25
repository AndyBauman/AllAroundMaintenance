/**
 * Copy for the five /roof-maintenance-{city}/ pages. Each city also has a home page in
 * city-local.ts or city-local-more.ts. The two must not share sentences, or Google sees
 * the same page twice; content-rules.test.ts checks.
 */
import type { CityLocal } from "@/data/city-local";

const UPDATED = "2026-12-24";

const CENSUS_VANCOUVER = "U.S. Census, Vancouver: https://www.census.gov/quickfacts/fact/table/vancouvercitywashington";
const RAIN_VANCOUVER = "NOAA rain averages, Vancouver: https://www.weather.gov/media/pqr/climate/2020Normals/Vancouver.pdf";
const RAIN_DOWNTOWN = "NOAA rain averages, downtown Portland: https://www.weather.gov/media/pqr/climate/ClimateBookPortland/pg75.pdf";
const COWLITZ_PLAN = "Cowlitz County comprehensive plan: https://co.cowlitz.wa.us/DocumentCenter/View/12997/Comp-Plan?bidId=";
const LONGVIEW_CITY = "City of Longview: https://www.mylongview.com/368/Relocate-To-Longview";
const CLARK_GUIDE =
  "Clark County neighborhood guide: https://clark.wa.gov/sites/default/files/dept/files/public-information-and-outreach/NA-Updates/CodeEnforcement-neighborhood-guide-2019-R2.pdf";
const OR_PERMITS = "Oregon Building Codes Division: https://www.oregon.gov/bcd/lbdd/pages/oregon-permits.aspx";
const WA_VERIFY = "Washington L&I contractor lookup: https://secure.lni.wa.gov/verify/";
const OUR_JOBS = "Our own job notes and photos";

type Copy = Omit<CityLocal, "zips" | "projects" | "reviews" | "updated" | "topServices">;

const page = (copy: Copy): CityLocal => ({ zips: [], projects: [], reviews: [], topServices: [], updated: UPDATED, ...copy });

export const ROOF_CITY_LOCAL: Record<string, CityLocal> = {
  vancouver: page({
    lead:
      "A Vancouver roof spends half the year wet. We inspect it for free, fix leaks and wind damage, and take moss off by hand.",
    body: [
      "The north side ages first. It gets little winter sun, so moss starts there, holds water and lifts the shingle edges. If you only look at one part of your roof, look at that.",
      "Leaks rarely start in the middle of a roof. They start at the edges and the holes: chimneys, vents, skylights and the valleys where two slopes meet.",
      "Gutters are part of the roof here. When they fill with needles, water backs up under the first row of shingles and shows up as a stain near an outside wall.",
    ],
    localNotes: [
      {
        text: "Half the homes in Vancouver were built before 1987, so many roofs are on their second set of shingles.",
        source: CENSUS_VANCOUVER,
      },
      {
        text: "Pearson Field gets about 37 inches of rain in an average year, nearly all of it outside summer. August and September are the easy months to fix a roof.",
        source: RAIN_VANCOUVER,
      },
    ],
    pricingNote: "The inspection costs nothing. Repairs are priced from what we find, with a photo of each spot.",
    ctaNote: "Water coming in? Call (360) 772-0224 early in the day so we can put you ahead of routine work.",
    faqs: [
      {
        q: "What do you check in a free roof inspection in Vancouver?",
        a: "Outside, the shingles, flashing, vents, valleys and gutters. In the attic, stains, airflow and insulation. You get a report with photos.",
      },
      {
        q: "How do you take moss off a roof?",
        a: "By hand, then a scrub, then a treatment that kills the roots. We never pressure wash shingles. We clean the gutters on the same visit.",
      },
      {
        q: "Can a roof be repaired in winter?",
        a: "Yes. Small repairs and temporary covers can go on between storms. A full replacement is easier in dry weather.",
      },
      {
        q: "How long does an asphalt roof last in Clark County?",
        a: "Many last 20 to 30 years. Moss, poor airflow in the attic and storm damage shorten that.",
      },
    ],
  }),

  "la-center": page({
    lead:
      "Tall trees, open hills and long wet winters all work on a La Center roof. We find leaks, replace damaged shingles, clear moss and tell you honestly how many years are left.",
    body: [
      "Newer houses here can leak too, and it's usually a detail: a vent boot, a nail that backed out, a piece of flashing that was never sealed. Those are short repairs when they're caught early.",
      "Farmhouses often have more than one roof, added at different times. The joint between the old part and the addition is the first place we look for water.",
      "Don't forget the outbuildings. A shop roof that drips on tools for a winter costs more than the patch would have.",
    ],
    localNotes: [
      {
        text: "In the county, a new roof needs a permit, and no more than two layers of shingles are generally allowed on a house.",
        source: CLARK_GUIDE,
      },
      {
        text: "A roofer working in Washington must be registered. Ours is ALLARAM926JB, and the state's site shows it's active.",
        source: WA_VERIFY,
      },
    ],
    pricingNote: "Small roof repairs in La Center are quoted after a free look. You get the price in writing before anyone starts.",
    ctaNote: "Seen a stain on the ceiling? Call (360) 772-0224 and tell us which room.",
    faqs: [
      {
        q: "Do you inspect roofs on new construction in La Center?",
        a: "Yes. It's worth doing before the builder's warranty runs out, so any repair is still theirs to pay for.",
      },
      {
        q: "Can you roof over my old shingles?",
        a: "Sometimes. The county generally allows two layers at most. We check what's there and whether the wood under it is sound before we suggest it.",
      },
      {
        q: "Do you look at barn and shop roofs?",
        a: "Yes. Tell us the size, the height and whether it's metal or shingle.",
      },
      {
        q: "What if I only need a few shingles replaced?",
        a: "That's a normal job for us. Keep any spare bundles the builder left, because an exact color match gets harder every year.",
      },
    ],
  }),

  longview: page({
    lead:
      "Longview's older houses and big street trees make roof care simple to plan: keep the leaves off, keep the moss off, and fix the flashing before it fails. We do all three.",
    body: [
      "Older roofs were built with more angles: dormers, chimneys and porch roofs that tie into a wall. Every one of those joints depends on flashing, and flashing wears out before shingles do.",
      "Leaves that sit in a valley all winter turn to mulch and hold water like a sponge. Clearing the valleys matters as much as clearing the gutters.",
      "If the attic has little ventilation, shingles cook in summer and frost forms under the roof in winter. We look for that from inside, not just from the ladder.",
    ],
    localNotes: [
      {
        text: "Longview averages 45 inches of rain a year. Spread over a 1,500 square foot roof, that is about 42,000 gallons for the gutters to carry.",
        source: LONGVIEW_CITY,
      },
      {
        text: "On moss jobs we clear the gutters and downspouts too, because loosened moss ends up there.",
        source: OUR_JOBS,
      },
    ],
    pricingNote: "Chimneys, dormers and steep pitches add time in Longview. The estimate shows which part of the roof each cost belongs to.",
    ctaNote: "Leaves in the valleys? Call (360) 772-0224 before the next big storm.",
    faqs: [
      {
        q: "Can you repair flashing without replacing the roof?",
        a: "Yes. If the shingles around it are sound, we replace the flashing and tie it back in.",
      },
      {
        q: "Is moss worse on older Longview roofs?",
        a: "Usually, because worn shingles hold more grit and moisture. The treatment is the same: hand removal, a scrub and a root killer.",
      },
      {
        q: "What does attic ventilation have to do with my roof?",
        a: "Trapped heat and damp air age the roof from below. We check the vents during a free inspection.",
      },
      {
        q: "Do I need to be home for the roof work?",
        a: "Not for the outside. We'll need access to the attic if we're tracing a leak.",
      },
    ],
  }),

  kelso: page({
    lead:
      "Kelso roofs deal with heavy rain, shade from the hills and the odd windstorm. We find leaks, replace damaged shingles and remove moss, starting with a free inspection.",
    body: [
      "If a stain shows up on the ceiling, measure from two walls and write it down. It helps us find the same spot in the attic, because water often travels before it drips.",
      "Homes under the trees need the valleys cleared as well as the gutters. Leaves pile up where two slopes meet, and the water has to go somewhere.",
      "If you own a rental, ask for the photo report. You see the roof without going up a ladder, and you have a record for next year.",
    ],
    localNotes: [
      {
        text: "The hills east of town are wetter than the valley. The county's plan gives more than 90 inches a year for the foothills, so moss is a yearly job up there.",
        source: COWLITZ_PLAN,
      },
      {
        text: "If moss returns within 6 months of our treatment, we come back and re-treat it at no charge.",
        source: OUR_JOBS,
      },
    ],
    pricingNote: "A Kelso roof repair is priced after a look, not over the phone. The look is free, and so is a second opinion.",
    ctaNote: "Dripping now? Put a bucket under it and call (360) 772-0224.",
    faqs: [
      {
        q: "What does it cost to wait on a small roof leak?",
        a: "More each month. Wet insulation and framing have to be replaced along with the shingles.",
      },
      {
        q: "Can you patch a roof I plan to replace next year?",
        a: "Often, yes. We'll tell you if a patch is likely to hold that long.",
      },
      {
        q: "Do you remove moss in winter?",
        a: "Yes, when it's safe to be on the roof. Moss comes off easily when it's damp.",
      },
      {
        q: "Will you give a second opinion on a roof replacement quote?",
        a: "Yes. The inspection is free, and if a repair will do the job, we'll say so.",
      },
    ],
  }),

  wilsonville: page({
    lead:
      "From Charbonneau's older roofs to the newer ones in Villebois, Wilsonville homes mostly need the same three things: a yearly look, clean valleys and quick repairs. We do those, and full re-roofs when a repair won't last.",
    body: [
      "Roofs in one subdivision were usually installed the same year with the same shingle. If your neighbors are replacing theirs, get yours inspected. It may have years left, or it may not.",
      "Attached homes share more than walls. A leak can start over the unit next door and show up in yours, so we look at the whole roofline before we blame a spot.",
      "Street trees and conifers drop more on a roof than you can see from the ground. Look at the valleys from an upstairs window after a windy week.",
    ],
    localNotes: [
      {
        text: "On a detached house in Oregon, new shingles usually don't need a building permit. That changes if all the old roofing comes off and new sheathing goes on.",
        source: OR_PERMITS,
      },
      {
        text: "July and August bring only about an inch of rain between them, which makes late summer the best time to re-roof.",
        source: RAIN_DOWNTOWN,
      },
    ],
    pricingNote: "On an attached home in Wilsonville, tell us where your roof ends and the next one starts, so the price covers only your part.",
    ctaNote: "Want to know how long your roof has left? Book a free inspection at (503) 209-2023.",
    faqs: [
      {
        q: "Does my HOA have to approve a new roof?",
        a: "Often. Many have an approved list of colors and materials. Send it to us before we quote so the price is for the right shingle.",
      },
      {
        q: "Can you work on a shared roof?",
        a: "Yes, with the association's go-ahead. We've worked with HOAs for more than 15 years.",
      },
      {
        q: "How do I know if I need a repair or a replacement?",
        a: "We inspect first. If the damage is in one area and the rest is sound, we repair. We recommend a new roof only when a repair won't last.",
      },
      {
        q: "What does a roof replacement cost in Wilsonville?",
        a: "It commonly runs from $5,000 to $20,000 or more, depending on size and materials. You get the full number in writing before work starts.",
      },
    ],
  }),
};
