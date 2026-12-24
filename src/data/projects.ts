/**
 * Real jobs with real photos. City and month come from the GPS position and time saved in the
 * original photo files. Scope says only what the photos show. Photos are cropped so no house
 * number, plate or face is visible, and carry no metadata (npm run check:exif).
 */
import type { Project } from "@/lib/projects";

const DIR = "/projects";

export const PROJECTS: Project[] = [
  {
    slug: "commercial-gutter-cleaning-vancouver-wa",
    title: "Commercial Gutter Cleaning in Vancouver, WA",
    service: "gutter-cleaning-gutter-inspection",
    city: "Vancouver",
    state: "WA",
    date: "November 2026",
    summary: "A long metal-roof gutter packed with needles, cleared end to end.",
    problem:
      "The gutters along this metal roof were packed to the rim with fir and cedar needles. One run had held water and debris long enough for a weed to root in it.",
    work: "We cleared the needles and sludge out of the runs and opened the downspout outlets.",
    photoNote: "The first two photos show the same gutter from the same spot, before and after.",
    photos: [
      {
        src: `${DIR}/commercial-gutter-cleaning-vancouver-wa/before-gutter-packed-with-needles.webp`,
        alt: "Gutter on a blue metal roof in Vancouver, WA filled to the rim with orange fir and cedar needles",
        stage: "before",
      },
      {
        src: `${DIR}/commercial-gutter-cleaning-vancouver-wa/after-same-gutter-cleared.webp`,
        alt: "The same Vancouver gutter after cleaning, empty along its full length",
        stage: "after",
      },
      {
        src: `${DIR}/commercial-gutter-cleaning-vancouver-wa/before-weed-growing-in-gutter.webp`,
        alt: "Weed with long green leaves growing out of wet debris in a clogged gutter in Vancouver, WA",
        stage: "before",
      },
      {
        src: `${DIR}/commercial-gutter-cleaning-vancouver-wa/during-downspout-outlet-open.webp`,
        alt: "Cleared gutter corner with the square downspout outlet open, seen from a ladder",
        stage: "during",
      },
    ],
    pair: [0, 1],
    updated: "2026-12-23",
    reviewed: true,
  },
  {
    slug: "new-deck-boards-hazel-dell-vancouver-wa",
    title: "New Deck Boards in Hazel Dell, Vancouver, WA",
    service: "deck-cleaning-deck-repair-deck-restoration",
    alsoServices: ["handyman-portland"],
    city: "Vancouver",
    state: "WA",
    area: "Hazel Dell",
    date: "September 2026",
    summary: "Gray, worn boards swapped for new wood on a multi-level backyard deck.",
    problem: "The boards on this multi-level backyard deck were gray and worn.",
    work: "We laid new wood boards across the levels and cut them to fit around the porch posts and the angled edges.",
    photoNote: "Taken while the job was still under way. The gray steps in the second photo are part of the old deck.",
    photos: [
      {
        src: `${DIR}/new-deck-boards-hazel-dell-vancouver-wa/during-new-boards-around-porch-post.webp`,
        alt: "New wood boards on two levels of a backyard deck in Hazel Dell, cut to fit around a porch post",
        stage: "during",
      },
      {
        src: `${DIR}/new-deck-boards-hazel-dell-vancouver-wa/during-new-boards-beside-old-steps.webp`,
        alt: "New deck boards going down over the framing, with the old gray steps still in front",
        stage: "during",
      },
      {
        src: `${DIR}/new-deck-boards-hazel-dell-vancouver-wa/during-last-boards-at-the-edge.webp`,
        alt: "Long view of the new deck boards with the last few still to go at the outer edge",
        stage: "during",
      },
    ],
    pair: [1, 0],
    updated: "2026-12-23",
    reviewed: true,
  },
  {
    slug: "shed-dry-rot-siding-repair-felida-wa",
    title: "Shed Rot and Siding Repair in Felida, WA",
    service: "dry-rot-repair",
    alsoServices: ["siding-repair-portland", "handyman-portland"],
    city: "Vancouver",
    state: "WA",
    area: "Felida",
    date: "August 2026",
    summary: "Rotted lower wall on a backyard shed opened up, rebuilt and re-sided.",
    problem: "With the corner trim off, the wood at the bottom of this backyard shed turned out to be rotted.",
    work: "We took off the lower siding, opened the wall down to the framing, closed it with new sheathing, and put on new lap siding and a new corner board.",
    photoNote: "The last photo was taken before paint.",
    photos: [
      {
        src: `${DIR}/shed-dry-rot-siding-repair-felida-wa/before-corner-rot.webp`,
        alt: "Close view of rotted wood at the bottom corner of a shed in Felida, WA with the trim removed",
        stage: "before",
        small: true,
      },
      {
        src: `${DIR}/shed-dry-rot-siding-repair-felida-wa/during-wall-opened-up.webp`,
        alt: "Lower siding removed from the shed, wall framing open along the bottom",
        stage: "during",
        small: true,
      },
      {
        src: `${DIR}/shed-dry-rot-siding-repair-felida-wa/during-new-sheathing.webp`,
        alt: "New sheathing closing the lower wall of the shed",
        stage: "during",
        small: true,
      },
      {
        src: `${DIR}/shed-dry-rot-siding-repair-felida-wa/after-new-siding-and-corner-trim.webp`,
        alt: "The same shed wall with new lap siding along the bottom and a new corner board, ready for paint",
        stage: "after",
        small: true,
      },
    ],
    pair: [1, 3],
    updated: "2026-12-23",
    reviewed: true,
  },
  {
    slug: "roof-moss-treatment-portland-or",
    title: "Roof Moss Treatment in Portland, OR",
    service: "moss-removal-portland",
    city: "Portland",
    state: "OR",
    date: "November 2026",
    summary: "Moss in the shingle seams of a shaded roof, treated along the ridges and slopes.",
    problem: "Moss was growing in the seams between the shingles. It was thickest on the lower roof, right above the gutter.",
    work: "We treated the roof along the ridges and down the slopes.",
    photoNote: "The white powder in the last photo is the moss treatment, right after it went on.",
    photos: [
      {
        src: `${DIR}/roof-moss-treatment-portland-or/before-moss-on-lower-roof.webp`,
        alt: "Moss growing along the shingle edges of a lower roof in Portland, OR, just above the gutter",
        stage: "before",
      },
      {
        src: `${DIR}/roof-moss-treatment-portland-or/before-moss-in-shingle-seams.webp`,
        alt: "Close view of small patches of moss in the seams between asphalt shingles",
        stage: "before",
      },
      {
        src: `${DIR}/roof-moss-treatment-portland-or/during-treatment-on-ridge.webp`,
        alt: "White moss treatment powder spread along the ridge and slopes of a Portland roof",
        stage: "during",
      },
    ],
    pair: [0, 2],
    updated: "2026-12-23",
    reviewed: true,
  },
  {
    slug: "cedar-fence-gates-portland-or",
    title: "Cedar Fence and Gates in Portland, OR",
    service: "fence-repair-portland",
    city: "Portland",
    state: "OR",
    date: "May 2026",
    summary: "Cedar fence with a slatted top and two gates between the house and the garage.",
    problem: "The side yard between the house and the garage needed a solid fence with gates.",
    work: "A cedar fence with a slatted top panel, a gate hung on strap hinges at the driveway side, and a second gate in a black metal frame at the steps.",
    photos: [
      {
        src: `${DIR}/cedar-fence-gates-portland-or/after-cedar-fence-and-framed-gate.webp`,
        alt: "Cedar fence with a slatted top and a gate in a black metal frame beside wood steps in Portland, OR",
        stage: "after",
        small: true,
      },
      {
        src: `${DIR}/cedar-fence-gates-portland-or/after-cedar-gate-with-slatted-top.webp`,
        alt: "Cedar driveway gate with strap hinges and a matching slatted top panel",
        stage: "after",
        small: true,
      },
    ],
    pair: [0, 1],
    updated: "2026-12-23",
    reviewed: true,
  },
  {
    slug: "two-story-wall-dry-rot-repair-bethany-or",
    title: "Two-Story Wall Rot Repair in Bethany, OR",
    service: "dry-rot-repair",
    alsoServices: ["siding-repair-portland"],
    city: "Bethany",
    state: "OR",
    date: "April 2025",
    summary: "Rot below an upstairs window, opened up, rebuilt and re-sided to match.",
    problem: "Once the siding came off, the plywood below an upstairs window was black with rot.",
    work: "We took out the rotted section, repaired the framing, put on new plywood, and finished with new siding painted to match the house.",
    photos: [
      {
        src: `${DIR}/two-story-wall-dry-rot-repair-bethany-or/before-rot-behind-siding.webp`,
        alt: "Siding removed below an upstairs window in Bethany, OR, showing black rotted plywood",
        stage: "before",
      },
      {
        src: `${DIR}/two-story-wall-dry-rot-repair-bethany-or/during-wall-opened-and-reframed.webp`,
        alt: "The same wall opened to the framing below the window with new lumber in place",
        stage: "during",
      },
      {
        src: `${DIR}/two-story-wall-dry-rot-repair-bethany-or/during-new-plywood.webp`,
        alt: "New plywood covering the repaired wall around the upstairs window",
        stage: "during",
      },
      {
        src: `${DIR}/two-story-wall-dry-rot-repair-bethany-or/after-new-siding-painted.webp`,
        alt: "The finished wall with new siding painted gray to match the house",
        stage: "after",
      },
    ],
    pair: [0, 3],
    updated: "2026-12-23",
    reviewed: true,
  },
];
