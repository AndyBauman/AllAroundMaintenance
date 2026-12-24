import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import LastUpdated from "@/components/LastUpdated";
import ProjectCards from "@/components/ProjectCards";
import ReviewGrid from "@/components/ReviewGrid";
import ReviewRatingLine from "@/components/ReviewRatingLine";
import { pageDate } from "@/data/content-dates";
import { business } from "@/data/business";
import { absoluteUrl } from "@/lib/constants";
import { publishedProjects } from "@/lib/projects";
import { LEAVE_REVIEW_PATH, REVIEWS, ratingSummary } from "@/lib/reviews";
import { webPageSchema } from "@/lib/schema";
import { socialMeta } from "@/lib/social";

const TITLE = "Customer Reviews";
const DESCRIPTION =
  "Google reviews for All Around Maintenance Inc. Roof, gutter, siding and deck work in Portland, OR and Vancouver, WA.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/reviews" },
  ...socialMeta(TITLE, DESCRIPTION, "/reviews"),
};

export default function ReviewsPage() {
  const rating = ratingSummary();
  const updated = pageDate("/reviews");

  return (
    <main>
      <JsonLd
        data={webPageSchema({
          name: TITLE,
          description: DESCRIPTION,
          url: absoluteUrl("/reviews"),
          dateModified: updated,
        })}
      />
      <Breadcrumbs items={[{ label: "Reviews", href: "/reviews" }]} />

      <section className="bg-white pb-6 pt-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-extrabold text-gray-900 sm:text-5xl">Customer Reviews</h1>
          <ReviewRatingLine className="mt-4 text-lg text-gray-700" />
          <p className="mt-4 max-w-2xl text-lg text-gray-600">
            Our reviews live on Google, where you can read all of them, the good and the bad, and sort by newest.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={rating?.url ?? business.profiles.google}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-accent px-7 py-3.5 font-bold text-gray-950 transition-colors hover:bg-accent-light"
            >
              Read our Google reviews
            </a>
            <Link
              href={LEAVE_REVIEW_PATH}
              className="inline-flex items-center justify-center rounded-xl border-2 border-brand px-7 py-3.5 font-bold text-brand transition-colors hover:bg-brand/10"
            >
              Leave a Google review
            </Link>
          </div>
        </div>
      </section>

      <ReviewGrid reviews={REVIEWS} heading="From Google" />
      <ProjectCards projects={publishedProjects()} heading="See the work" intro="Real photos from recent jobs." limit={6} tone="surface" />

      <div className="pt-10">
        <LastUpdated date={updated} />
      </div>
    </main>
  );
}
