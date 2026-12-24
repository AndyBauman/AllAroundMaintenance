/**
 * Stage 6c: service-in-city pages.
 * Gate: city has localNotes, AND at least one matching project or review, AND the page has its
 * own written copy in service-city-content.ts. Miss one and the page is not generated, so a new
 * job photo set can never switch on a thin copy of an existing page.
 */
import { getCityLocal } from "@/data/city-local";
import { SERVICE_CITY_CONTENT } from "@/data/service-city-content";
import { getCity } from "@/lib/cities";
import { projectsForCity, projectsForService, type Project } from "@/lib/projects";
import { REVIEWS } from "@/lib/reviews";

export type ServiceCityPair = {
  /** Public URL slug, e.g. gutter-cleaning-vancouver-wa */
  slug: string;
  serviceSlug: string;
  citySlug: string;
};

/** First wave: gutters + moss × six cities. Handyman in Vancouver added Dec 2026 for the Clark County ads. */
export const SERVICE_CITY_CANDIDATES: ServiceCityPair[] = [
  { slug: "handyman-vancouver-wa", serviceSlug: "handyman-portland", citySlug: "vancouver" },
  { slug: "gutter-cleaning-vancouver-wa", serviceSlug: "gutter-cleaning-gutter-inspection", citySlug: "vancouver" },
  { slug: "gutter-cleaning-camas-wa", serviceSlug: "gutter-cleaning-gutter-inspection", citySlug: "camas" },
  { slug: "gutter-cleaning-battle-ground-wa", serviceSlug: "gutter-cleaning-gutter-inspection", citySlug: "battle-ground" },
  { slug: "gutter-cleaning-ridgefield-wa", serviceSlug: "gutter-cleaning-gutter-inspection", citySlug: "ridgefield" },
  { slug: "gutter-cleaning-portland-or", serviceSlug: "gutter-cleaning-gutter-inspection", citySlug: "portland" },
  { slug: "gutter-cleaning-beaverton-or", serviceSlug: "gutter-cleaning-gutter-inspection", citySlug: "beaverton" },
  { slug: "moss-removal-vancouver-wa", serviceSlug: "moss-removal-portland", citySlug: "vancouver" },
  { slug: "moss-removal-camas-wa", serviceSlug: "moss-removal-portland", citySlug: "camas" },
  { slug: "moss-removal-battle-ground-wa", serviceSlug: "moss-removal-portland", citySlug: "battle-ground" },
  { slug: "moss-removal-ridgefield-wa", serviceSlug: "moss-removal-portland", citySlug: "ridgefield" },
  { slug: "moss-removal-portland-or", serviceSlug: "moss-removal-portland", citySlug: "portland" },
  { slug: "moss-removal-beaverton-or", serviceSlug: "moss-removal-portland", citySlug: "beaverton" },
];

function cityName(citySlug: string): string {
  return getCity(citySlug)?.name ?? "";
}

/** Jobs that prove this service in this city. */
export function projectsForPair(pair: ServiceCityPair): Project[] {
  const inCity = new Set(projectsForCity(cityName(pair.citySlug)).map((p) => p.slug));
  return projectsForService(pair.serviceSlug).filter((p) => inCity.has(p.slug));
}

function hasEvidence(pair: ServiceCityPair): boolean {
  const name = cityName(pair.citySlug).toLowerCase();
  if (!name) return false;
  if (projectsForPair(pair).length > 0) return true;
  return REVIEWS.some((r) => {
    const cityOk = (r.city ?? "").toLowerCase() === name;
    const serviceOk = !r.service || r.service.toLowerCase().includes(serviceLabelHint(pair.serviceSlug));
    return cityOk && serviceOk;
  });
}

function serviceLabelHint(serviceSlug: string): string {
  if (serviceSlug.includes("gutter")) return "gutter";
  if (serviceSlug.includes("moss")) return "moss";
  if (serviceSlug.includes("handyman")) return "handyman";
  return serviceSlug;
}

export function gatedServiceCityPages(): ServiceCityPair[] {
  return SERVICE_CITY_CANDIDATES.filter((pair) => {
    if (!SERVICE_CITY_CONTENT[pair.slug]) return false;
    const local = getCityLocal(pair.citySlug);
    if (!local || local.localNotes.length === 0) return false;
    return hasEvidence(pair);
  });
}

export function getServiceCityPair(slug: string): ServiceCityPair | undefined {
  return gatedServiceCityPages().find((p) => p.slug === slug);
}

/** Live local pages for one service, for links on the main service page. */
export function serviceCityPagesForService(serviceSlug: string): ServiceCityPair[] {
  return gatedServiceCityPages().filter((p) => p.serviceSlug === serviceSlug);
}

/** Live local pages that cover one city, including the communities each page names. */
export function serviceCityPagesForCity(citySlug: string): ServiceCityPair[] {
  return gatedServiceCityPages().filter(
    (p) => p.citySlug === citySlug || SERVICE_CITY_CONTENT[p.slug]!.alsoCovers.includes(citySlug),
  );
}

/** "Gutter Cleaning in Vancouver, WA" */
export function serviceCityLabel(pair: ServiceCityPair): string {
  const c = SERVICE_CITY_CONTENT[pair.slug]!;
  return `${c.heading} ${c.place}`;
}
