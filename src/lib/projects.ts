/**
 * Project pages. A row in src/data/projects.ts goes live only with `reviewed: true`,
 * and every row traces to a completed line in docs/project-intake.csv.
 */
import { PROJECTS } from "@/data/projects";

export type ProjectPhoto = {
  src: string;
  alt: string;
  stage: "before" | "during" | "after";
  /** Phone thumbnails are only 360px wide. Small ones are never stretched past their real size. */
  small?: boolean;
};

export type Project = {
  slug: string;
  title: string;
  /** Slug of the main service page this job belongs to. */
  service: string;
  /** Other service pages this job is real proof for. */
  alsoServices?: string[];
  /** City or community the job is filed under. */
  city: string;
  state: "OR" | "WA";
  /** Neighborhood inside or next to that city, when the job has one. */
  area?: string;
  /** Month and year only. */
  date: string;
  problem: string;
  work: string;
  /** One line for cards. */
  summary: string;
  materials?: string;
  timeOnSite?: string;
  photos: ProjectPhoto[];
  /** Says what to look for in the photo set. Shown on the project page only. */
  photoNote?: string;
  /** Two photos for cards and local pages, first and last look at the same work. */
  pair?: [number, number];
  video?: string;
  updated: string;
  /** Only true after the intake row is complete and the content is approved. */
  reviewed: boolean;
};

export function publishedProjects(): Project[] {
  return PROJECTS.filter((p) => p.reviewed);
}

export function projectsForService(serviceSlug: string): Project[] {
  return publishedProjects().filter((p) => p.service === serviceSlug || Boolean(p.alsoServices?.includes(serviceSlug)));
}

/** Matches the filed city or the neighborhood, so a Felida job shows on both the Vancouver and the Felida page. */
export function projectsForCity(cityName: string): Project[] {
  const key = cityName.toLowerCase();
  return publishedProjects().filter((p) => p.city.toLowerCase() === key || p.area?.toLowerCase() === key);
}

export function getProject(slug: string): Project | undefined {
  return publishedProjects().find((p) => p.slug === slug);
}

/** "Felida, Vancouver, WA" or "Portland, OR". */
export function projectPlace(p: Project): string {
  return `${p.area ? `${p.area}, ` : ""}${p.city}, ${p.state}`;
}

/** The two photos that tell the story fastest. */
export function projectPair(p: Project): [ProjectPhoto, ProjectPhoto] | null {
  const [a, b] = p.pair ?? [0, p.photos.length - 1];
  const first = p.photos[a];
  const last = p.photos[b];
  return first && last && first !== last ? [first, last] : null;
}
