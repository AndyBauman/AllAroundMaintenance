import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { CITY_LOCAL, publicSources, type CityLocal } from "@/data/city-local";
import { getGuide, guidesForCity, publishedGuides, relatedGuides } from "@/data/guides";
import { ROOF_CITY_LOCAL } from "@/data/roof-city-local";
import { CITIES, ROOF_CITY_SLUGS, getCity } from "@/lib/cities";
import { getServiceBySlug } from "@/lib/services";

const allText = (c: CityLocal) =>
  [c.lead, ...c.body, c.pricingNote ?? "", c.ctaNote ?? "", ...c.localNotes.map((n) => n.text), ...c.faqs.flatMap((f) => [f.q, f.a])].join(" ");

const sentences = (text: string) =>
  text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    // "Call (360) 772-0224." is allowed on more than one page.
    .filter((s) => s.length >= 20 && !/^(Call|Use) \(\d{3}\) \d{3}-\d{4}\.$/.test(s));

const guideText = (slug: string) => {
  const g = getGuide(slug)!;
  const body = g.body.flatMap((b) => {
    if (b.type === "p" || b.type === "h2") return [b.text];
    if (b.type === "ul" || b.type === "checklist") return b.items;
    return [...b.headers, ...b.rows.flat(), b.note ?? ""];
  });
  return [g.answer, g.northwest, ...body].join(" ");
};

const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

/** Every city page and roof page, with the state it belongs to. */
const PAGES: { name: string; wa: boolean; local: CityLocal }[] = [
  ...CITIES.map((c) => ({ name: `${c.slug} home`, wa: c.stateAbbr === "WA", local: CITY_LOCAL[c.slug]! })),
  ...ROOF_CITY_SLUGS.map((s) => ({ name: `${s} roof`, wa: getCity(s)!.stateAbbr === "WA", local: ROOF_CITY_LOCAL[s]! })),
];

describe("city pages", () => {
  it("all have their own copy", () => {
    for (const { name, local } of PAGES) {
      expect(local, name).toBeDefined();
      expect(local.body.length, name).toBeGreaterThanOrEqual(3);
      expect(local.localNotes.length, name).toBeGreaterThanOrEqual(2);
      expect(local.faqs.length, name).toBeGreaterThanOrEqual(3);
      for (const s of local.topServices) expect(getServiceBySlug(s), `${name}: ${s}`).toBeDefined();
      for (const n of local.localNotes) expect(n.source.length, `${name}: ${n.text}`).toBeGreaterThan(10);
    }
  });

  it("never repeat a sentence from another city page", () => {
    const seen = new Map<string, string>();
    for (const { name, local } of PAGES) {
      for (const s of new Set(sentences(allText(local)))) {
        expect(seen.get(s), `"${s}" is on ${name} and ${seen.get(s)}`).toBeUndefined();
        seen.set(s, name);
      }
    }
  });

  it("tell search engines when they last changed", () => {
    const updated = (path: string) => sitemap().find((e) => e.url.endsWith(`${path}/`))?.lastModified;
    expect(updated("/troutdale-home-maintenance")).toBe("2026-12-24");
    expect(updated("/roof-maintenance-kelso")).toBe("2026-12-24");
    expect(updated("/roof-maintenance-tips")).toBe("2026-12-24");
    expect(updated("/camas-home-maintenance")).toBe("2026-11-26");
  });

  it("give the phone number for their own side of the river", () => {
    for (const { name, wa, local } of PAGES) {
      expect(allText(local), name).not.toContain(wa ? "(503)" : "(360)");
    }
  });
});

describe("guides", () => {
  it("are long enough to answer the question", () => {
    for (const g of publishedGuides()) expect(words(guideText(g.slug)), g.slug).toBeGreaterThanOrEqual(450);
  });

  it("each link to other guides, and every guide is linked from several pages", () => {
    const inbound = new Map<string, number>();
    const count = (slug: string) => inbound.set(slug, (inbound.get(slug) ?? 0) + 1);
    for (const g of publishedGuides()) {
      const next = relatedGuides(g.slug);
      expect(next.length, g.slug).toBeGreaterThanOrEqual(3);
      expect(next.map((x) => x.slug), g.slug).not.toContain(g.slug);
      next.forEach((x) => count(x.slug));
    }
    for (const c of CITIES) {
      const list = guidesForCity(c.slug);
      expect(list, c.slug).toHaveLength(3);
      list.forEach((x) => count(x.slug));
    }
    for (const g of publishedGuides()) expect(inbound.get(g.slug) ?? 0, g.slug).toBeGreaterThanOrEqual(4);
  });
});

describe("house rules", () => {
  it("keep private names, financing and headcounts off the site", () => {
    const everything = [...PAGES.map((p) => allText(p.local)), ...publishedGuides().map((g) => guideText(g.slug))];
    for (const text of everything) {
      expect(text).not.toMatch(/\bAndy\b/);
      expect(text).not.toMatch(/financ/i);
      expect(text).not.toMatch(/\b\d+\s+(crew|employees|technicians|workers|roofers)\b/i);
      expect(text).not.toMatch(/\b(TODO|TBD|lorem)\b/i);
    }
  });

  it("show every public source as a working https link with a plain label", () => {
    for (const { name, local } of PAGES) {
      for (const n of local.localNotes) {
        for (const s of publicSources(n.source)) {
          expect(s.url, name).toMatch(/^https:\/\//);
          expect(s.label, name).not.toMatch(/owner|pending|confirm|https?:/i);
        }
      }
    }
  });
});
