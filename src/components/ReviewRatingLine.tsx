import { ratingSummary } from "@/lib/reviews";

/**
 * "4.9 from 137 Google reviews, as of December 2026", linked to the reviews on Google.
 * Renders nothing until the rating fields are filled in business.ts.
 */
export default function ReviewRatingLine({
  className = "",
  onDark = false,
}: {
  className?: string;
  /** For the navy hero sections. */
  onDark?: boolean;
}) {
  const rating = ratingSummary();
  if (!rating) return null;

  return (
    <p className={className}>
      <span className={onDark ? "text-accent" : "text-amber-600"} aria-hidden>
        ★{" "}
      </span>
      <a
        href={rating.url}
        target="_blank"
        rel="noopener noreferrer"
        className={onDark ? "font-semibold text-white underline underline-offset-4 hover:text-accent" : "font-semibold text-brand hover:underline"}
      >
        {rating.value} from {rating.count} {rating.source} reviews
      </a>
      , as of {rating.asOf}
    </p>
  );
}
