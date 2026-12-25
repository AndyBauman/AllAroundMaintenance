import { getCityLocal, type CityLocal } from "@/data/city-local";
import { ROOF_CITY_LOCAL } from "@/data/roof-city-local";

/** Copy for a city page. The roof page has its own, so the two never repeat each other. */
export function cityPageLocal(slug: string, focus: "home" | "roof"): CityLocal | undefined {
  return focus === "roof" ? ROOF_CITY_LOCAL[slug] : getCityLocal(slug);
}
