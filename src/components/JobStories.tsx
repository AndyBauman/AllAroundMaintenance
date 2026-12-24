import Image from "next/image";
import Link from "next/link";
import { projectPlace, type Project } from "@/lib/projects";

/**
 * One row per job, with the story and its photos. Photos already shown higher up on the page
 * are skipped so nobody sees the same picture twice.
 */
export default function JobStories({
  projects,
  heading,
  intro,
  shownAlready = [],
  tone = "surface",
}: {
  projects: Project[];
  heading: string;
  intro: string;
  shownAlready?: string[];
  tone?: "white" | "surface";
}) {
  if (projects.length === 0) return null;

  return (
    <section className={tone === "white" ? "bg-white py-14 sm:py-16" : "bg-surface py-14 sm:py-16"}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-gray-900 sm:text-3xl">{heading}</h2>
        <p className="mt-3 text-gray-700">{intro}</p>
        <div className="mt-8 space-y-12">
          {projects.map((job) => {
            const fresh = job.photos.filter((ph) => !shownAlready.includes(ph.src));
            const photos = (fresh.length >= 2 ? fresh : job.photos).slice(0, 2);
            return (
              <article key={job.slug} className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  {photos.map((ph) => (
                    <figure key={ph.src} className="relative aspect-[4/5] overflow-hidden rounded-xl bg-gray-200">
                      <Image src={ph.src} alt={ph.alt} fill sizes="(max-width: 767px) 47vw, 290px" className="object-cover" />
                      <figcaption className="absolute left-3 top-3 rounded bg-black/65 px-2.5 py-1 text-xs font-semibold capitalize text-white">
                        {ph.stage}
                      </figcaption>
                    </figure>
                  ))}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                  <p className="mt-1 text-sm text-gray-600">
                    {projectPlace(job)} · {job.date}
                  </p>
                  <p className="mt-4 leading-relaxed text-gray-700">{job.problem}</p>
                  <p className="mt-3 leading-relaxed text-gray-700">{job.work}</p>
                  <Link href={`/projects/${job.slug}`} className="mt-4 inline-block font-semibold text-brand hover:underline">
                    See all {job.photos.length} photos
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
