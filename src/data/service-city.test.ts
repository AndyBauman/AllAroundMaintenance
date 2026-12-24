import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { AD_AREAS } from "@/data/ad-areas";
import { CITY_LOCAL, publicSources } from "@/data/city-local";
import { PROJECTS } from "@/data/projects";
import { SERVICE_CITY_CONTENT } from "@/data/service-city-content";
import {
  SERVICE_CITY_CANDIDATES,
  gatedServiceCityPages,
  projectsForPair,
  serviceCityPagesForCity,
  serviceCityPagesForService,
} from "@/data/service-city";
import { getCity } from "@/lib/cities";
import { buildLlmsTxt } from "@/lib/llms-txt";
import { getProject, projectsForCity, publishedProjects } from "@/lib/projects";
import { siteWideGraphSchema } from "@/lib/schema";
import { getServiceBySlug } from "@/lib/services";

const onDisk = (src: string) => join(process.cwd(), "public", src);

describe("service-in-city pages", () => {
  it("only builds pages that have both a real job and their own copy", () => {
    expect(gatedServiceCityPages().map((p) => p.slug).sort()).toEqual(["gutter-cleaning-vancouver-wa", "handyman-vancouver-wa"]);
    for (const pair of gatedServiceCityPages()) {
      expect(projectsForPair(pair).length).toBeGreaterThan(0);
      expect(SERVICE_CITY_CONTENT[pair.slug]).toBeDefined();
    }
  });

  it("does not let a Portland moss job switch on a copy of the main moss page", () => {
    const moss = SERVICE_CITY_CANDIDATES.find((p) => p.slug === "moss-removal-portland-or")!;
    expect(projectsForPair(moss).length).toBeGreaterThan(0);
    expect(gatedServiceCityPages()).not.toContainEqual(moss);
  });

  it("points only at pages, cities and jobs that exist", () => {
    for (const [slug, c] of Object.entries(SERVICE_CITY_CONTENT)) {
      expect(SERVICE_CITY_CANDIDATES.some((p) => p.slug === slug)).toBe(true);
      expect(getProject(c.proof.projectSlug)).toBeDefined();
      for (const s of c.relatedServices) expect(getServiceBySlug(s), s).toBeDefined();
      for (const s of c.alsoCovers) expect(getCity(s), s).toBeDefined();
      expect(c.metaTitle.length).toBeLessThanOrEqual(60);
      expect(c.metaDescription.length).toBeLessThanOrEqual(160);
    }
  });

  it("is linked from the service and the cities it covers, and listed for search engines", () => {
    expect(serviceCityPagesForService("gutter-cleaning-gutter-inspection").map((p) => p.slug)).toEqual(["gutter-cleaning-vancouver-wa"]);
    expect(serviceCityPagesForCity("felida")).toHaveLength(2);
    expect(serviceCityPagesForCity("portland")).toHaveLength(0);
    const urls = sitemap().map((e) => e.url);
    const llms = buildLlmsTxt();
    for (const slug of ["gutter-cleaning-vancouver-wa", "handyman-vancouver-wa", "privacy-policy", ...publishedProjects().map((p) => `projects/${p.slug}`)]) {
      expect(urls.filter((u) => u.endsWith(`/${slug}/`)), slug).toHaveLength(1);
    }
    expect(llms).toContain("/gutter-cleaning-vancouver-wa/");
  });
});

describe("job photos", () => {
  it("exist, stay under 250 KB and carry no metadata", () => {
    for (const ph of PROJECTS.flatMap((p) => p.photos)) {
      const file = onDisk(ph.src);
      expect(existsSync(file), ph.src).toBe(true);
      expect(statSync(file).size, ph.src).toBeLessThanOrEqual(250_000);
      const bytes = readFileSync(file).toString("latin1");
      expect(/EXIF|XMP |GPS/.test(bytes.slice(0, 64)), ph.src).toBe(false);
      expect(ph.alt.length).toBeGreaterThan(20);
    }
  });

  it("file a neighborhood job under the city and the neighborhood", () => {
    expect(projectsForCity("Vancouver")).toHaveLength(3);
    expect(projectsForCity("Felida").map((p) => p.slug)).toEqual(["shed-dry-rot-siding-repair-felida-wa"]);
  });
});

describe("what visitors can see", () => {
  it("never shows a note we wrote to ourselves as a source", () => {
    for (const city of Object.values(CITY_LOCAL)) {
      for (const note of city.localNotes) {
        for (const s of publicSources(note.source)) {
          expect(s.url).toMatch(/^https:\/\//);
          expect(s.label).not.toMatch(/owner|pending|confirm/i);
        }
      }
    }
    expect(publicSources("Service pattern; owner can confirm.")).toEqual([]);
    expect(publicSources("NOAA normals (PDX): https://a.gov/x.pdf; Census: https://b.gov/y")).toEqual([
      { label: "NOAA normals (PDX)", url: "https://a.gov/x.pdf" },
      { label: "Census", url: "https://b.gov/y" },
    ]);
  });

  it("keeps ad area names safe to put in a heading", () => {
    for (const [key, label] of Object.entries(AD_AREAS)) {
      expect(key).toMatch(/^[a-z-]+$/);
      expect(label).toMatch(/^in [A-Za-z ,&]+$/);
    }
  });

  it("links the Google profile in structured data without rating markup", () => {
    const json = JSON.stringify(siteWideGraphSchema());
    expect(json).toContain("https://www.google.com/maps?cid=803987679001638699");
    expect(json).not.toMatch(/AggregateRating|reviewCount|ratingValue/);
  });
});
