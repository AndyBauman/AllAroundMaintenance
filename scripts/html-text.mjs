/** Shared HTML text helpers for the post-build heading and FAQ checks. */

export function decodeEntities(value) {
  return value
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)));
}

/** DOM textContent: tags contribute nothing, and whitespace text nodes stay. */
export function textContent(fragment) {
  return decodeEntities(fragment.replace(/<[^>]+>/g, ""));
}

export function normalizeText(value) {
  return textContent(value).replace(/\s+/g, " ").trim();
}
