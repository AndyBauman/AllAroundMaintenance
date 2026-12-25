import { DRAFT_GUIDES } from "./drafts";
import { RESTORED_GUIDES } from "./restored";
import type { Guide } from "./types";
import { getCityLocal } from "@/data/city-local";
import { CITIES } from "@/lib/cities";

export type { Guide, GuideBlock } from "./types";

export const ALL_GUIDES: Guide[] = [...RESTORED_GUIDES, ...DRAFT_GUIDES];

/** Built, indexed, linked — reviewed: true only. */
export function publishedGuides(): Guide[] {
  return ALL_GUIDES.filter((g) => g.reviewed);
}

export function getGuide(slug: string): Guide | undefined {
  return publishedGuides().find((g) => g.slug === slug);
}

/** Guides that help with a service but are filed under a different one. */
const ALSO_HELPFUL: Record<string, string[]> = {
  "roof-inspection-cleaning-repair": ["what-to-do-if-roof-is-leaking", "8-roof-and-gutter-maintenance-tasks-for-winter"],
  "leaky-roof-repair": ["roof-maintenance-tips", "dangers-clogged-gutters"],
  "roof-replacement": ["roof-maintenance-tips", "what-to-do-if-roof-is-leaking", "why-is-moss-so-bad-for-your-roof"],
  "roof-installation": ["roof-maintenance-tips", "how-to-find-a-handyman"],
  "moss-removal-portland": ["roof-gutter-cleaning-mistakes", "roof-maintenance-tips"],
  "gutter-repair-portland": ["dangers-clogged-gutters", "new-homeowners-guide-to-gutter-maintenance", "questions-to-ask-your-gutter-cleaners"],
  "gutter-replacement": ["new-homeowners-guide-to-gutter-maintenance", "dangers-clogged-gutters"],
  "pressure-washing-portland": ["cleaning-maintaining-decks", "roof-gutter-cleaning-mistakes", "get-ready-for-summer-entertaining"],
  "siding-repair-portland": ["dry-rot-siding-trim", "professional-dry-rot-repair-smart-investment"],
  "trims-around-houses": ["dry-rot-siding-trim", "professional-dry-rot-repair-smart-investment"],
  "drainage-services": ["dangers-clogged-gutters", "tips-well-maintained-home"],
  "deck-cleaning-deck-repair-deck-restoration": ["decks-and-fencing"],
  "fence-repair-portland": ["professional-dry-rot-repair-smart-investment"],
  "hoa-maintenance": ["year-round-home-maintenance", "essential-services-for-homeowners"],
  "guest-ready-home-repairs": ["get-ready-for-summer-entertaining", "tips-well-maintained-home"],
  "yard-cleanup": ["8-roof-and-gutter-maintenance-tasks-for-winter", "year-round-home-maintenance"],
  "landscape-maintenance-portland": ["year-round-home-maintenance", "tips-well-maintained-home"],
  "drywall-installation": ["what-to-do-if-roof-is-leaking", "signs-trust-handyman"],
  "plumbing-leaks": ["home-maintenance-tasks-never-do-yourself", "how-to-find-a-handyman"],
  "light-fixture-replacements": ["home-maintenance-tasks-never-do-yourself", "signs-trust-handyman"],
  "cabinet-repair": ["how-to-find-a-handyman", "signs-trust-handyman"],
};

const unique = (guides: (Guide | undefined)[]): Guide[] => [...new Map(guides.filter((g) => g !== undefined).map((g) => [g.slug, g])).values()];

export function guidesForService(serviceSlug: string): Guide[] {
  return unique([...publishedGuides().filter((g) => g.relatedService === serviceSlug), ...(ALSO_HELPFUL[serviceSlug] ?? []).map(getGuide)]);
}

/** Three guides to read next: the same subject first, then the ones after it in the list. */
export function relatedGuides(slug: string): Guide[] {
  const guide = getGuide(slug);
  if (!guide) return [];
  const all = publishedGuides();
  const at = all.findIndex((g) => g.slug === slug);
  const after = [...all.slice(at + 1), ...all.slice(0, at)];
  return unique([...(guide.related ?? []).map(getGuide), ...after.filter((g) => g.relatedService === guide.relatedService), ...after])
    .filter((g) => g.slug !== slug)
    .slice(0, 3);
}

/** Three guides that match what the city page leads with. The starting point moves so every guide gets linked. */
export function guidesForCity(citySlug: string, focus: "home" | "roof" = "home"): Guide[] {
  const top = focus === "roof" ? ["leaky-roof-repair", "moss-removal-portland", "roof-inspection-cleaning-repair"] : (getCityLocal(citySlug)?.topServices ?? []);
  const pool = unique(top.flatMap((s) => guidesForService(s)));
  const start = CITIES.findIndex((c) => c.slug === citySlug);
  if (pool.length === 0 || start < 0) return [];
  const turned = pool.map((_, i) => pool[(start + i) % pool.length]!);
  return unique([...turned, ...publishedGuides()]).slice(0, 3);
}

export function draftGuidesNeedingOwner(): Guide[] {
  return ALL_GUIDES.filter((g) => g.draft || !g.reviewed);
}
