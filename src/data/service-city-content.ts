/**
 * Hand-written copy for the service-in-city pages. No entry here, no page.
 *
 * Every line traces to the main service page, src/lib/business-facts.ts, a real job in
 * src/data/projects.ts, or a public source linked on the page. Nothing here is a template
 * with the city name swapped in; write new copy for each new page.
 */
import { FACTS, changeOrderText } from "@/lib/business-facts";
import { LICENSES } from "@/lib/constants";

export type LocalBlock = {
  heading: string;
  text: string;
  link?: { label: string; href: string };
};

export type ServiceCityContent = {
  /** First line of the H1, without the place. */
  heading: string;
  /** Second line of the H1. Ads can swap it with ?area= (see ad-areas.ts). */
  place: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  proof: { projectSlug: string; caption: string };
  coversHeading: string;
  covers: string[];
  localHeading: string;
  local: LocalBlock[];
  jobsHeading: string;
  jobsIntro: string;
  price: { heading: string; text: string };
  /** City slugs from cities.ts this page also covers. Used for links both ways. */
  alsoCovers: string[];
  /** Neighborhoods without a page of their own. */
  neighborhoods: string[];
  relatedServices: string[];
  faqHeading: string;
  faqs: { question: string; answer: string }[];
  cta: { heading: string; text: string };
  updated: string;
};

const CLARK = ["felida", "salmon-creek", "camas", "washougal", "battle-ground", "hockinson", "ridgefield", "la-center", "clark-county"];

