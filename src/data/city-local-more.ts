/**
 * Local copy for the 25 service-area pages that used to share one template.
 *
 * Rules: facts about a place come from a public source named in `source`. Facts about the
 * company come from business.ts, business-facts.ts, services.ts or a job in projects.ts.
 * Everything else is plain trade advice. Never paste a sentence from one city into another;
 * content-rules.test.ts fails if you do.
 */
import type { CityLocal } from "@/data/city-local";

const UPDATED = "2026-12-24";

const OR_PERMITS = "Oregon Building Codes Division: https://www.oregon.gov/bcd/lbdd/pages/oregon-permits.aspx";
const OR_CODE = "2026 Oregon residential code, chapter 1: https://www.oregon.gov/bcd/codes-stand/Documents/26orsc-ch01.pdf";
const OR_HAZARDS = "Oregon Natural Hazards Mitigation Plan: https://www.oregon.gov/oem/Documents/state_eop_ia_0_ohira_12-31-18.pdf";
const NWS_ELEVATIONS = "National Weather Service elevations: https://www.weather.gov/pqr/elevations";
const RAIN_DOWNTOWN = "NOAA rain averages, downtown Portland: https://www.weather.gov/media/pqr/climate/ClimateBookPortland/pg75.pdf";
const RAIN_AIRPORT = "NOAA rain averages, Portland Airport: https://www.weather.gov/media/pqr/climate/ClimateBookPortland/pg145.pdf";
const RAIN_VANCOUVER = "NOAA rain averages, Vancouver: https://www.weather.gov/media/pqr/climate/2020Normals/Vancouver.pdf";
const CLARK_FAQ = "Clark County building FAQs: https://clark.wa.gov/community-development/building-faqs";
const CLARK_ROOFING = "Clark County roofing and siding permits: https://clark.wa.gov/sites/default/files/media/document/2023-08/roof-siding-windows-app-fillable.pdf";
const CLARK_GUIDE =
  "Clark County neighborhood guide: https://clark.wa.gov/sites/default/files/dept/files/public-information-and-outreach/NA-Updates/CodeEnforcement-neighborhood-guide-2019-R2.pdf";
const LEAF_COUPON = "City of Vancouver leaf coupon: https://www.cityofvancouver.us/services/garbage-recycling/fall-leaf-disposal-coupon/";
const COWLITZ_PLAN = "Cowlitz County comprehensive plan: https://co.cowlitz.wa.us/DocumentCenter/View/12997/Comp-Plan?bidId=";
const LONGVIEW_CITY = "City of Longview: https://www.mylongview.com/368/Relocate-To-Longview";
const WA_VERIFY = "Washington L&I contractor lookup: https://secure.lni.wa.gov/verify/";

const GUTTERS = "gutter-cleaning-gutter-inspection";
const MOSS = "moss-removal-portland";
const ROOF = "roof-inspection-cleaning-repair";
const LEAK = "leaky-roof-repair";
const DECKS = "deck-cleaning-deck-repair-deck-restoration";
const FENCE = "fence-repair-portland";
const SIDING = "siding-repair-portland";
const ROT = "dry-rot-repair";
const HANDYMAN = "handyman-portland";
const DRAINAGE = "drainage-services";
const HOA = "hoa-maintenance";
const TRIM = "trims-around-houses";

type Copy = Omit<CityLocal, "zips" | "projects" | "reviews" | "updated">;

const page = (copy: Copy): CityLocal => ({ zips: [], projects: [], reviews: [], updated: UPDATED, ...copy });

