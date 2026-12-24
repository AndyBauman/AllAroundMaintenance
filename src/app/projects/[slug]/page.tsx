import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import LastUpdated from "@/components/LastUpdated";
import { gatedServiceCityPages, projectsForPair, serviceCityLabel } from "@/data/service-city";
import { CITIES, cityPath } from "@/lib/cities";
import { absoluteUrl, phoneFor, SITE_URL } from "@/lib/constants";
import { getProject, projectPlace, publishedProjects } from "@/lib/projects";
import { webPageSchema } from "@/lib/schema";
import { getServiceBySlug } from "@/lib/services";
import { socialMeta } from "@/lib/social";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = project.title;
  const description = `${project.summary} ${projectPlace(project)}, ${project.date}. Real job photos.`;
  return {
    title,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    ...socialMeta(title, description, `/projects/${project.slug}`),
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const path = `/projects/${project.slug}`;
  const services = [project.service, ...(project.alsoServices ?? [])]
    .map((s) => getServiceBySlug(s))
    .filter((s) => s !== undefined);
  const places = CITIES.filter((c) => c.name === project.area || c.name === project.city);
  const localPages = gatedServiceCityPages().filter((p) => projectsForPair(p).some((job) => job.slug === project.slug));
  const allSmall = project.photos.every((ph) => ph.small);

  return (
    <main>
      <JsonLd
        data={[
          webPageSchema({
            name: project.title,
            description: project.summary,
            url: absoluteUrl(path),
            dateModified: project.updated,
          }),
          {
            "@context": "https://schema.org",
            "@type": "ImageGallery",
            name: project.title,
            about: `${services[0]?.shortTitle ?? project.title} in ${projectPlace(project)}`,
            image: project.photos.map((ph) => ({
              "@type": "ImageObject",
              contentUrl: `${SITE_URL}${ph.src}`,
              description: ph.alt,
              contentLocation: { "@type": "City", name: project.city },
            })),
          },
        ]}
      />
      <Breadcrumbs
        items={[
          { label: "Projects", href: "/projects" },
          { label: project.title, href: path },
        ]}
      />

      <section className="bg-white pb-14 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="max-w-3xl font-display text-3xl font-extrabold text-gray-900 sm:text-5xl">{project.title}</h1>
          <p className="mt-3 text-gray-600">
            {projectPlace(project)} · {project.date}
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:max-w-5xl">
            <div>
              <h2 className="text-lg font-bold text-gray-900">What we found</h2>
              <p className="mt-2 leading-relaxed text-gray-700">{project.problem}</p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">What we did</h2>
              <p className="mt-2 leading-relaxed text-gray-700">{project.work}</p>
              {project.materials ? (
                <p className="mt-4 text-sm text-gray-600">
                  <span className="font-semibold">Materials:</span> {project.materials}
                </p>
              ) : null}
              {project.timeOnSite ? (
                <p className="mt-2 text-sm text-gray-600">
                  <span className="font-semibold">Time on site:</span> {project.timeOnSite}
                </p>
              ) : null}
            </div>
          </div>

          {project.photoNote ? <p className="mt-8 text-sm text-gray-600">{project.photoNote}</p> : null}
          <div className={`${project.photoNote ? "mt-3" : "mt-10"} grid grid-cols-2 gap-3 sm:gap-4 ${allSmall ? "max-w-5xl md:grid-cols-4" : "lg:grid-cols-4"}`}>
            {project.photos.map((ph, i) => (
              <figure key={ph.src} className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface">
                <Image
                  src={ph.src}
                  alt={ph.alt}
                  fill
                  priority={i < 2}
                  sizes={allSmall ? "(max-width: 767px) 48vw, 240px" : "(max-width: 1023px) 48vw, 300px"}
                  className="object-cover"
                />
                <figcaption className="absolute left-3 top-3 rounded bg-black/65 px-2.5 py-1 text-xs font-semibold capitalize text-white">
                  {ph.stage}
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {localPages.map((p) => (
              <Link key={p.slug} href={`/${p.slug}`} className="font-semibold text-brand hover:underline">
                {serviceCityLabel(p)}
              </Link>
            ))}
            {services.map((s) => (
              <Link key={s.slug} href={`/${s.slug}`} className="font-semibold text-brand hover:underline">
                {s.shortTitle}
              </Link>
            ))}
            {places.map((c) => (
              <Link key={c.slug} href={cityPath(c.slug)} className="font-semibold text-brand hover:underline">
                Our work in {c.name}
              </Link>
            ))}
          </p>
        </div>
      </section>

      <CtaBand
        heading="Got something like this?"
        text="Tell us what you see. Estimates are free, itemized and come with no obligation."
        phone={phoneFor(project.state)}
      />
      <div className="pt-10">
        <LastUpdated date={project.updated} />
      </div>
    </main>
  );
}