export const SERVICE_CITY_CONTENT: Record<string, ServiceCityContent> = {
  "gutter-cleaning-vancouver-wa": {
    heading: "Gutter Cleaning",
    place: "in Vancouver, WA",
    metaTitle: "Gutter Cleaning in Vancouver, WA | All Around Maintenance",
    metaDescription:
      "Gutter cleaning in Vancouver and Clark County, WA. Needles cleared, downspouts flushed, leaks checked. Free itemized estimate. Call (360) 772-0224.",
    lead: "We clear out the needles and leaves, flush every downspout, and check for leaks, sagging runs and loose hangers. The estimate is free, and you see the price before we start.",
    proof: {
      projectSlug: "commercial-gutter-cleaning-vancouver-wa",
      caption: "Same gutter, before and after. Vancouver, WA, November 2026.",
    },
    coversHeading: "What the visit covers",
    covers: [
      "Leaves, needles and sludge cleared out of the gutters",
      "Every downspout flushed, so we know it drains",
      "A check for leaks, sagging sections and loose fasteners",
      "Gutter guards checked, if you have them",
      "A price for any repair we find. You decide if we do it",
    ],
    localHeading: "What Vancouver gutters are up against",
    local: [
      {
        heading: "Needles, all year",
        text: "Fir and cedar drop needles in every season. They wash down and pack into the downspout elbows, so a gutter can look empty from the ground and still spill over. That is why we flush the downspouts and don't stop at scooping.",
      },
      {
        heading: "A long wet season",
        text: "The weather station at Pearson Field averages about 37 inches of rain a year, and most of it falls from October through March. That is when a clog turns into a wet wall or a puddle at the foundation.",
        link: { label: "NOAA rain averages, 1991 to 2020", href: "https://www.weather.gov/media/pqr/climate/2020Normals/Vancouver.pdf" },
      },
      {
        heading: "Shared downspouts",
        text: "In townhome rows around Fisher's Landing and Cascade Park, two homes often drain through one downspout. One clog can stain both walls. If your HOA has rules for contractors, send them with your request.",
      },
      {
        heading: "Raking your own leaves?",
        text: "From October 1 through December 31, Vancouver and Clark County residents can drop off leaves for free with the city's coupon. Keep them out of the street. They block the storm drains.",
        link: { label: "City of Vancouver leaf coupon", href: "https://www.cityofvancouver.us/services/garbage-recycling/fall-leaf-disposal-coupon/" },
      },
    ],
    jobsHeading: "The job in those photos",
    jobsIntro: "A commercial building in Vancouver, cleaned in November 2026. Our photos, not stock.",
    price: {
      heading: "What it costs",
      text: `It depends on the size and height of the building, how much is in the gutters, how easy they are to reach, and whether anything needs repair. Tell us about your place and you'll have a free, itemized estimate within ${FACTS.estimateTurnaround}.`,
    },
    alsoCovers: CLARK,
    neighborhoods: ["Hazel Dell", "Fisher's Landing", "Cascade Park", "Orchards", "Minnehaha"],
    relatedServices: ["gutter-repair-portland", "gutter-replacement", "moss-removal-portland", "roof-inspection-cleaning-repair", "dry-rot-repair"],
    faqHeading: "Questions about gutter cleaning",
    faqs: [
      {
        question: "How often should gutters be cleaned in Vancouver, WA?",
        answer: "At least twice a year: in late fall, once most of the leaves are down, and again in spring. If fir or cedar hangs over the roof, plan on one more.",
      },
      {
        question: "Do you clean gutters on shops and commercial buildings?",
        answer: "Yes. The photos on this page are from a commercial metal roof in Vancouver that we cleaned in November 2026. Tell us the height and roof type and we'll price it.",
      },
      {
        question: "Do I need to be home?",
        answer: "No. Once we agree on the work, we can clean the gutters without you there.",
      },
      {
        question: "What if you find a leak or a rotted board?",
        answer: `We show you and give you a price. ${changeOrderText()}`,
      },
      {
        question: "How soon can you come?",
        answer: `We respond ${FACTS.responseTime}, and most jobs are booked within ${FACTS.schedulingWindow}. If water is coming over the edge right now, call and say so.`,
      },
      {
        question: "Do you cover Felida, Salmon Creek and Camas?",
        answer: "Yes. We work across Clark County, from Hazel Dell and Orchards to Camas, Washougal and Battle Ground.",
      },
    ],
    cta: {
      heading: "Water coming over the edge?",
      text: `Call and tell us what you see. We respond ${FACTS.responseTime}.`,
    },
    updated: "2026-12-23",
  },

  "handyman-vancouver-wa": {
    heading: "Handyman",
    place: "in Vancouver, WA",
    metaTitle: "Handyman in Vancouver, WA | All Around Maintenance",
    metaDescription:
      "Licensed handyman in Vancouver, WA: doors, drywall, rotted trim, deck boards and fences. One price for the whole list, up front. Call (360) 772-0224.",
    lead: "A door that sticks. A hole in the drywall. Rotted trim, loose deck boards, a leaning fence. Give us the whole list and we price it together, so you know the total before we start.",
    proof: {
      projectSlug: "shed-dry-rot-siding-repair-felida-wa",
      caption: "Rotted shed wall, opened up and rebuilt. Felida, August 2026.",
    },
    coversHeading: "What we fix",
    covers: [
      "Doors, door frames, latches and locks",
      "Drywall holes and water-stained patches",
      "Rotted trim, siding and shed walls",
      "Deck boards, railings and steps",
      "Fences and gates",
      "TV and shelf mounting",
      "Windows, doors and cabinets",
    ],
    localHeading: "Good to know before you hire anyone here",
    local: [
      {
        heading: "Look up the license first",
        text: `Washington makes contractors register with the state, post a bond and carry liability insurance. You can check anyone in a minute on the state's site. Our number is ${LICENSES.washington}.`,
        link: { label: "Check a contractor with Washington L&I", href: "https://secure.lni.wa.gov/verify/" },
      },
      {
        heading: "Save up the small stuff",
        text: "One visit for five small repairs costs less than five visits. Walk around the house, write it all down, and send us the list. We bring the tools and materials and clean up after.",
      },
      {
        heading: "Homes from the 1980s",
        text: "Half the homes in Vancouver went up before 1987, going by Census numbers. At that age, look low and look wet: trim near the ground, deck boards, the bottom of the shed. That is where we find rot.",
      },
    ],
    jobsHeading: "Two recent jobs around Vancouver",
    jobsIntro: "One in Felida, one in Hazel Dell, both in late summer 2026. Our photos, not stock.",
    price: {
      heading: "What it costs",
      text: `It depends on the list. You get one up-front price for all of it within ${FACTS.estimateTurnaround}, with each item on its own line, so you can drop anything you don't want.`,
    },
    alsoCovers: CLARK,
    neighborhoods: ["Hazel Dell", "Fisher's Landing", "Cascade Park", "Orchards", "Minnehaha"],
    relatedServices: ["drywall-installation", "dry-rot-repair", "deck-cleaning-deck-repair-deck-restoration", "fence-repair-portland", "siding-repair-portland"],
    faqHeading: "Questions about hiring a handyman",
    faqs: [
      {
        question: "Is the job too small?",
        answer: "Probably not. If you have a few small repairs, put them on one list. A single visit costs less than several.",
      },
      {
        question: "Do I need to buy the materials?",
        answer: "No. We bring them. If you already have your own, we can do the labor only.",
      },
      {
        question: "Are you licensed to work in Washington?",
        answer: `Yes. Our Washington contractor number is ${LICENSES.washington}, and we are bonded and insured. We are licensed in Oregon too, CCB #${LICENSES.oregonCcb}.`,
      },
      {
        question: "How soon can you come?",
        answer: `We respond ${FACTS.responseTime}, and most repairs are booked within ${FACTS.schedulingWindow}.`,
      },
      {
        question: "What if you find more damage once you start?",
        answer: changeOrderText(),
      },
      {
        question: "Is there work you don't take?",
        answer: "Yes. We don't do sewer, septic or foundation work. If your list has something we shouldn't touch, we tell you up front.",
      },
    ],
    cta: {
      heading: "Got a list?",
      text: "Read it to us over the phone or type it into the form. We price the whole thing at once.",
    },
    updated: "2026-12-23",
  },
};