export const CITY_LOCAL_MORE: Record<string, CityLocal> = {
  // ─────────────────────────────── Oregon ───────────────────────────────
  fairview: page({
    topServices: [ROOF, GUTTERS, FENCE, SIDING],
    lead:
      "Fairview sits on the Columbia between Gresham and Troutdale, right where the cold wind comes out of the Gorge. We repair roofs, clear gutters and fix siding, fences and decks here, and we price every job in writing before we start.",
    body: [
      "Wind damage usually starts small. A shingle tab lifts, a ridge cap cracks, a fence post works loose in wet soil. After a big east wind, walk around the house and look for shingles on the ground and bare spots on the roof. You don't need a ladder for that.",
      "Ice is the other one. When freezing rain lands on gutters already full of wet needles, the weight pulls the hangers loose. Clearing them in late fall takes that weight off.",
      "If you live in a townhome or an HOA, send us the association's rules with your request. Shared walls, shared downspouts and approved paint colors all change how we plan the job.",
    ],
    localNotes: [
      {
        text: "The city's own emergency plan says Fairview has often been hit by winter storms, both directly and indirectly.",
        source: "City of Fairview emergency plan: https://fairvieworegon.gov/DocumentCenter/View/3124/Fairview-EOP-Basic-Plan?bidId=",
      },
      {
        text: "Oregon's hazard plan describes cold arctic wind blowing down the Gorge and across east Multnomah County, with ice and sleet in the worst storms.",
        source: OR_HAZARDS,
      },
      {
        text: "Re-roofing a detached house in Oregon usually doesn't need a building permit. Re-roofing a townhouse does.",
        source: `${OR_PERMITS}; ${OR_CODE}`,
      },
    ],
    pricingNote:
      "In Fairview the price depends on the height of the house, how much the wind has damaged, and whether an association has to sign off. Repairs are listed line by line, so you can do the urgent part first.",
    ctaNote: "Shingles in the yard? Call (503) 209-2023 and tell us what you see.",
    faqs: [
      {
        q: "Do you work on townhomes in Fairview?",
        a: "Yes. Tell us which parts the association takes care of and which are yours. If it has rules for contractors, send those too.",
      },
      {
        q: "What should I check after an east wind?",
        a: "Look for shingles in the yard, a gutter hanging low, and fence posts that moved. Inside, check the ceiling near the outside walls for new stains.",
      },
      {
        q: "Can you fix a fence that leans after a storm?",
        a: "Yes. A lean usually means a post broke or rotted at ground level. We replace the post and re-hang the panels, so you may not need a whole new fence.",
      },
    ],
  }),

  troutdale: page({
    topServices: [ROOF, LEAK, GUTTERS, FENCE],
    lead:
      "Troutdale is the last stop before the Gorge, and its roofs and fences take the east wind first. We handle storm repairs, gutters, moss and decks here, with a free estimate you can say no to.",
    body: [
      "The wind here has a habit. In winter it comes from the east, hits the same side of the house every time, and works on the same weak spots: ridge caps, lifted tabs, loose gutter ends and the tall side of a fence. On a Troutdale roof, that side gets a second look.",
      "Homes near the Sandy River and Beaver Creek have a different problem, which is shade. Under big maples the gutters fill with leaves in a few weeks, and moss holds on to the north slope all year.",
      "Doing the gutters and a roof check on the same visit makes sense. The ladder is already up, and you find out what the wind has started before the next storm finishes it.",
    ],
    localNotes: [
      {
        text: "Troutdale Airport is only 35 feet above sea level, at the west end of the Gorge, so the wind reaches town with nothing in the way.",
        source: NWS_ELEVATIONS,
      },
      {
        text: "The state's hazard plan says severe ice and sleet storms are not uncommon when Gorge wind blows over east Multnomah County.",
        source: OR_HAZARDS,
      },
      {
        text: "A wood fence under 7 feet doesn't need a state building permit. The city can still have rules on where it goes, so check those before you dig.",
        source: OR_PERMITS,
      },
    ],
    pricingNote:
      "Storm repairs in Troutdale are priced after we see the roof, because one lifted shingle can hide five more. You get the full list with photos and decide what to fix.",
    ctaNote: "If the wind took shingles, call (503) 209-2023 before the next rain.",
    faqs: [
      {
        q: "Which side of a Troutdale roof wears out first?",
        a: "Often the east side and the ridge, because that is where the winter wind hits. Moss is worse on the north side. We check both.",
      },
      {
        q: "Do you cover homes along the Sandy River?",
        a: "Yes, as long as we can get a truck and a ladder to the house. Tell us about steep or narrow driveways when you call.",
      },
      {
        q: "Should I put gutter guards on a house under maples?",
        a: "Maybe. Big leaves slide off a good guard, but seeds and grit still get through. We clean first, see how your gutters behave, and talk about guards after that.",
      },
      {
        q: "How fast can you look at storm damage in Troutdale?",
        a: "Call early and tell us if water is getting in. Active leaks go first, and we can often put on a temporary fix before the full repair.",
      },
    ],
  }),

  corbett: page({
    topServices: [GUTTERS, ROOF, FENCE, HANDYMAN],
    lead:
      "Corbett homes sit high, spread out and in the open, with the Gorge on one side and timber on the other. We come out for roof repair, gutter cleaning, fences, decks and the list of small jobs that piles up on a few acres.",
    body: [
      "On acreage the house is only part of it. Shops, barns and pump houses have roofs and gutters too, and they get looked at last. Put them on the same request and we price them together.",
      "A long gravel drive or a steep site is fine if we know about it. Tell us where a truck can park and whether there is power and water near the building.",
      "Fir limbs are the thing to watch. Cut back the ones that reach over the roof before winter, because they drop needles all year and scrape the shingles when the wind picks up.",
    ],
    localNotes: [
      {
        text: "Corbett sits at about 520 feet. Troutdale Airport, just down the hill, is at 35.",
        source: NWS_ELEVATIONS,
      },
      {
        text: "The state's storm records include one that left half an inch of ice in Corbett. Ice that thick brings down limbs and drags on gutters.",
        source: OR_HAZARDS,
      },
      {
        text: "A one-story shed or garage under 200 square feet and under 15 feet tall is exempt from a state building permit, as long as nobody lives in it.",
        source: OR_PERMITS,
      },
    ],
    pricingNote:
      "A Corbett estimate covers every building you list, each on its own line. Height, access and how much has piled up make the difference in price.",
    ctaNote: "Make the list, then call (503) 209-2023 and read it to us.",
    faqs: [
      {
        q: "Do you come out to Corbett for small jobs?",
        a: "Yes, but it pays to save them up. One visit for six small repairs costs less than six visits.",
      },
      {
        q: "Can you clean gutters on a shop or barn?",
        a: "Yes, if we can reach them safely. Tell us the height, the roof type and what the ground is like around the building.",
      },
      {
        q: "When should gutters be cleaned on wooded acreage?",
        a: "Once the leaves are down, usually late November, and again in spring. Add a summer cleaning if firs hang over the roof.",
      },
      {
        q: "Do I have to be there?",
        a: "No. Leave the gate open and tell us about dogs and livestock.",
      },
    ],
  }),

  "cedar-hills": page({
    topServices: [SIDING, ROT, GUTTERS, MOSS],
    lead:
      "Cedar Hills was built between 1946 and the early 1970s, so the roof, siding and trim on these houses have been through a few rounds of repair. We fix what's worn, match what's there, and work inside the Homes Association's rules.",
    body: [
      "Houses this age hide their trouble at the edges. We look at the fascia behind the gutters, the bottom course of siding, the window sills, and anywhere an old repair meets new wood.",
      "Big trees are part of why people like it here. They also keep roofs wet. Moss grows fastest on the north slope under the oldest firs, and the gutters below it fill with needles and shingle grit.",
      "When we replace boards we match the profile and the spacing, so the wall reads as one piece from the street. That matters to you, and it matters to the association.",
    ],
    localNotes: [
      {
        text: "The first homes here went up in 1946, and the last phases were finished in the early 1970s.",
        source: "Homes Association of Cedar Hills: https://cedarhillshoa.org",
      },
      {
        text: "The Homes Association asks for a permit before you change how the outside of the house looks, including the roof. Power washing, same-color touch-up paint and minor repairs don't need one.",
        source: "Cedar Hills exterior standards: https://www.cedarhillshoa.org/general-home-exterior-standards",
      },
      {
        text: "Cedar Hills isn't a city. Building permits go through Washington County, which asks for one when a fence is over 7 feet.",
        source: "Washington County fence permits: https://www.washingtoncountyor.gov/current-planning/faqs/do-i-need-permit-build-fence",
      },
    ],
    pricingNote:
      "The cost of a Cedar Hills repair depends on how far the rot has spread, and nobody can see that until a board comes off. We price what we can see and ask you before anything is added.",
    ctaNote: "Not sure if the work needs association approval? Ask us when you call (503) 209-2023.",
    faqs: [
      {
        q: "Do I need the association's approval before you clean my gutters?",
        a: "Its standards treat power washing, touch-up paint and minor repairs as routine maintenance with no permit. Changing the roof, siding or colors is different, so ask first.",
      },
      {
        q: "Is old siding worth repairing?",
        a: "Often, yes. If the damage is in a few boards, we replace those and fix what let the water in. If it runs across a whole wall, we'll say so.",
      },
      {
        q: "What do I need for the association's application?",
        a: "Usually a description of the work, the materials and the colors. Your estimate lists the work line by line, so you can attach it.",
      },
      {
        q: "Have you done rot repair near here?",
        a: "Yes. We rebuilt part of a two-story wall in Bethany where the plywood under a window had rotted. The photos are on our projects page.",
      },
    ],
  }),

  aloha: page({
    topServices: [HANDYMAN, GUTTERS, FENCE, DECKS],
    lead:
      "Most Aloha to-do lists look alike: gutters that overflow, a fence that leans, a deck that has gone gray, a door that sticks. We do all of it, and you can put the whole list on one estimate.",
    body: [
      "Start with water. Walk outside in a steady rain and watch each downspout. If one is dry while the gutter above it spills, it's plugged. If one empties beside the foundation, it needs to go somewhere else.",
      "Cedar fences fail at the ground first. One soft post makes a whole run lean. We replace the post and keep the boards that are still good.",
      "On a deck, press a screwdriver into the gray boards near the house and on the stairs. If it sinks in, that board is done. If it doesn't, a wash and stain may be all you need.",
    ],
    localNotes: [
      {
        text: "Aloha has no city hall. Washington County handles building permits, and it doesn't ask for one on a ground-level deck. It does want you to check the setback rules first.",
        source: "Washington County building FAQ: https://www.washingtoncountyor.gov/lut/building-services/building-services-faq",
      },
      {
        text: "Aloha is at about 214 feet, on the level ground west of Beaverton. Flat lots drain slowly, so it matters where your downspouts empty.",
        source: NWS_ELEVATIONS,
      },
    ],
    pricingNote: "Small Aloha jobs cost less as a group. We price each item on its own line, so you can keep or cut anything.",
    ctaNote: "Got a list? Read it to us at (503) 209-2023.",
    faqs: [
      {
        q: "Can one visit cover a fence, the gutters and a sticking door?",
        a: "Yes. That is what our handyman visits are for. Send the list and we price it together.",
      },
      {
        q: "Do you repair part of a fence or only replace it?",
        a: "Both. If most of the posts are sound, we replace the bad ones and the broken boards. When most have rotted, a new fence is usually the better value.",
      },
      {
        q: "How do I know if a downspout is plugged?",
        a: "Run a hose into the gutter. If water backs up or drips from the seams before it comes out at the bottom, it's plugged.",
      },
      {
        q: "Are you licensed to work in Aloha?",
        a: "Yes. Our Oregon license is CCB #202731, and we are bonded and insured.",
      },
    ],
  }),

  "west-linn": page({
    topServices: [DECKS, MOSS, GUTTERS, TRIM],
    lead:
      "West Linn is built on hills, so decks sit high, roofs are steep and water always has somewhere to go. We repair decks and railings, remove moss, clean gutters and fix rotted trim here.",
    body: [
      "A deck that hangs over a slope deserves a look from underneath once a year. We check where it bolts to the house, the posts, the stairs and every railing, because those are the parts that keep people safe.",
      "Tall back walls come with the hillside too. The side you never see from the driveway can be three stories up, and that is where caulk splits and trim rots for years before anyone notices.",
      "In Willamette, Bolton and Robinwood, older trees shade a lot of the roofs. Moss comes back sooner there than on an open, sunny lot, so plan to check those roofs every year.",
    ],
    localNotes: [
      {
        text: "In Oregon, a deck more than 30 inches off the ground needs a building permit, and so do its stairs. On a sloped lot it's easy to pass that height.",
        source: OR_PERMITS,
      },
      {
        text: "Downtown Portland gets about 20 of its 44 inches of rain in November, December and January. On a hill, that water needs a clear path past the house.",
        source: RAIN_DOWNTOWN,
      },
    ],
    pricingNote:
      "Height and access drive the price in West Linn more than the size of the job. We look at the slope first, then write it up line by line.",
    ctaNote: "If a railing moves when you lean on it, don't wait for spring. Call (503) 209-2023.",
    faqs: [
      {
        q: "How can I tell if my deck is safe?",
        a: "Look for rust at the bolts, soft wood where the deck meets the house, and railings that wobble. If you find any of those, stay off it and have it checked. The assessment is free.",
      },
      {
        q: "Can you reach a three-story back wall?",
        a: "Usually. Tell us about the slope and how to get around the house, so we bring the right setup.",
      },
      {
        q: "Do you rebuild decks or just repair them?",
        a: "Both. We replace boards and railings when the frame is sound, and we build new decks in wood or composite on request.",
      },
      {
        q: "Where should the water go on a steep lot?",
        a: "Into a pipe that carries it past the house. If your downspouts empty uphill of the foundation, moving them is a simple fix that prevents a big one.",
      },
    ],
  }),

  milwaukie: page({
    topServices: [MOSS, GUTTERS, TRIM, ROT],
    lead:
      "Milwaukie has big trees with older houses under them. That means full gutters, mossy roofs and trim that has been painted a few times too many. We take care of all three.",
    body: [
      "Before you cut down a tree to let sun onto the roof, check the city's rules. You may need a permit to take out the tree, but not to trim it. Trimming back what hangs over the house is often enough to slow the moss.",
      "On an older house, look behind the gutter. If the fascia board is soft, or the paint keeps bubbling in one spot, water has been getting in for a while. We replace the wood and fix the gutter that caused it.",
      "Detached garages need the same care and rarely get it. Add yours to the list and we'll check it on the same visit.",
    ],
    localNotes: [
      {
        text: "Milwaukie requires a permit to remove a tree more than 6 inches thick on private property. Pruning doesn't need one. The rule started in May 2022.",
        source: "City of Milwaukie tree permits: https://www.milwaukieoregon.gov/departments/sustainability/urban_forest/private_tree_permits.php",
      },
      {
        text: "If your address says Milwaukie but you live outside the city limits, the city's tree code doesn't apply. You're under Clackamas County's rules.",
        source: "City of Milwaukie tree permits: https://www.milwaukieoregon.gov/departments/sustainability/urban_forest/private_tree_permits.php",
      },
      {
        text: "New gutters and downspouts on a detached house don't need a state building permit.",
        source: OR_PERMITS,
      },
    ],
    pricingNote: "Older Milwaukie homes can hide soft wood behind the paint. We price what we can see and stop to ask before doing more.",
    ctaNote: "Tell us what you see from the ground and we'll take it from there: (503) 209-2023.",
    faqs: [
      {
        q: "Do I need a permit to trim branches off my roof in Milwaukie?",
        a: "Not for pruning on private property. The city's permit covers removing a tree.",
      },
      {
        q: "Why does paint keep peeling in the same place?",
        a: "Because that spot stays wet. Find the leak first, whether it's a gutter, a window or a gap in the trim, or the new paint will peel too.",
      },
      {
        q: "Is moss on a garage roof worth removing?",
        a: "Yes. It holds water there the same way it does on the house, and a garage often sits in deeper shade.",
      },
      {
        q: "Can you do the gutters and the trim repair together?",
        a: "Yes, and it makes sense, because a bad gutter is often what rotted the trim.",
      },
    ],
  }),

  gladstone: page({
    topServices: [ROT, GUTTERS, SIDING, HANDYMAN],
    lead:
      "Gladstone sits where the Clackamas River meets the Willamette. It's a small city with plenty of older homes, the kind that need steady upkeep: gutters, moss, soft trim, worn decks and a running list of small repairs.",
    body: [
      "Low ground near a river stays damp. Check the crawl space, the bottom of the siding and the fence posts, because they dry out last.",
      "Keep soil and bark dust a few inches below the siding. When they touch, the wood drinks water all winter and you don't see it until the board goes soft.",
      "If you've just bought an older place, start with the outside. A dry shell protects everything you plan to do inside.",
    ],
    localNotes: [
      {
        text: "In Oregon you can replace a window or door in the same opening on a detached house without a building permit. Cutting a bigger opening needs one.",
        source: OR_PERMITS,
      },
      {
        text: "Fixing or replacing siding is exempt too, in most cases, so a few rotted boards shouldn't mean paperwork.",
        source: OR_PERMITS,
      },
    ],
    pricingNote: "Every item on a Gladstone estimate has its own price. Do the urgent repairs now and save the rest for spring if you like.",
    ctaNote: "Not sure where to start? Call (503) 209-2023 and describe the house.",
    faqs: [
      {
        q: "What should I fix first on an older Gladstone house?",
        a: "Anything that lets water in. That means roof leaks and gutters, then siding and windows. Cosmetic work can wait.",
      },
      {
        q: "Do you fix wet crawl spaces?",
        a: "We fix what sends water there: gutters, downspouts and yard drainage. We also seal vapor barrier seams. We don't do foundation work.",
      },
      {
        q: "How close can plants be to the house?",
        a: "Leave enough room to walk behind them. Air dries the wall, and you can see a problem before it grows.",
      },
      {
        q: "Will you come out for one rotted board?",
        a: "Yes. If you have a few other small things, add them and we'll price it as one visit.",
      },
    ],
  }),

  clackamas: page({
    topServices: [HOA, GUTTERS, ROOF, HANDYMAN],
    lead:
      "Clackamas mixes houses, townhomes and businesses around the Highway 212 and Sunnyside corridors. We maintain all three, from a single leaking gutter to a yearly plan for an HOA.",
    body: [
      "For a house, the basics are gutters twice a year, a roof check before the rain and a deck wash in summer. Skip a year and the small jobs get bigger.",
      "For an HOA or a shop, the same work goes on a schedule. We've built maintenance plans for HOAs for more than 15 years.",
      "Flat commercial roofs are different. If water is still standing two days after the rain stops, a drain is clogged or there's a low spot, and it should be looked at before winter.",
    ],
    localNotes: [
      {
        text: "Clackamas is an unincorporated community, not a city. Permits and code questions go to Clackamas County.",
        source: "Clackamas County, unincorporated area",
      },
      {
        text: "Clackamas Town Center is at about 175 feet, and Mount Scott next to it tops 1,000. Rain that falls on the hill heads for the streets below.",
        source: NWS_ELEVATIONS,
      },
      {
        text: "Townhouse owners should know that Oregon wants a permit when a townhouse gets a new roof, even though a detached house usually skips it.",
        source: OR_CODE,
      },
    ],
    pricingNote: "If you have more than one building in Clackamas, we price each address on its own. That makes it easy to approve some now and some later.",
    ctaNote: "Managing a property? Call (503) 209-2023 and tell us how many buildings.",
    faqs: [
      {
        q: "Do you work with property managers in Clackamas?",
        a: "Yes. Send the list of buildings, the access rules and who approves the work.",
      },
      {
        q: "Can you set up yearly gutter cleaning for our HOA?",
        a: "Yes. We offer scheduled plans for HOAs and for single homes.",
      },
      {
        q: "Do you clean gutters on commercial buildings?",
        a: "Yes. In November 2026 we cleared a long metal-roof gutter on a commercial building in Vancouver. See the before and after under Projects.",
      },
      {
        q: "Who do I ask about a permit?",
        a: "Clackamas County's building office. Cleaning and most small repairs won't need one.",
      },
    ],
  }),

  "happy-valley": page({
    topServices: [ROOF, TRIM, GUTTERS, DECKS],
    lead:
      "Most of Happy Valley is new. The city has added about 6,150 homes since 2000, so a lot of original roofs, caulk and trim are reaching the age where they need attention at the same time.",
    body: [
      "On a house that's 15 to 25 years old, the small parts go first: caulk around windows, rubber boots around roof vents, and trim at the corners. Each one costs little to replace and a lot to ignore.",
      "Streets on Mount Scott and Scouters Mountain sit high and open. Wind gets under the shingles there, and rain drives sideways into windows and siding. After a storm, check the side that faces it.",
      "If your neighborhood has an HOA, look up its paint and roofing rules before you pick a color. Changing your mind after approval costs time.",
    ],
    localNotes: [
      {
        text: "The city's housing study counts roughly 6,150 new homes since 2000. That is about four times as many as the city had then.",
        source: "Happy Valley housing study: https://www.happyvalleyor.gov/wp-content/uploads/2025/08/EXH-A-Housing-Capacity-Analysis.pdf",
      },
      {
        text: "Happy Valley requires a permit to remove a tree with a trunk over 6 inches. Its simplest permit covers up to three trees.",
        source: "City of Happy Valley tree permits: https://www.happyvalleyor.gov/services/code-enforcement/tree-cutting-ordinance/",
      },
      {
        text: "Mount Scott reaches about 1,050 feet, one of the highest points around Portland, so homes up there feel wind the valley doesn't.",
        source: NWS_ELEVATIONS,
      },
    ],
    pricingNote: "On newer Happy Valley homes the small repairs go fastest as a group. We check the whole outside, then price the list.",
    ctaNote: "House built in the early 2000s? Book a free roof inspection at (503) 209-2023.",
    faqs: [
      {
        q: "My house is 20 years old. Does it need a new roof?",
        a: "Maybe not yet. Many asphalt roofs last 20 to 30 years here. A free inspection tells you what shape it's in and what to fix so it gets there.",
      },
      {
        q: "What is the black rubber ring on my roof?",
        a: "It's the boot that seals a vent pipe. The rubber cracks with age and sun, and it's a common leak on a house that is otherwise fine.",
      },
      {
        q: "Can I cut down a tree that drops needles in my gutters?",
        a: "You'll likely need a city permit if the trunk is over 6 inches. Trimming the branches over the roof often solves it.",
      },
      {
        q: "Can you match our HOA's approved colors?",
        a: "Yes. Give us the color name and the brand from the approved list.",
      },
    ],
  }),

  wilsonville: page({
    topServices: [HOA, GUTTERS, FENCE, SIDING],
    lead:
      "Much of Wilsonville was planned, from Charbonneau on the south side of the river to Villebois on the west edge of town. We work with the HOA rules and the street trees that come with that.",
    body: [
      "Planned neighborhoods age together. When one house on the street needs its gutters, trim or fence done, the others aren't far behind. Talk to your neighbors before you book.",
      "Street trees fill the gutters of the houses closest to them, and you can't just take one out. The practical answer is a cleaning after the leaves drop and a second one in spring.",
      "In Charbonneau, look closely at siding, decks and shared rooflines. Ask the association what it covers before you pay for a repair yourself.",
    ],
    localNotes: [
      {
        text: "Any tree 6 inches thick or more needs a city permit before it's cut down. Pruning doesn't, but topping a tree is not allowed.",
        source: "City of Wilsonville tree FAQs: https://wilsonvilleoregon.gov/planning/page/tree-faqs",
      },
      {
        text: "Villebois and Frog Pond West have their own street tree plans, which limit what can be planted there.",
        source: "City of Wilsonville trees: https://wilsonvilleoregon.gov/1233/Trees",
      },
      {
        text: "Own a townhouse? A new roof on one takes a building permit in Oregon.",
        source: OR_CODE,
      },
    ],
    pricingNote:
      "For a Wilsonville townhome, tell us which parts are shared. We list those on their own lines, so it's clear what belongs to the association.",
    ctaNote: "Have your HOA rules handy and call (503) 209-2023.",
    faqs: [
      {
        q: "Who fixes the roof on a Charbonneau townhome, me or the association?",
        a: "It depends on your documents, so check them first. If it's the association's job, have the board contact us and we'll quote it to them.",
      },
      {
        q: "Can you clean gutters for a group of houses in Villebois?",
        a: "Yes. Give us the addresses and we'll price each one on its own line.",
      },
      {
        q: "Do you pressure wash shared walkways?",
        a: "Yes. We wash patios, sidewalks and other shared outdoor spaces for HOAs.",
      },
      {
        q: "Do HOA rules cover fences here?",
        a: "Often. Get the height, style and color rules first. We build and repair cedar, privacy and picket fences.",
      },
    ],
  }),

  boring: page({
    topServices: [GUTTERS, MOSS, ROOF, FENCE],
    lead:
      "Boring is country property: longer roofs, bigger trees, more buildings. It also gets a lot more rain than Portland. We clean gutters, remove moss, repair roofs and fix fences and outbuildings out here.",
    body: [
      "More rain means the gutters and downspouts have to be right, not just clean. On a long shop roof, one plugged outlet can put hundreds of gallons beside the footing in a single storm.",
      "Fence lines on acreage fail one post at a time. Walk yours in spring, push on each post, and mark the ones that move. We can replace those and leave the rest.",
      "Moss loves a north-facing roof with firs behind it. Take it off by hand, treat it, and cut back the limbs so the roof can dry.",
    ],
    localNotes: [
      {
        text: "Boring averages about 54 inches of rain a year. Gresham, a few miles north, gets about 45.",
        source: "Wikipedia, Boring climate: https://en.wikipedia.org/wiki/Boring,_Oregon",
      },
      {
        text: "The land runs from about 550 to 755 feet. Nights are colder up here, so ice stays in a full gutter longer.",
        source: "Wikipedia, Boring topography: https://en.wikipedia.org/wiki/Boring,_Oregon",
      },
    ],
    pricingNote: "Estimates for Boring properties list the house, the shop and the fence separately. Roof height and ground conditions matter most.",
    ctaNote: "Call (503) 209-2023 and tell us how many buildings you have.",
    faqs: [
      {
        q: "Do you clean gutters on pole barns?",
        a: "Yes, if there is firm, level ground for a ladder. Tell us how high the eave is.",
      },
      {
        q: "How many times a year should I clean gutters under firs?",
        a: "Three is a good start: late fall, late winter and early summer. Needles never stop. They just slow down.",
      },
      {
        q: "Can you fix a few rotted fence posts without replacing the fence?",
        a: "Yes. We pull the bad posts, set new ones and re-hang the rails.",
      },
      {
        q: "Will you look at the shop roof too?",
        a: "Yes. List every building and we'll inspect them in one trip.",
      },
    ],
  }),

  sandy: page({
    topServices: [ROOF, GUTTERS, DECKS, MOSS],
    lead:
      "Sandy sits up toward Mount Hood, where a cold storm can bring snow while Portland only gets rain. Roofs, gutters and decks here carry weight that houses in the valley rarely do.",
    body: [
      "Snow and ice do two things to a house. They add weight to anything hanging off it, like gutters and patio covers, and they melt slowly into any gap. Tight gutter hangers and sound flashing are the best preparation.",
      "Check the attic after a snowy week. A wet patch near the eaves can mean ice held water under the shingles, and it may look fine again once it dries.",
      "Clear a snowy deck with a plastic shovel, along the boards and not across them. Skip the rock salt, which is hard on wood and fasteners.",
    ],
    localNotes: [
      {
        text: "The city lists its elevation at 750 to more than 1,000 feet, on the foothills of the Cascades.",
        source: "City of Sandy: https://www.ci.sandy.or.us/community/page/general-information-about-sandy",
      },
      {
        text: "The city also says Mount Hood shelters it from the wind and ice storms that hit the Gorge. What it does get is a lot of winter rain.",
        source: "City of Sandy: https://www.ci.sandy.or.us/community/page/general-information-about-sandy",
      },
      {
        text: "A patio cover up to 200 square feet can often go up without a state building permit if it stays 3 feet from the property line. Ask about snow load before you buy one.",
        source: OR_PERMITS,
      },
    ],
    pricingNote:
      "Winter work in Sandy depends on safe access. If the roof is icy, the estimate says what can be done now and what should wait.",
    ctaNote: "Get your gutters done before the first hard freeze: (503) 209-2023.",
    faqs: [
      {
        q: "When should Sandy homes get their gutters cleaned?",
        a: "Aim for mid-November, before the first hard freeze. A full gutter that freezes is heavy enough to pull loose.",
      },
      {
        q: "Should I knock the snow off my roof?",
        a: "Don't climb up. A roof rake used from the ground can clear the edge. If you're worried about the weight, call and describe what you see.",
      },
      {
        q: "Do you repair gutters that ice pulled down?",
        a: "Yes. We re-hang them with new fasteners and check the board behind them for rot.",
      },
      {
        q: "Will you drive to Sandy for one job?",
        a: "Yes. Sandy is in our service area, and most repairs are booked within 2 to 3 days.",
      },
    ],
  }),

  estacada: page({
    topServices: [MOSS, LEAK, GUTTERS, DECKS],
    lead:
      "Estacada gets about 58 inches of rain in a normal year, close to a third more than downtown Portland. Add timber on every side and you get mossy roofs and full gutters. We take care of both.",
    body: [
      "In that much rain, small gaps matter. A split vent boot or a loose piece of flashing that might never show in a dry town will leak here by December.",
      "Needles and alder leaves come down in waves. Clean the gutters after the leaves drop, then again when the storms ease off in spring.",
      "If your place backs up to the woods, keep the roof and gutters clear in summer too. Dry needles in a gutter catch easily if embers blow in from a wildfire.",
    ],
    localNotes: [
      {
        text: "The 30-year average here is 57.8 inches of rain a year. Downtown Portland's is about 44.",
        source: `NOAA averages for Estacada, on Wikipedia: https://en.wikipedia.org/wiki/Estacada,_Oregon; ${RAIN_DOWNTOWN}`,
      },
      {
        text: "Wildfire planners tell homeowners near the woods to keep roofs and gutters clear of anything that burns.",
        source: "Multnomah County wildfire plan: https://multco.us/file/nhmp_final_draft_-_section_3.6_-_wildfire_and_wildfire_smoke/download",
      },
    ],
    pricingNote: "An Estacada estimate separates cleaning from repairs. That way you can get the water moving now and plan the rest.",
    ctaNote: "Roof leaking in a long storm? Call (503) 209-2023 first thing in the morning.",
    faqs: [
      {
        q: "How often does a roof need moss work in Estacada?",
        a: "Look every year. A shaded roof may need it yearly, while one in the sun can go longer. If moss returns within 6 months of our treatment, we re-treat it free.",
      },
      {
        q: "Do you work outside the city limits?",
        a: "Ask us. Give us the address and the road conditions, and we'll tell you the same day.",
      },
      {
        q: "Can you work in the rain?",
        a: "Some of it. Gutters can be cleaned and leaks can be found in the rain. Painting and staining need a dry stretch.",
      },
      {
        q: "What helps a roof dry faster?",
        a: "Sun and air. Cut back the branches above it and keep the valleys clear, so water runs off and doesn't sit.",
      },
    ],
  }),

  "multnomah-county": page({
    topServices: [ROOF, GUTTERS, MOSS, ROT],
    lead:
      "Multnomah County runs from the wet West Hills to the windy mouth of the Gorge, with a lot of old houses in between. We work across all of it: Portland, Gresham, Troutdale, Fairview, Wood Village and Corbett.",
    body: [
      "The west side is the wet side. Shaded roofs in the hills grow moss all year, and with those driveways, access is the first thing we ask about.",
      "The middle of the county has the older houses, many with wood siding, wood windows and a few layers of paint. Rot there usually starts at a gutter or a sill.",
      "The east side gets the wind. From Gresham out, we look harder at ridge caps, fences and anything that can rattle.",
    ],
    localNotes: [
      {
        text: "Downtown Portland averages 44 inches of rain a year and the airport 37. Two roofs in the same county can age quite differently.",
        source: `${RAIN_DOWNTOWN}; ${RAIN_AIRPORT}`,
      },
      {
        text: "The county tells residents to trim branches away from the house before a windstorm, and to take out dead ones.",
        source: "Multnomah County windstorm advice: https://multco.us/info/wind-storms-and-tornadoes",
      },
    ],
    pricingNote:
      "Access changes the price more than anything else across the county, whether it's a steep driveway, a tight city lot or a windy roof. We look first and then quote.",
    ctaNote: "Tell us the city and the problem: (503) 209-2023.",
    faqs: [
      {
        q: "Which parts of Multnomah County do you cover?",
        a: "Portland, Gresham, Troutdale, Fairview, Wood Village and Corbett. Most have their own page with local notes.",
      },
      {
        q: "Do you work on older homes in the county?",
        a: "Yes. We repair dry rot, siding, trim, gutters and decks, and we match what's already there as closely as we can.",
      },
      {
        q: "Is there one number for the whole county?",
        a: "Yes. Call (503) 209-2023.",
      },
      {
        q: "Can one estimate cover rentals in different cities?",
        a: "Yes. List the addresses and we'll price each one separately.",
      },
    ],
  }),

  // ───────────────────────────── Washington ─────────────────────────────
  felida: page({
    topServices: [ROT, SIDING, GUTTERS, DECKS],
    lead:
      "Felida has big yards, tall firs and plenty of sheds and fences to keep up. We rebuilt a rotted shed wall here in August 2026, and we do roofs, gutters, decks and siding too.",
    body: [
      "That shed shows how rot works. The trim at the bottom corner looked tired. With it off, the wood behind it was gone. We opened the wall, put in new sheathing and siding, and closed it up.",
      "Look at the lowest foot of every wall on your property: house, garage, shed. Splash from the ground and wet leaves do much of their damage there.",
      "Firs drop needles in every month of the year. If your gutters sit under them, plan on three cleanings a year, not two.",
    ],
    localNotes: [
      {
        text: "Felida is outside Vancouver's city limits, so Clark County handles permits. The county requires one for a new roof.",
        source: CLARK_ROOFING,
      },
      {
        text: "A fence up to 7 feet doesn't need a county permit and can go right up to your side of the property line.",
        source: CLARK_FAQ,
      },
      {
        text: "From October through December, the city's free leaf coupon works for county residents too, not just people in Vancouver.",
        source: LEAF_COUPON,
      },
    ],
    pricingNote: "Sheds, fences and the house can all go on one Felida estimate, each with its own price.",
    ctaNote: "Press on the trim at the bottom corners of the house. If it gives, call (360) 772-0224.",
    faqs: [
      {
        q: "Where can I see the Felida job?",
        a: "On our projects page. There are four photos, from the rotted corner to the new siding.",
      },
      {
        q: "Is a rotted shed worth repairing?",
        a: "If the roof and frame are sound, usually yes. If they aren't, we'll tell you a new one makes more sense.",
      },
      {
        q: "Do I need a permit for a new roof in Felida?",
        a: "Yes. Clark County requires a re-roofing permit. If you only need a repair or a cleaning, ask us first.",
      },
      {
        q: "Are you licensed in Washington?",
        a: "Yes. Our Washington contractor number is ALLARAM926JB, and we are bonded and insured.",
      },
    ],
  }),

  "salmon-creek": page({
    topServices: [DECKS, FENCE, GUTTERS, ROOF],
    lead:
      "Salmon Creek has a lot of subdivisions with greenways and tall trees between them. Roofs, fences and decks on the same street tend to wear out together. We repair, clean and replace them, and we'll tell you when the county wants a permit.",
    body: [
      "Homes that back onto the creek or a greenway stay shady and damp on that side. Check the back fence and the rear gutters first, since that is where leaves and moss collect.",
      "A deck that came with the house is often small, low and held down with nails. Popped nails and cupped boards are the usual complaints. We can re-fasten it, replace boards or build something bigger.",
      "If you share a fence with a neighbor or an association, sort out who owns it before you ask for a quote.",
    ],
    localNotes: [
      {
        text: "Clark County wants a permit for almost every deck. One exception is a freestanding platform 30 inches high or less that doesn't touch the house.",
        source: CLARK_FAQ,
      },
      {
        text: "New siding and new roofing both need a county permit here.",
        source: CLARK_ROOFING,
      },
      {
        text: "The nearest long-term weather station, at Pearson Field, averages about 37 inches of rain a year.",
        source: RAIN_VANCOUVER,
      },
    ],
    pricingNote:
      "Decks and fences in Salmon Creek are priced by length and condition, roofs and gutters by height and access. If the job needs a county permit, we say so up front.",
    ctaNote: "Not sure if your deck needs a permit? Call (360) 772-0224 and ask.",
    faqs: [
      {
        q: "Can you replace deck boards without rebuilding the deck?",
        a: "Yes, if the frame underneath is sound. We check that first, then replace the boards that have cupped, split or gone soft.",
      },
      {
        q: "Do you also cover Hazel Dell?",
        a: "Yes. We replaced deck boards there in September 2026. Use the same number, (360) 772-0224.",
      },
      {
        q: "Why do my gutters only overflow at the back?",
        a: "That side probably gets the most shade and debris, and it may have just one downspout. We clear it, test it, and tell you if it needs a second outlet.",
      },
      {
        q: "Can you replace a fence along a greenway?",
        a: "Yes. Check with your HOA first, since many have rules on height and style facing a path.",
      },
    ],
  }),

  hockinson: page({
    topServices: [GUTTERS, ROOF, HANDYMAN, FENCE],
    lead:
      "Hockinson is acreage, shops and long driveways, with firs around most of it. We look after the whole property: the house, the barn, the fence and the gutters nobody can see from the road.",
    body: [
      "Put every building on the list. A shop with no working gutters sheds its whole roof onto one strip of ground, and that is how doors stick and slabs get wet.",
      "Long downspout runs plug at the far end, where you can't see it. If yours go underground, flush them each fall and check that water comes out where it should.",
      "Branches are hard on roofs out here. Cut back anything within reach of the shingles before the fall wind.",
    ],
    localNotes: [
      {
        text: "Hockinson sits at about 305 feet, roughly 250 feet above downtown Vancouver, so it runs a little cooler in winter.",
        source: NWS_ELEVATIONS,
      },
      {
        text: "The county's guide says re-roofing takes a permit on all buildings, so plan for one on the shop as well as the house.",
        source: CLARK_GUIDE,
      },
      {
        text: "Fences of 7 feet or less don't need one.",
        source: CLARK_FAQ,
      },
    ],
    pricingNote: "We price Hockinson jobs building by building. Height, roof type and access set the number.",
    ctaNote: "Count the buildings, then call (360) 772-0224.",
    faqs: [
      {
        q: "Do you work on barns and shops?",
        a: "Yes. We do roof repairs, gutters, doors, siding and rot. Tell us the size and the height.",
      },
      {
        q: "Can you get a truck down a long gravel drive?",
        a: "Almost always. Mention gates, low branches and soft ground when you call.",
      },
      {
        q: "What does gutter cleaning on a rural property include?",
        a: "The gutters, every downspout flushed, and a look at the hangers and seams on each building you list.",
      },
      {
        q: "How do I keep moss off a shop roof?",
        a: "Keep limbs back, clear the needles and look at the shady side every year. Moss is easy to remove when there isn't much of it.",
      },
    ],
  }),

  washougal: page({
    topServices: [ROOF, FENCE, LEAK, GUTTERS],
    lead:
      "Washougal is where the Gorge begins on the Washington side, so wind is part of the job. We repair roofs, fences, gutters and decks here and put them back so they stay put.",
    body: [
      "Wind finds whatever is loose. A gutter end that rattles in October can be on the lawn by January. Extra hangers and tight flashing are cheap insurance.",
      "Fences last longer with deeper posts and small gaps between the boards, so some of the wind passes through. A solid 6-foot wall of cedar works like a sail.",
      "Homes up the hill see more wind, and homes by the river see more damp. Tell us which one you are and we'll know what to look for.",
    ],
    localNotes: [
      {
        text: "In December 2022 a Weather Service wind advisory that named Washougal called for gusts of 40 to 55 mph, strongest in the hills and near the Gorge.",
        source: "National Weather Service Portland, wind advisory of December 22, 2022",
      },
      {
        text: "Downtown Washougal is only about 65 feet above sea level, but the hills behind it climb fast.",
        source: NWS_ELEVATIONS,
      },
      {
        text: "After a big storm, look up any roofer's Washington registration before you sign. The state's site shows the bond and insurance.",
        source: WA_VERIFY,
      },
    ],
    pricingNote: "After a storm we price Washougal repairs in two parts: what stops the water now, and what fixes it for good.",
    ctaNote: "Something rattling? Call (360) 772-0224 before the next east wind.",
    faqs: [
      {
        q: "What do I do if shingles blow off at night?",
        a: "Stay off the roof. Put a bucket under any drip, take photos from the ground and call us in the morning.",
      },
      {
        q: "How do I pick a fence that survives the wind?",
        a: "Look for deep posts, sturdy rails and some space between the boards. We install and repair cedar, privacy and picket fences.",
      },
      {
        q: "Does insurance cover wind damage?",
        a: "Many policies do. Call your agent, and use our inspection photos and itemized estimate for the claim.",
      },
      {
        q: "Do you work up Washougal River Road?",
        a: "Yes, if the drive is safe for a truck. Tell us the address when you call.",
      },
    ],
  }),

  "la-center": page({
    topServices: [GUTTERS, HANDYMAN, DECKS, FENCE],
    lead:
      "La Center is small, hilly and growing, with new streets next to old farmhouses. We handle gutters, roofs, decks, fences and the odd jobs that come with either one.",
    body: [
      "New houses need care too. Roofing grit and building scraps collect in the gutters during the first year, so have them cleaned once before the second winter.",
      "On the older places, start at the porch. Posts, steps and railings sit in the weather and rot from the bottom up. We replace the bad parts and keep the look.",
      "The ground slopes here, so watch where the downspouts empty. Water that runs toward the house in January ends up in the crawl space.",
    ],
    localNotes: [
      {
        text: "La Center is at about 110 feet, on a hill above the East Fork of the Lewis River.",
        source: NWS_ELEVATIONS,
      },
      {
        text: "You can drop off leaves free from October through December. The coupon is on the City of Vancouver's site, and it's good for the whole county.",
        source: LEAF_COUPON,
      },
      {
        text: "Outside the city limits, Clark County issues the permits. It asks for one when you replace a roof.",
        source: CLARK_GUIDE,
      },
    ],
    pricingNote: "New house or old farmhouse, a La Center estimate is free and comes back within 1 business day. Each repair has its own line.",
    ctaNote: "Give us the list at (360) 772-0224.",
    faqs: [
      {
        q: "Is La Center too far north for you?",
        a: "No. We cover Clark County and go on to Woodland, Kalama, Kelso and Longview.",
      },
      {
        q: "Can you replace a rotted porch post without taking the porch down?",
        a: "Usually. The roof gets temporary supports while the post is changed. Then we fix whatever was rotting it.",
      },
      {
        q: "What should a new homeowner check first?",
        a: "The gutters, the downspouts and the caulk around the windows. They're quick to check and they protect everything else.",
      },
      {
        q: "Do you build fences for animals?",
        a: "Yes. We work on hog wire, cedar and privacy fences, including the gates.",
      },
    ],
  }),

  woodland: page({
    topServices: [DRAINAGE, GUTTERS, ROOF, HANDYMAN],
    lead:
      "Woodland sits low beside the Lewis River, with farms on one side and hills on the other. Standing water is the thing to plan for, so we start with gutters, downspouts and drainage.",
    body: [
      "On flat ground, a downspout that stops at the foundation isn't finished. Carry the water several feet out, or into a drain that really leads somewhere.",
      "If your crawl space smells musty in winter, look outside first. Full gutters and low spots along the wall are common causes.",
      "Up in the hills it's shade and needles. Down by the freeway it's wind and road grit. Either way it ends up in your gutters.",
    ],
    localNotes: [
      {
        text: "The Weather Service lists Woodland at just 25 feet above sea level. Water here has to be told where to go.",
        source: NWS_ELEVATIONS,
      },
      {
        text: "Cowlitz County's plan puts rainfall in the river valleys at 50 to 60 inches a year. Vancouver's station averages about 37.",
        source: `${COWLITZ_PLAN}; ${RAIN_VANCOUVER}`,
      },
    ],
    pricingNote:
      "Drainage work in Woodland is priced after a visit, because the fix might be as small as moving a splash block or as big as a new drain.",
    ctaNote: "Take a walk in the next heavy rain and see where the water sits. Then call (360) 772-0224.",
    faqs: [
      {
        q: "Do you install French drains in Woodland?",
        a: "Yes. We also install pumps and reroute downspouts. We look at the yard first to see which one you need.",
      },
      {
        q: "How far should a downspout run from the house?",
        a: "Far enough that the water can't run back. On a flat lot that can mean a buried pipe.",
      },
      {
        q: "Do you do septic or foundation work?",
        a: "No. If that turns out to be the problem, we'll tell you.",
      },
      {
        q: "Is Woodland in Clark or Cowlitz County?",
        a: "Mostly Cowlitz, with a small part in Clark. Tell us your address, because the permit rules depend on it.",
      },
    ],
  }),

  kalama: page({
    topServices: [DECKS, GUTTERS, SIDING, ROOF],
    lead:
      "Kalama climbs straight up from the Columbia, so plenty of homes have a view, a slope and a deck that works hard. We repair decks, roofs, gutters and siding on hillside lots.",
    body: [
      "The side with the view gets the weather. Rain blows in off the river, so the windows, trim and deck on that side wear out first. Stain and caulk there more often than on the rest of the house.",
      "Steep lots make ladders tricky. Tell us about retaining walls, stairs and where a truck can stop, and we'll plan the setup before we arrive.",
      "Water runs fast on a hill. Keep the gutters clear and pipe the downspouts past the slope, so the runoff doesn't cut under a path or a wall.",
    ],
    localNotes: [
      {
        text: "The Weather Service lists Kalama at 210 feet, while the riverfront sits not far above the Columbia.",
        source: NWS_ELEVATIONS,
      },
      {
        text: "The county's plan says rainfall climbs from the river valleys to more than 90 inches a year in the foothills to the east.",
        source: COWLITZ_PLAN,
      },
    ],
    pricingNote: "Slope and deck height set the price in Kalama. We check both in person and write it up within 1 business day.",
    ctaNote: "If the deck bounces when you walk on it, call (360) 772-0224.",
    faqs: [
      {
        q: "How often should I stain a deck that faces the river?",
        a: "Check it every spring. If water soaks in and doesn't bead, it's time. Sunny, windy decks need it sooner than shaded ones.",
      },
      {
        q: "Can you fix a deck on a steep slope?",
        a: "Yes. We look at the posts and what they stand on first, since that is what carries it.",
      },
      {
        q: "Will you come to Kalama just for gutters?",
        a: "Yes. If you have other small repairs, add them and get more out of the trip.",
      },
      {
        q: "What number do I call from Cowlitz County?",
        a: "Call (360) 772-0224, the same line as Vancouver.",
      },
    ],
  }),

  longview: page({
    topServices: [GUTTERS, SIDING, ROOF, TRIM],
    lead:
      "Longview has wide streets, big old trees and a lot of houses that have stood for generations. We keep them dry: roofs, gutters, siding, trim and decks.",
    body: [
      "The street trees are a gift in July and a problem in November. One big maple can fill a gutter in a weekend, so wait until the last leaves are down and clean once, properly.",
      "Older homes often have wood siding and wide eaves. Both last if they stay painted and dry. We look for soft spots under the windows and along the bottom edge before they spread.",
      "Flat ground drains slowly. If water stands in the yard a day after the rain, check that your downspouts aren't feeding it.",
    ],
    localNotes: [
      {
        text: "The city puts its average rainfall at 45 inches a year, about 8 more than Vancouver's weather station.",
        source: `${LONGVIEW_CITY}; ${RAIN_VANCOUVER}`,
      },
      {
        text: "Longview is only about 20 feet above sea level, so gutters and downspouts do a lot of the drainage work.",
        source: LONGVIEW_CITY,
      },
    ],
    pricingNote: "On an older Longview house we price repairs by the piece and tell you which ones can wait a year.",
    ctaNote: "Call (360) 772-0224 and tell us the age of the house.",
    faqs: [
      {
        q: "Is old wood siding worth keeping?",
        a: "Often, if it's dry. We replace the boards that have gone soft and match the rest.",
      },
      {
        q: "When should I clean gutters under street trees?",
        a: "Right after the last leaves fall, usually late November, and again in spring once the seeds are down.",
      },
      {
        q: "Do you drive up to Longview?",
        a: "Yes. Longview and Kelso are both in our service area.",
      },
      {
        q: "How can I check your license?",
        a: "Search ALLARAM926JB on the Washington L&I site. It shows our registration, bond and insurance.",
      },
    ],
  }),

  kelso: page({
    topServices: [GUTTERS, HANDYMAN, ROOF, ROT],
    lead:
      "Kelso runs from the Cowlitz River up into the hills, and the houses change with it. We clean and repair gutters, roofs, siding, porches and fences at both ends of town.",
    body: [
      "Near the river, watch the crawl space and the lowest boards. Up the hill, watch the roof and the trees over it.",
      "Porches take a beating in a wet town. Press your thumb on the post bases and the ends of the stair treads. Soft wood there is a small repair now and a rebuild later.",
      "For a rental, one yearly visit for gutters, roof and small repairs is easier than answering the phone in a storm. We can work from your list, and you don't have to be there.",
    ],
    localNotes: [
      {
        text: "The Weather Service lists Kelso at 80 feet, but homes in the hills sit well above that.",
        source: NWS_ELEVATIONS,
      },
      {
        text: "Along the Cowlitz and the Columbia, the county's plan expects 50 to 60 inches of rain in a year.",
        source: COWLITZ_PLAN,
      },
      {
        text: "Washington contractors have to register with the state, post a bond and carry insurance. You can check anyone in a minute.",
        source: WA_VERIFY,
      },
    ],
    pricingNote: "Ask us to put the safety items first on a Kelso estimate: steps, railings, leaks. The rest can follow.",
    ctaNote: "Soft step or loose railing? Call (360) 772-0224.",
    faqs: [
      {
        q: "Do you work on rentals in Kelso?",
        a: "Yes. Send the address, the list and how to reach the tenant.",
      },
      {
        q: "Can you repair a porch without replacing it?",
        a: "Usually. We replace the posts, treads and boards that have gone soft, and fix what keeps them wet.",
      },
      {
        q: "How soon can you get to Kelso?",
        a: "We answer the same day, and most repairs are booked within 2 to 3 days.",
      },
      {
        q: "Do you haul away what you tear out?",
        a: "Yes. Cleanup is part of the job.",
      },
    ],
  }),

  "clark-county": page({
    topServices: [GUTTERS, ROOF, MOSS, HANDYMAN],
    lead:
      "All Around Maintenance has looked after Clark County homes since 1999, from Vancouver and Camas to Ridgefield, La Center and Hockinson. One call covers roofs, gutters, decks, siding and small repairs.",
    body: [
      "The county has river flats, suburbs, hill towns and timber. What your house needs depends on which one you live in, so each town below has its own page with local notes.",
      "A simple yearly plan works almost everywhere: gutters after the leaves drop, a roof check before the rain sets in, gutters again in spring, and decks and paint in summer.",
      "Rules change at the city limits. Vancouver, Camas, Battle Ground and the other cities run their own permits. Everywhere else it's the county.",
    ],
    localNotes: [
      {
        text: "Clark County requires a permit for every re-roof. It doesn't require one for a fence of 7 feet or less.",
        source: `${CLARK_GUIDE}; ${CLARK_FAQ}`,
      },
      {
        text: "The weather station in Vancouver averages about 37 inches of rain a year, and most of it falls between October and March.",
        source: RAIN_VANCOUVER,
      },
      {
        text: "City and county residents can drop off leaves free from October 1 through December 31 with Vancouver's coupon.",
        source: LEAF_COUPON,
      },
    ],
    pricingNote: "Estimates are free anywhere in the county. The price depends on height, access and what we find, and you see it before we start.",
    ctaNote: "Tell us your town and what's wrong: (360) 772-0224.",
    faqs: [
      {
        q: "Which Clark County towns do you serve?",
        a: "Vancouver, Camas, Washougal, Battle Ground, Ridgefield, La Center, Salmon Creek, Felida and Hockinson, and the rural areas between them.",
      },
      {
        q: "Do I need a permit for a new roof in Clark County?",
        a: "Outside the cities, yes. Inside a city, check with that city. We'll tell you what applies to your address.",
      },
      {
        q: "Do you have photos of jobs in Clark County?",
        a: "Yes. Our projects page shows a gutter cleaning in Vancouver, deck boards in Hazel Dell and a shed repair in Felida, all from 2026.",
      },
    ],
  }),
};
