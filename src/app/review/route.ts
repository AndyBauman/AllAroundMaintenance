import { trackedForwardHtml } from "@/lib/tracked-forward";

const GOOGLE_REVIEW_URL = "https://g.page/r/CSv3rsqIVigLEAE/review";

export function GET() {
  return new Response(trackedForwardHtml("Opening the Google review form…", GOOGLE_REVIEW_URL), {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=300",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
