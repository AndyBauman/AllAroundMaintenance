/**
 * Area names an ad may put in a page heading with `?area=<key>`.
 *
 * The page itself does not change: same URL, same canonical, same copy. Only the
 * "in Portland & Vancouver" line in the heading is swapped, so someone who searched in
 * Lake Oswego lands on a page that says Lake Oswego. Anything not on this list is ignored.
 */
export const AD_AREAS: Record<string, string> = {
  vancouver: "in Vancouver, WA",
  "clark-county": "in Vancouver & Clark County",
  "felida-salmon-creek": "in Felida & Salmon Creek",
  camas: "in Camas, WA",
  portland: "in Portland, OR",
  "portland-area": "in the Portland Area",
  "west-hills": "in the Portland West Hills",
  "west-side": "in Lake Oswego, West Linn & Beaverton",
  "lake-oswego": "in Lake Oswego, OR",
  "west-linn": "in West Linn, OR",
  beaverton: "in Beaverton, OR",
  "beaverton-cedar-hills": "in Beaverton & Cedar Hills",
  "happy-valley": "in Happy Valley, OR",
};
