import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import CtaBand from "@/components/CtaBand";
import LastUpdated from "@/components/LastUpdated";
import ProjectCards from "@/components/ProjectCards";
import { pageDate } from "@/data/content-dates";
import { absoluteUrl } from "@/lib/constants";
import { publishedProjects } from "@/lib/projects";
import { webPageSchema } from "@/lib/schema";
import { socialMeta } from "@/lib/social";

const TITLE = "Project Gallery";
const DESCRIPTION =
  "Real roof, gutter, deck and home maintenance jobs by All Around Maintenance in Portland, OR and Vancouver, WA.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/projects" },
  ...socialMeta(TITLE, DESCRIPTION, "/projects"),
};

export default function ProjectsPage() {
  const projects = publishedProjects();
  const updated = pageDate("/projects");

  return (
    <main>
      <JsonLd
        data={webPageSchema({
          name: TITLE,
          description: DESCRIPTION,
          url: absoluteUrl("/projects"),
          dateModified: updated,
        })}
      />
      <Breadcrumbs items={[{ label: "Projects", href: "/projects" }]} />

      <section className="bg-white pb-6 pt-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-extrabold text-gray-900 sm:text-5xl">Project Gallery</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600">
            Our own jobs, our own photos. Tap one to see the whole set and what we did.
          </p>
        </div>
      </section>

      <ProjectCards projects={projects} heading="Recent jobs" limit={projects.length} tone="surface" showAllLink={false} />
      <CtaBand heading="Got something like this?" text="Tell us what you see. Estimates are free, itemized and come with no obligation." />

      <div className="pt-10">
        <LastUpdated date={updated} />
      </div>
    </main>
  );
}
