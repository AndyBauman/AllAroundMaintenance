import Image from "next/image";
import Link from "next/link";
import { projectPair, projectPlace, type Project } from "@/lib/projects";

/** Real jobs with a first-look and last-look photo. Renders nothing when there are none. */
export default function ProjectCards({
  projects,
  heading,
  intro,
  limit = 3,
  tone = "white",
  showAllLink = true,
}: {
  projects: Project[];
  heading: string;
  intro?: string;
  limit?: number;
  tone?: "white" | "surface";
  showAllLink?: boolean;
}) {
  const list = projects.slice(0, limit);
  if (list.length === 0) return null;

  return (
    <section className={tone === "white" ? "bg-white py-14 sm:py-16" : "bg-surface py-14 sm:py-16"}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-2xl font-bold text-gray-900 sm:text-3xl">{heading}</h2>
          {showAllLink ? (
            <Link href="/projects/" className="text-sm font-semibold text-brand hover:underline">
              All job photos →
            </Link>
          ) : null}
        </div>
        {intro ? <p className="mt-3 max-w-2xl text-gray-700">{intro}</p> : null}
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => {
            const pair = projectPair(p);
            return (
              <li key={p.slug}>
                <Link
                  href={`/projects/${p.slug}/`}
                  className="group block h-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:border-brand/40 hover:shadow-md"
                >
                  {pair ? (
                    <span className="grid grid-cols-2 gap-0.5 bg-gray-200">
                      {pair.map((ph) => (
                        <span key={ph.src} className="relative block aspect-[4/5]">
                          <Image src={ph.src} alt={ph.alt} fill sizes="(max-width: 639px) 48vw, (max-width: 1023px) 24vw, 200px" className="object-cover" />
                          <span className="absolute left-2 top-2 rounded bg-black/65 px-2 py-0.5 text-xs font-semibold capitalize text-white">
                            {ph.stage}
                          </span>
                        </span>
                      ))}
                    </span>
                  ) : null}
                  <span className="block p-5">
                    <span className="block font-bold text-gray-900 group-hover:text-brand">{p.title}</span>
                    <span className="mt-1 block text-sm text-gray-600">
                      {projectPlace(p)} · {p.date}
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-gray-700">{p.summary}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
